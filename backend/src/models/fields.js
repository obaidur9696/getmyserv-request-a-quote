import { DataTypes } from 'sequelize';

export function textField(length) {
    return {
        type: DataTypes.STRING(length),
        allowNull: false,
        validate: { notEmpty: true, len: [1, length] },
    };
}

export function moneyField() {
    return {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        validate: {
            min: 0.01,
            is: {
                args: /^\d{1,10}(\.\d{1,2})?$/,
                msg: 'Enter a positive amount with up to two decimal places.',
            },
        },
    };
}
