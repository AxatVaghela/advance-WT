const express = require('express');
const users = require('./users');
require('dotenv').config();
const app = express();  
const userRouter = require('./routes/user');
const process = require('node:process');

app.use(express.json());
app.use(express.static('public'));


app.get('/', (req, res) => {
  res.send(`Welcome to The Server by ${process.pid} !`);
});

app.get('/redirectingpage' , (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});
app.use('/users', userRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
