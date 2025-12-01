import { startCronJobs } from './app/cron.server.js';

// Start CRON jobs when the server starts
console.log('🔄 Initializing server...');
startCronJobs()
  .then(() => {
    console.log('✅ Server initialization complete');
  })
  .catch((error) => {
    console.error('❌ Failed to start CRON jobs:', error);
  });

