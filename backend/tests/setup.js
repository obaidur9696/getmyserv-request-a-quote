// Load before the app so the HTTP tests never depend on a developer's database settings.
Object.assign(process.env, {
    NODE_ENV: 'test',
    PORT: '5000',
    CORS_ORIGIN: 'http://localhost:3000',
    DB_HOST: 'database.invalid',
    DB_PORT: '3306',
    DB_NAME: 'gms_test',
    DB_USER: 'test',
    DB_PASSWORD: '',
    LOG_LEVEL: 'error',
});
