import { DataTypes } from 'sequelize';
import sequelize from '../db/index.js';
import { moneyField, textField } from './fields.js';

const Quote = sequelize.define('Quote', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    requestId: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        validate: { isInt: true, min: 1 },
    },
    providerName: textField(150),
    amount: moneyField(),
    message: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
}, {
    tableName: 'quotes',
    underscored: true,
    timestamps: true,
    indexes: [{ name: 'idx_quotes_request_id', fields: ['request_id'] }],
});

export default Quote;
