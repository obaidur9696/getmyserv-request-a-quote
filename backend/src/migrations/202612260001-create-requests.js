export async function up(queryInterface) {
    await queryInterface.sequelize.query(`
        CREATE TABLE requests (
            id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(150) NOT NULL,
            category VARCHAR(100) NOT NULL,
            budget DECIMAL(12, 2) NOT NULL,
            currency CHAR(3) NOT NULL DEFAULT 'AED',
            city VARCHAR(100) NOT NULL,
            created_at DATETIME NOT NULL,
            updated_at DATETIME NOT NULL,
            CONSTRAINT chk_requests_budget CHECK (budget > 0),
            INDEX idx_requests_category (category)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
}

export async function down(queryInterface) {
    await queryInterface.dropTable('requests');
}
