const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const User = require('../models/User');
const Job = require('../models/Job');

// @route   GET api/admin/users
// @desc    Get all users
// @access  Private, Admin
router.get('/users', [auth, admin], async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/admin/users/:id
// @desc    Delete a user
// @access  Private, Admin
router.delete('/users/:id', [auth, admin], async (req, res) => {
  try {
    await User.findByIdAndRemove(req.params.id);
    res.json({ msg: 'User removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/admin/jobs
// @desc    Get all jobs
// @access  Private, Admin
router.get('/jobs', [auth, admin], async (req, res) => {
    try {
      const jobs = await Job.find().populate('employer', ['name', 'companyDetails']);
      res.json(jobs);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  });

// @route   DELETE api/admin/jobs/:id
// @desc    Delete a job
// @access  Private, Admin
router.delete('/jobs/:id', [auth, admin], async (req, res) => {
    try {
      await Job.findByIdAndRemove(req.params.id);
      res.json({ msg: 'Job removed' });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  });

module.exports = router;