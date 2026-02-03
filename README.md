# Zentory

Minimal inventory management boilerplate with:
- React client
- Node/Express API
- Sequelize + MySQL

## Requirements
- Node.js 18+
- MySQL running locally

## Database setup (local)
Using the provided credentials (`root`/`root`):

```bash
mysql -u root -proot -e "SOURCE server/scripts/init-db.sql"
```

You can also create the database manually:

```bash
mysql -u root -proot -e "CREATE DATABASE zentory;"
```

## Server

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

The API will be available at `http://localhost:4000/api`.

### Example requests

```bash
curl http://localhost:4000/api/health
```

```bash
curl -X POST http://localhost:4000/api/inventory \
  -H "Content-Type: application/json" \
  -d '{"name":"Starter Kit","sku":"KIT-001","quantity":10}'
```

## Client

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Project structure

```
client/   React UI
server/   Express + Sequelize API
```
