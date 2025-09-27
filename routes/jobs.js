const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Job = require('../models/Job');
const User = require('../models/User');

// Create a job
router.post('/', auth, async (req, res) => {
  const { title, location, salary, skills, experience, jobType } = req.body;

  try {
    const user = await User.findById(req.user.id);

    if (user.role !== 'Employer') {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    const newJob = new Job({
      employer: req.user.id,
      title,
      location,
      salary,
      skills,
      experience,
      jobType,
    });

    const job = await newJob.save();
    res.json(job);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Get jobs by employer
router.get('/my-jobs', auth, async (req, res) => {
    try {
        const jobs = await Job.find({ employer: req.user.id });
        res.json(jobs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get all jobs
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().populate('employer', ['name', 'companyDetails']);
    res.json(jobs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Get jobs with filtering
router.get('/search', async (req, res) => {
  const { q, location, category, experience } = req.query;
  const query = {};

  if (q) {
    query.title = { $regex: q, $options: 'i' };
  }
  if (location) {
    query.location = { $regex: location, $options: 'i' };
  }
  if (category) {
    query.skills = { $in: [category] };
  }
  if (experience) {
    query.experience = experience;
  }

  try {
    const jobs = await Job.find(query).populate('employer', ['name', 'companyDetails']);
    res.json(jobs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});


// Get single job
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('employer', ['name', 'companyDetails']);
    if (!job) {
      return res.status(404).json({ msg: 'Job not found' });
    }
    res.json(job);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Job not found' });
    }
    res.status(500).send('Server Error');
  }
});

// Update a job
router.put('/:id', auth, async (req, res) => {
  const { title, location, salary, skills, experience, jobType } = req.body;

  const jobFields = {};
  if (title) jobFields.title = title;
  if (location) jobFields.location = location;
  if (salary) jobFields.salary = salary;
  if (skills) jobFields.skills = skills;
  if (experience) jobFields.experience = experience;
  if (jobType) jobFields.jobType = jobType;

  try {
    let job = await Job.findById(req.params.id);

    if (!job) return res.status(404).json({ msg: 'Job not found' });

    // Make sure user owns job
    if (job.employer.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    job = await Job.findByIdAndUpdate(
      req.params.id,
      { $set: jobFields },
      { new: true }
    );

    res.json(job);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Delete a job
router.delete('/:id', auth, async (req, res) => {
  try {
    let job = await Job.findById(req.params.id);

    if (!job) return res.status(404).json({ msg: 'Job not found' });

    // Make sure user owns job
    if (job.employer.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await Job.findByIdAndRemove(req.params.id);

    res.json({ msg: 'Job removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;