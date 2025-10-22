# Local MySQL + phpMyAdmin for Kopeko

This folder contains a Docker Compose setup to run a local MySQL server and phpMyAdmin for development.

Files added
- `docker-compose.yml` - starts MySQL 8 and phpMyAdmin
- `db/init.sql` - initializes the `kopeko` database and creates a sample `menu` table with seed data
- `.env.example` - example environment variables for credentials

Quick start

1. Copy `.env.example` to `.env` and edit passwords if you want:

   - Windows PowerShell:

```powershell
cp .env.example .env
# then edit .env in an editor to change passwords
```

2. Start services:

```powershell
docker compose up -d
```

3. Open phpMyAdmin in your browser: http://localhost:8080

   - Server: `db` (phpMyAdmin will prefill connection to the docker network host)
   - Login using `root` and the `MYSQL_ROOT_PASSWORD` you set in `.env`.

4. The `kopeko` database will be present and contains a `menu` table with sample rows.

Server (API) instructions

1. The repo includes a minimal Express server in the `server/` folder that exposes a small API for reservations:
   - `GET /api/reservations` - list reservations
   - `POST /api/reservations` - create a reservation (JSON body)

2. Install dependencies and start the server (run this from the `server` folder):

```powershell
cd server
npm install
cp .env.example .env
# Edit .env if needed. If you're running MySQL in Docker on the same host, you can keep DB_HOST=127.0.0.1 and the default port 3306
npm start
```

3. The React app expects the API at `/api/*`. During development the frontend dev server proxies requests (if configured) or you can run the Express server on `http://localhost:4000` and adjust fetch URLs accordingly.

Notes about connecting to the Docker MySQL from the host:

- If you used the default `docker-compose.yml` which maps host port `3306:3306`, the server can connect to MySQL at `127.0.0.1:3306`.
- If you changed the host port (for example `3307:3306`) set `DB_PORT=3307` in `server/.env`.


5. To stop and remove containers:

```powershell
docker compose down -v
```

Notes
- Port 3306 on the host is forwarded to the container. If you already have MySQL on your machine, change the host port mapping in `docker-compose.yml` (for example `3307:3306`).
- Do not commit `.env` with real secrets. Add `.env` to your `.gitignore` if necessary.
