const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const optimizeRoutes = require('./routes/optimize');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/optimize', optimizeRoutes);

app.get('/', (req, res) => {
    res.send('Route Optimization API Running');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
