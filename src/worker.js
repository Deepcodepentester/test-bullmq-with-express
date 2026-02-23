// src/worker.js
const { Worker, QueueEvents } = require('bullmq');
const IORedis = require('ioredis');
//const { connection } = require('./queue');

const connection = new IORedis({
  // other options...
  maxRetriesPerRequest: null, // This is required for BullMQ workers
});

const worker = new Worker(
  'test-queue',
  async job => {
    console.log(`Processing job ${job.id}`);
    console.log('Job Data:', job.data);

    // Simulate random failure
    if (job.data.fail) {
      throw new Error('Intentional failure!');
    }

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    return { status: 'completed' };
  },
  {
    connection,
    concurrency: 5,
    
  }
);

// Queue event listeners
const queueEvents = new QueueEvents('test-queue', { connection });

queueEvents.on('completed', ({ jobId }) => {
  console.log(`✅ Job ${jobId} completed`);
});

queueEvents.on('failed', ({ jobId, failedReason }) => {
  console.log(`❌ Job ${jobId} failed: ${failedReason}`);
});

worker.on('error', err => {
  console.error('Worker error:', err);
});

console.log('👷 Worker started...');