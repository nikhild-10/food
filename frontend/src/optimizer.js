export const calculateDistance = (p1, p2) => {
    const R = 6371; // Earth radius km
    const dLat = (p2.lat - p1.lat) * Math.PI / 180;
    const dLng = (p2.lng - p1.lng) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(p1.lat * Math.PI / 180) * Math.cos(p2.lat * Math.PI / 180) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

export const solveRoute = (depot, stops) => {
    if (!depot || stops.length === 0) return { path: [], dist: 0 };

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

    return { path, dist: totalDist };
};
