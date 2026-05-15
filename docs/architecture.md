# System Architecture

The Advanced Physical Security Platform is composed of five distinct layers designed with security, scalability, and AI-first processing in mind.

## 1. Edge Layer (`/edge`)
The edge layer consists of physical devices deployed on-site at the community.
*   **Components:** Security cameras, IoT sensors (motion, gate triggers), and autonomous drones.
*   **Responsibilities:** Capturing raw video/sensor data, performing lightweight edge AI inference (e.g., motion detection), and transmitting data securely to the Gateway layer.

## 2. Gateway Layer (`/gateway`)
The gateway acts as the secure intermediary between the physical site and the cloud.
*   **Components:** Secure IoT gateway built with Node.js/TypeScript.
*   **Protocols:** MQTT for lightweight telemetry, WebSockets for real-time video streaming or high-frequency updates.
*   **Responsibilities:** Aggregating data from edge devices, device authentication, handling offline scenarios, and routing data to the Cloud Layer.

## 3. Cloud Layer (`/backend`)
The core processing engine of the platform.
*   **Components:** Python-based services (e.g., FastAPI), PostgreSQL database.
*   **Responsibilities:** AI processing (Computer Vision, VLM, LLM, Predictive AI), persistent storage, data analytics, and providing APIs for the Application Layer.

## 4. Application Layer (`/dashboard`, `/mobile`)
The user interfaces for various stakeholders.
*   **Components:**
    *   Web Dashboard (`/dashboard`): React/Next.js application for property managers and head guards to monitor the platform, view alerts, and manage settings.
    *   Mobile App (`/mobile`): Application for residents (visitor access flow) and guards (validation, patrol flow).
*   **Responsibilities:** User interaction, data visualization, push notifications, and access control management.

## 5. Security Layer (Cross-Cutting)
Security is implemented across all layers.
*   **Components:** Zero Trust Architecture, Public Key Infrastructure (PKI), End-to-End Encryption, Role-Based Access Control (RBAC), Multi-Factor Authentication (MFA).
*   **Responsibilities:** Ensuring all communications are encrypted, all devices and users are strongly authenticated, and all actions are authorized and audited.
