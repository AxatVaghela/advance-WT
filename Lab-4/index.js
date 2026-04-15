const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const PORT = 3000;
const { logRequest } = require('./middlewares');

const app = express();

app.use(bodyParser.urlencoded({extended:false}));

app.use(logRequest);

app.get('/', (req, res) => {
    res.status(200).json({message: 'Hello World!'});
});

app.post('/echo', (req, res) => {
    const data = req.body;
    res.status(200).json({message: 'Echo', data: data});
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});