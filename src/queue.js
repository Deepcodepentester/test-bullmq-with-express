// src/queue.js
const { Queue } = require('bullmq');
const IORedis = require('ioredis');

const connection = new IORedis({
  host: '127.0.0.1',
  port: 6379,
});

const testQueue = new Queue('test-queue', { connection });

module.exports = { testQueue, connection };