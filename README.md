# Advanced Physical Security Platform

Welcome to the Advanced Physical Security Platform! This repository contains the source code for a secure, AI-driven physical security platform designed for communities. It proactively detects, prevents, and responds to threats using integrated IoT devices, AI models, and zero-trust security protocols.

## Vision & Objectives

To create a secure, AI-driven physical security platform for communities that proactively detects, prevents, and responds to threats using integrated IoT, AI, and secure protocols.

## Repository Structure

This repository follows a language-agnostic directory structure separated by system components:

*   **`/backend`**: The Python-based Cloud Layer handling AI processing, storage, APIs, and analytics.
*   **`/dashboard`**: The React/TypeScript Application Layer for managers and security personnel.
*   **`/docs`**: Project documentation, including the PRD and detailed architecture diagrams.
*   **`/edge`**: Code and configurations for the Edge Layer (Cameras, IoT sensors, drones).
*   **`/gateway`**: The Node.js/TypeScript Secure IoT gateway handling device communication (MQTT, WebSockets).
*   **`/mobile`**: The Application Layer for residents and guards (React Native / native mobile).

## Getting Started

This repository uses Docker Compose to manage local development environments.

### Prerequisites

*   Docker
*   Docker Compose

### Running Locally

1.  Clone the repository.
2.  Run `docker-compose up -d` in the root directory to start the essential services (Gateway, Backend API, Database, MQTT Broker).

*Detailed instructions for running individual components can be found in their respective directories.*

## Documentation

*   [Product Requirements Document (PRD)](./docs/PRD.md)
*   [System Architecture](./docs/architecture.md)

## Core Technologies

*   **Backend & AI**: Python, FastAPI
*   **Gateway**: Node.js, TypeScript, MQTT
*   **Frontend**: React, Next.js, TypeScript
*   **Databases**: PostgreSQL (Relational)
*   **Infrastructure**: Docker, Docker Compose
