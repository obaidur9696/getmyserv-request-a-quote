import { DataTypes } from 'sequelize';
import sequelize from '../db/index.js';
import { moneyField, textField } from './fields.js';

const Request = sequelize.define('Request', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    title: textField(150),
    category: textField(100),
    budget: moneyField(),
    currency: {
        type: DataTypes.CHAR(3),
        allowNull: false,
        defaultValue: 'AED',
        validate: { is: /^[A-Z]{3}$/ },
    },
    city: textField(100),
}, {
    tableName: 'requests',
    underscored: true,
    timestamps: true,
    indexes: [{ name: 'idx_requests_category', fields: ['category'] }],
});

export default Request;
