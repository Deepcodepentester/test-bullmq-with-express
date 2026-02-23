const express = require('express');
const { Queue } = require('bullmq');
const Redis = require('ioredis');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create Redis connection
const connection = new Redis();

// Create Queue
const myQueue = new Queue('emailQueue', { connection });

// API Endpoint
app.post('/send-email', async (req, res) => {
    const { email } = req.body;

    // Add job to queue
    await myQueue.add('sendEmailJob', {
        email: email
    });

    res.send('Email job added to queue!');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});