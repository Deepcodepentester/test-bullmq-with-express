// src/routes.js
const express = require('express');
const router = express.Router();
const { testQueue } = require('./queue');

// Add normal job
router.post('/jobs', async (req, res) => {
  const { data } = req.body;

  const job = await testQueue.add('simple-job', data, {
    attempts: 3, // retries
    backoff: {
      type: 'exponential',
      delay: 1000,
    },
  });

  res.json({ message: 'Job added', jobId: job.id });
});

// Add delayed job
router.post('/jobs/delayed', async (req, res) => {
  const { data, delay } = req.body;

  const job = await testQueue.add('delayed-job', data, {
    delay: delay || 5000,
  });

  res.json({ message: 'Delayed job added', jobId: job.id });
});

// Queue monitoring endpoint
router.get('/queues/status', async (req, res) => {
  const counts = await testQueue.getJobCounts(
    'waiting',
    'active',
    'completed',
    'failed',
    'delayed'
  );

  res.json(counts);
});

module.exports = router;