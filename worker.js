const { Worker } = require('bullmq');
const Redis = require('ioredis');

const connection = new Redis({
    // other options...
    maxRetriesPerRequest: null, // This is required for BullMQ workers
  });

const worker = new Worker(
    'emailQueue',
    async job => {
        console.log('Processing job:', job.data);

        // Simulate long task
        await new Promise(resolve => setTimeout(resolve, 5000));

        console.log(`Email sent to ${job.data.email}`);
    },
    { connection }
);

worker.on('completed', job => {
    console.log(`Job ${job.id} completed`);
});

worker.on('failed', (job, err) => {
    console.log(`Job ${job.id} failed:`, err);
});