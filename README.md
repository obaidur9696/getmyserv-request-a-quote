# GetMyServ | Request a Quote

Create a service request with a title, category, budget in AED and city.
Filter requests by category, check how many quotes each request has, and open a request to compare provider prices and messages.

The frontend uses Next.js, TypeScript and Tailwind CSS. The backend uses Node.js, Express and Sequelize with MySQL.

## Run locally

Install Node.js 22.13 or later, npm and MySQL 8. Start MySQL, then run this in MySQL Workbench or the MySQL shell.

```sql
CREATE DATABASE IF NOT EXISTS gms_assessment CHARACTER SET utf8mb4;
```

### 1. Start the backend

Create `backend/.env` with the settings below. Replace the username and password with your local MySQL credentials.

```dotenv
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_NAME=gms_assessment
DB_USER=your_mysql_user
DB_PASSWORD="your_mysql_password"
CORS_ORIGIN=http://localhost:3000
```

From the project root, run these commands in a terminal.

```sh
cd backend
npm ci
npm run db:migrate
npm run db:seed
npm run dev
```

The migration creates the tables. The seed command adds 10 sample requests and 18 quotes to an empty database.

### 2. Start the frontend

Create `frontend/.env` with this line.

```dotenv
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api/v1
```

Keep the backend running. Open a second terminal at the project root.

```sh
cd frontend
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Choose **Cleaning** to see two sample requests, then select **View details** to compare quotes.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/v1/requests` | Create a request |
| GET | `/api/v1/requests` | List requests with quote counts, newest first |
| GET | `/api/v1/requests?category=Cleaning` | Filter by category |
| GET | `/api/v1/requests/:id` | Get one request and its quotes |

## Checks

- In `backend`, run `npm test`. The API tests use mocked database calls.
- In `frontend`, run `npm run lint` and `npm run build`.

## AI use

I used ChatGPT and Codex to plan the project, generate frontend and backend code, design the interface, debug issues, write tests and prepare this README.
