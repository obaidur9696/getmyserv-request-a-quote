export async function up(queryInterface) {
    await queryInterface.sequelize.query(`
        CREATE TABLE quotes (
            id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            request_id INT UNSIGNED NOT NULL,
            provider_name VARCHAR(150) NOT NULL,
            amount DECIMAL(12, 2) NOT NULL,
            message TEXT NULL,
            created_at DATETIME NOT NULL,
            updated_at DATETIME NOT NULL,
            CONSTRAINT chk_quotes_amount CHECK (amount > 0),
            INDEX idx_quotes_request_id (request_id),
            CONSTRAINT fk_quotes_request FOREIGN KEY (request_id)
                REFERENCES requests (id) ON DELETE CASCADE ON UPDATE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
}

export async function down(queryInterface) {
    await queryInterface.dropTable('quotes');
}
