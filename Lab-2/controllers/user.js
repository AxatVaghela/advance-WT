const USERS = require('../users');

async function getUserById(req , res) {
    const user = USERS.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).send('User not found');
    res.json(user);
}
async function getAllUsers(req , res) {
    if (!USERS) return res.status(404).send('User not found');
    res.json(USERS);
}




module.exports = { getUserById , getAllUsers };