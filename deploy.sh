#!/bin/bash

# Stop existing containers
docker compose down

# Pull latest images
docker compose pull

# Start containers in detached mode
docker compose up -d

# Show logs
docker compose logs -f
