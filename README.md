# Workrity Store API

A simple Node.js + Express + Sequelize API for managing a store inventory. Supports CRUD operations, filtering, and unit tests with Jest.

## Features
- Create, read, update, and delete store items
- Search and filter items by name, price range, and stock availability
- PostgreSQL database with Sequelize ORM
- Environment variable configuration using dotenv
- Unit tests with Jest and mocks

## Tech Stack
- Node.js + Express
- Sequelize ORM + PostgreSQL
- dotenv for environment configuration
- Jest for testing

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Olori-ebi/assessment_workrity.git
cd assessment_workrity
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup environment variables
Create a .env file in the project root:

PORT=yourserverport
NODE_ENV=yournodeenvironment
POSTGRES_HOST=yourdbhost
POSTGRES_USER=yourdbuser
POSTGRES_PASSWORD=yourpassword
POSTGRES_DB=yourdbname
DB_PORT=yourdbport

### 4. Start the server
```bash
npm start
```

### To Run Tests
Run 
```bash
npm test
```

### For Documentation
http://localhost:8080/api-docs