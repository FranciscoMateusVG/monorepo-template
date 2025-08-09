# Docker Compose Configuration

This project uses Docker Compose to manage its services. The configuration has been split into multiple files for better modularity and flexibility.

## Available Docker Compose Files

- `docker-compose.yml` - Contains infrastructure services (MongoDB and MinIO)
- `docker-compose.backend.yml` - Contains only the backend service
- `docker-compose.frontend.yml` - Contains only the frontend service
- `docker-compose.apps.yml` - Contains both backend and frontend services

## How to Use

### Start Infrastructure Services

```bash
docker-compose up -d
```

This will start MongoDB and MinIO services.

### Start Backend Only

```bash
docker-compose -f docker-compose.yml -f docker-compose.backend.yml up -d
```

This will start MongoDB, MinIO, and the backend service.

### Start Frontend Only

```bash
docker-compose -f docker-compose.yml -f docker-compose.frontend.yml up -d
```

This will start MongoDB, MinIO, and the frontend service.

### Start All Services

```bash
docker-compose -f docker-compose.yml -f docker-compose.apps.yml up -d
```

This will start all services: MongoDB, MinIO, backend, and frontend.

### Start Only Backend and Frontend (without infrastructure)

```bash
docker-compose -f docker-compose.apps.yml up -d
```

This will start only the backend and frontend services. Note that this requires the infrastructure services to be already running.

## Network Configuration

All services use the same network (`app-network`) to communicate with each other. The infrastructure services create this network, and the application services connect to it as an external network.
