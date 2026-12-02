const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'Neptunkod_5.html'));
});

app.listen(PORT, () => {
    console.log(`A szerver fut: http://localhost:${PORT}`);
});