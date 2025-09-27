const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');

// Apply for a job
router.post('/:jobId', auth, async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ msg: 'Job not found' });
    }

    const user = await User.findById(req.user.id);
    if (user.role !== 'Job Seeker') {
      return res.status(401).json({ msg: 'Only Job Seekers can apply' });
    }

    // Check if already applied
    let application = await Application.findOne({ job: req.params.jobId, jobSeeker: req.user.id });
    if (application) {
        return res.status(400).json({ msg: 'You have already applied for this job' });
    }

    application = new Application({
      job: req.params.jobId,
      jobSeeker: req.user.id,
    });

    await application.save();
    res.json(application);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Get all applications for a job (Employer view)
router.get('/job/:jobId', auth, async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ msg: 'Job not found' });
    }

    if (job.employer.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    const applications = await Application.find({ job: req.params.jobId }).populate('jobSeeker', ['name', 'email', 'phone']);
    res.json(applications);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Get all applications by a user (Job Seeker view)
router.get('/my-applications', auth, async (req, res) => {
    try {
        const applications = await Application.find({ jobSeeker: req.user.id }).populate('job', ['title', 'companyDetails']);
        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// Update application status (Employer view)
router.put('/:appId', auth, async (req, res) => {
  const { status } = req.body;

  try {
    let application = await Application.findById(req.params.appId).populate('job');
    if (!application) {
      return res.status(404).json({ msg: 'Application not found' });
    }

    if (application.job.employer.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    application = await Application.findByIdAndUpdate(
        req.params.appId,
        { $set: { status } },
        { new: true }
    );

    res.json(application);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});


module.exports = router;