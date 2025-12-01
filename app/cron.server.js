import Bree from 'bree';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Initialize Bree with the CRON job
const bree = new Bree({
  root: path.join(__dirname, '../jobs'),
  jobs: [
    {
      name: 'addCar',
      interval: '1m', // Every 1 minute
    },
  ],
  errorHandler: (error, workerMetadata) => {
    console.error(`❌ Job ${workerMetadata.name} failed:`, error);
  },
});

// Start bree
export async function startCronJobs() {
  console.log('🚀 Starting CRON jobs with Bree...');
  await bree.start();
  console.log('✅ CRON jobs started successfully');
  return bree;
}

// Stop bree gracefully
export async function stopCronJobs() {
  if (bree) {
    console.log('🛑 Stopping CRON jobs...');
    await bree.stop();
    console.log('✅ CRON jobs stopped');
  }
}

// Handle process termination
process.on('SIGTERM', async () => {
  await stopCronJobs();
  process.exit(0);
});

process.on('SIGINT', async () => {
  await stopCronJobs();
  process.exit(0);
});

export default bree;

