import { connectDB, disconnectDB } from './index.js';
import { seedRequests } from '../seeders/seed.requests.js';
import logger from '../utils/logger.js';

try {
    await connectDB();
    const counts = await seedRequests();
    logger.info('Sample data seeding completed.', counts);
    console.log('Sample data seeding completed.', counts);
} catch (error) {
    const code = error.original?.code || error.code || error.name;
    logger.error('Sample data seeding failed.', { code });
    console.error('Seeding failed.', code, 'Check the database connection and migrations.');
    process.exitCode = 1;
} finally {
    await disconnectDB();
}
