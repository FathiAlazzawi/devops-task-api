# devops-task-api

A small Task API used as a hands-on DevOps portfolio project.

**Stack:** Node.js (Express), Docker, GitHub Actions, Kubernetes, Trivy, Prometheus, Grafana

## Run locally

    npm ci
    npm start

## Run with Docker Compose

    docker compose up -d --build
    curl http://localhost:3000/health

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/` | Service info |
| GET | `/health` | Health check |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Get one task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Status

Work in progress. CI/CD, Kubernetes, security scanning and monitoring are being added phase by phase.# test

