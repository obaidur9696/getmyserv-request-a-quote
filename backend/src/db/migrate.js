import { readdir } from 'node:fs/promises';
import { DataTypes } from 'sequelize';
import sequelize, { connectDB, disconnectDB } from './index.js';
import logger from '../utils/logger.js';

const history = sequelize.define('SequelizeMeta', {
    name: { type: DataTypes.STRING, primaryKey: true },
}, { tableName: 'SequelizeMeta', timestamps: false });

async function migrate(direction) {
    if (!['up', 'down'].includes(direction)) throw new Error('Expected up or down');
    await connectDB();
    await history.sync();

    const directory = new URL('../migrations/', import.meta.url);
    const files = (await readdir(directory)).filter(name => name.endsWith('.js')).sort();
    const applied = await history.findAll({ order: [['name', 'ASC']], raw: true });
    if (applied.some((row, index) => row.name !== files[index])) {
        throw new Error('Migration history does not match local files. Restore the original migrations.');
    }

    const pending = direction === 'up'
        ? files.slice(applied.length)
        : applied.slice(-1).map(row => row.name);

    if (!pending.length) console.log('No migrations to run.');
    for (const name of pending) {
        const migration = await import(new URL(name, directory));
        console.log(direction, name);
        await migration[direction](sequelize.getQueryInterface());
        // MySQL DDL commits implicitly. Record only completed changes.
        if (direction === 'up') await history.create({ name });
        else await history.destroy({ where: { name } });
        logger.info('Database migration completed.', { direction, name });
        console.log('Completed', name);
    }
}

try {
    await migrate(process.argv[2]);
} catch (error) {
    const reason = error.original?.code || error.code || error.message;
    logger.error('Database migration failed.', { code: error.original?.code || error.name });
    console.error('Database migration failed.', reason);
    process.exitCode = 1;
} finally {
    await disconnectDB();
}
