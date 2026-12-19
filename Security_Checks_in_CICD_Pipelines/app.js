
const express = require('express');

const app = express();

const PORT = process.env.PORT || process.argv[2] || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello, World! This is a sample Node.js app.');
});

app.post('/data', (req, res) => {
    const userData = req.body;

    res.json({
        message: 'Data received successfully!',
        data: userData
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
