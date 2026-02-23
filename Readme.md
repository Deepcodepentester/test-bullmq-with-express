# 🚀 Express + BullMQ Playground

A minimal project to test and understand how **BullMQ** works inside an **Express.js** application.

This repo demonstrates:
- Creating queues
- Adding jobs
- Processing jobs with workers
- Handling retries
- Delayed jobs
- Failed jobs
- Basic queue monitoring

---

## 📦 Tech Stack

- Node.js
- Express.js
- BullMQ
- Redis

---

## 🧠 What is BullMQ?

BullMQ is a Node.js library for handling distributed jobs and messages using Redis.  
It is commonly used for:

- Background processing
- Email sending
- Image processing
- Notifications
- Scheduled tasks
- Rate limiting
- Heavy computation offloading

---

## 🏗 Project Structure
├── src
│ ├── app.js
│ ├── queue.js
│ ├── worker.js
│ └── routes.js
├── package.json
└── README.md


---

## ⚙️ Installation


### 1️⃣ Clone the repo

```bash
git clone https://github.com/Deepcodepentester/test-bullmq-with-express.git
cd test-bullmq-with-express

2️⃣ Install dependencies
npm install

3️⃣ Start Redis

Make sure Redis is running locally:


🔁 Features Tested

✅ Simple job processing

✅ Delayed jobs

✅ Retries with backoff

✅ Failure handling

✅ Concurrency

✅ Event listeners

✅ Job progress updates

📊 How It Works ## 🧠 What is BullMQ?


Express receives a request.

A job is added to the BullMQ queue.

The worker listens for new jobs.

Worker processes job asynchronously.

Redis stores queue state and job metadata.


🧩 Future Improvements

Add Bull Board dashboard

Add rate limiting

Add repeatable jobs (cron)

Dockerize full setup

Add monitoring

Add job priorities

Add dead-letter queue pattern



```

```
▶️ Running Everything
1️⃣ Start Redis
redis-server
2️⃣ Start Express
npm run dev
3️⃣ Start Worker (separate terminal)
npm run worker
🧪 Test It
Add Normal Job
POST http://localhost:3000/jobs
{
  "data": { "message": "Hello world" }
}


Add Failing Job (Triggers Retries)
{
  "data": { "fail": true }
}

You’ll see:

Retry attempts (3 times)

Exponential backoff

Final failure event

Add Delayed Job
POST http://localhost:3000/jobs/delayed
{
  "data": { "message": "Delayed hello" },
  "delay": 10000
}
Monitor Queue
GET http://localhost:3000/queues/status

Example response:

{
  "waiting": 0,
  "active": 1,
  "completed": 5,
  "failed": 2,
  "delayed": 1
}


```