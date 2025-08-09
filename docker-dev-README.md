# Development Docker Setup

This README provides instructions for running the frontend and backend applications in development mode using Docker.

## Prerequisites

- Docker and Docker Compose installed on your machine
- Git repository cloned locally

## Getting Started

### 1. Build and start the development containers

```bash
docker-compose -f docker-compose.dev.yml up -d
```

This will:

- Build the frontend and backend containers using the development Dockerfiles
- Start both services in development mode with hot-reloading
- Mount the source code directories as volumes for live code changes

### 2. Access the applications

- Frontend: http://localhost:3001
- Backend: http://localhost:3002

### 3. Development workflow

The setup includes volume mounts for:

- `./apps/frontend`: Frontend source code
- `./apps/backend`: Backend source code
- `./packages`: Shared packages
- `node_modules`: Node modules (as a named volume)

Any changes you make to the source code will be automatically detected and the applications will reload.

### 4. Stopping the containers

```bash
docker-compose -f docker-compose.dev.yml down
```

To remove volumes as well:

```bash
docker-compose -f docker-compose.dev.yml down -v
```

## Troubleshooting

### Rebuilding containers

If you need to rebuild the containers (e.g., after adding new dependencies):

```bash
docker-compose -f docker-compose.dev.yml up -d --build
```

### Viewing logs

To view logs from the containers:

```bash
# All services
docker-compose -f docker-compose.dev.yml logs -f

# Specific service
docker-compose -f docker-compose.dev.yml logs -f frontend-dev
docker-compose -f docker-compose.dev.yml logs -f backend-dev
```
