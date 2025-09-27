const User = require('../models/User');

module.exports = async function (req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    if (user.role !== 'Admin') {
      return res.status(401).json({ msg: 'User not authorized' });
    }
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Something went wrong with admin check' });
  }
};