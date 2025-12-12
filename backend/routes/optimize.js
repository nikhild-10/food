const express = require('express');
const router = express.Router();

// Helper: Haversine distance
const calculateDistance = (p1, p2) => {
    const R = 6371;
    const dLat = (p2.lat - p1.lat) * Math.PI / 180;
    const dLng = (p2.lng - p1.lng) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(p1.lat * Math.PI / 180) * Math.cos(p2.lat * Math.PI / 180) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

// POST /api/optimize
router.post('/', (req, res) => {
    const { depot, stops } = req.body;

    if (!depot || !stops || stops.length === 0) {
        return res.status(400).json({ error: 'Invalid input. Access depot and stops required.' });
    }

    // Logic similar to frontend (Greedy Nearest Neighbor)
    // In a real app, you would use OR-Tools or advanced heuristics here.
    let unvisited = [...stops];
    let current = depot;
    let path = [depot];
    let totalDist = 0;

    while (unvisited.length > 0) {
        let nearest = null;
        let minDist = Infinity;
        let nearestIdx = -1;

        for (let i = 0; i < unvisited.length; i++) {
            const d = calculateDistance(current, unvisited[i]);
            if (d < minDist) {
                minDist = d;
                nearest = unvisited[i];
                nearestIdx = i;
            }
        }

        current = nearest;
        path.push(current);
        totalDist += minDist;
        unvisited.splice(nearestIdx, 1);
    }

    // Return to depot
    totalDist += calculateDistance(current, depot);
    path.push(depot);

    res.json({
        path,
        totalDistanceKm: totalDist,
        estimatedTimeMins: Math.round((totalDist / 30) * 60) // 30km/h avg
    });
});

module.exports = router;
