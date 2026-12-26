import Request from './model.request.js';
import Quote from './model.quote.js';

const relationship = {
    foreignKey: 'requestId',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
};

Request.hasMany(Quote, { ...relationship, as: 'quotes' });
Quote.belongsTo(Request, { ...relationship, as: 'request' });

export { Request, Quote };
