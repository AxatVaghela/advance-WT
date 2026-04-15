const express = require('express');
const { getAllUsers , getUserById } =  require('../controllers/user');
const Router = express.Router();

Router.get('/', getAllUsers);

Router.get('/:id', getUserById);

module.exports = Router;