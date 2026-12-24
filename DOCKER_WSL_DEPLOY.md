# TermaGuard.AI — Docker & WSL2 Deployment Guide

This guide explains how to deploy the complete 4-container **TermaGuard.AI** stack (`MySQL 8.0` + `FastAPI ML` + `Spring Boot 3` + `Vue 3 / Nginx`) using **WSL2 + Docker**.

---

## 1. Prerequisites on Windows (One-Time Setup)

1. **Install WSL2** (open PowerShell as Administrator):
   ```powershell
   wsl --install
   ```
   Restart Windows when prompted and complete your Ubuntu username/password setup.

2. **Install Docker** (choose one option):
   - **Option A (Recommended)**: Install [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop/), then open **Settings → Resources → WSL Integration** and enable your Ubuntu distro.
   - **Option B (Pure WSL2 Engine)**: Inside Ubuntu WSL, install Docker Engine (`docker-ce` + `docker-compose-plugin`).

---

## 2. Launch the Full Stack in WSL2

Open your **WSL Ubuntu** terminal:

```bash
# Option 1: Run directly from your Windows project folder
cd "/mnt/d/path/to/termiguard-iot"

# Option 2 (Faster I/O on WSL2): Copy or clone into Linux home directory
# git clone https://github.com/josiahliu1121/termiguard-iot.git ~/termiguard-iot
# cd ~/termiguard-iot

# Optional: customize ports or MySQL password (change MYSQL_ROOT_PASSWORD before public VPS deployment)
cp .env.example .env

# Build and start all 4 containers
docker compose up -d --build
```

Check container status and health:
```bash
docker compose ps
docker compose logs -f
```

---

## 3. Service Endpoints After Startup

| Service | Container | URL |
| :--- | :--- | :--- |
| **Vue 3 Web Dashboard (Nginx)** | `termaguard-frontend` | http://localhost (Port `80`) |
| **Spring Boot REST API & 4G Uplink** | `termaguard-backend` | http://localhost:8080/api/v1/telemetry/uplink *(also proxied at http://localhost/api/v1/telemetry/uplink)* |
| **FastAPI ML Microservice** | `termaguard-ml` | http://localhost:5000/health *(also proxied at http://localhost/ml/health)* |
| **MySQL 8.0 Database** | `termaguard-mysql` | `localhost:3307` (`termiguard_db`, user `root`, password `1121`) |

---

## 4. Automatic MySQL Initial Data Seeding

On the **first startup** (when the `mysql_data` volume is empty), MySQL automatically executes:
- `docker/mysql/init/01-init-termiguard.sql`

This creates `termiguard_db`, builds all 5 tables (`stations`, `events`, `verification_cases`, `alerts`, `gateway_info`), and seeds:
- 1 4G LTE Uplink Metadata Entry (`GW-RMB-4G-01`)
- 4 Zone A Cluster Bait Stations (`ST-00` Master Hub + `ST-01` to `ST-03` Peripherals) + 1 Unassigned Auto-Discovery Demo Station (`ST-04`)
- 3 Verification Cases + 1 Active Incident Alert
- 34 Fresh Telemetry Events with dynamic `DATE_SUB(NOW(), ...)` timestamps

### Reset & Re-Seed the Database Anytime
If you want to wipe the database and re-run `01-init-termiguard.sql` from scratch:
```bash
docker compose down -v
docker compose up -d
```

### Verify Seeded Data in MySQL Container
```bash
docker exec -it termaguard-mysql mysql -u root -p1121 -e "USE termiguard_db; SHOW TABLES; SELECT id, code, threat_level, window_hits FROM stations; SELECT COUNT(*) AS total_events FROM events;"
```

---

## 5. Test Live 4G Telemetry Uplink

Once all containers show `(healthy)`, run the simulator from Windows PowerShell or WSL:
```bash
python3 simulate_uplink.py --url http://localhost:8080/api/v1/telemetry/uplink
```
Watch the dashboard at **http://localhost** update in real time via WebSocket!

---

## 6. Useful Operations

```bash
# Stop containers (keeps database data)
docker compose down

# Rebuild only one service after code changes (e.g. frontend)
docker compose up -d --build frontend

# View logs for a specific service
docker compose logs -f backend
docker compose logs -f ml-service
```
