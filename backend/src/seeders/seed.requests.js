import sequelize from '../db/index.js';
import { Request, Quote } from '../models/index.js';
import samples from './data.requests.js';

export async function seedRequests() {
    return sequelize.transaction(async transaction => {
        // Serialize concurrent seed runs using the existing migration history row.
        const [rows] = await sequelize.query(
            'SELECT name FROM `SequelizeMeta` WHERE name = :name FOR UPDATE',
            { replacements: { name: '202612260002-create-quotes.js' }, transaction },
        );
        if (!rows.length) throw new Error('Run npm run db:migrate before seeding.');

        const counts = { requests: 0, quotes: 0, skipped: 0 };
        for (const { quotes, ...fields } of samples) {
            const details = { ...fields, currency: 'AED' };
            // Never attach sample quotes to an existing user request.
            const existing = await Request.findOne({ where: details, transaction });
            if (existing) {
                counts.skipped++;
                continue;
            }

            const request = await Request.create(details, { transaction });
            counts.requests++;
            for (const quote of quotes) {
                await Quote.create({ ...quote, requestId: request.id }, { transaction });
                counts.quotes++;
            }
        }
        return counts;
    });
}
