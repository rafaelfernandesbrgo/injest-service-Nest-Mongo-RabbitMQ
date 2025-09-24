# Injest Event Management System

A scalable microservice built with NestJS that handles event processing using RabbitMQ message queues and MongoDB for data persistence.

## 🏗️ Architecture

This application follows a microservice architecture with:

- **NestJS Application**: REST API with event management endpoints
- **RabbitMQ**: Message broker for asynchronous event processing
- **MongoDB**: NoSQL database for event data persistence

### System Flow

1. **Controller Layer**: Receives HTTP requests and publishes messages to RabbitMQ queue
2. **Message Producer**: Sends events to RabbitMQ queue and returns immediate HTTP 200 response
3. **Message Consumer**: Processes events from the queue asynchronously
4. **Database Layer**: Persists processed events to MongoDB with a 5-second delay (to stress the system)

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose installed and running
- Node.js (for local development)

### Running the Application

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. **Install dependencies and start all services**

   ```bash
   npm install
   npm run start:all
   ```

This command will build and start three containerized services:

- **NestJS Application** (Port 3001)
- **RabbitMQ** with Management UI (Ports 5672, 15672)
- **MongoDB** (Port 27017)

### Stopping Services

```bash
npm run docker:stop
```

## 📡 API Endpoints

The application exposes three main endpoints:

| Method | Endpoint      | Description                     |
| ------ | ------------- | ------------------------------- |
| `GET`  | `/events`     | Retrieve all events             |
| `GET`  | `/events/:id` | Retrieve a specific event by ID |
| `POST` | `/events`     | Create a new event              |

### API Examples

```bash
# Get all events
curl --location 'http://localhost:3001/events'

# Get a specific event by ID
curl --location 'http://localhost:3001/events/:_id'

# Create a new event
curl --location 'http://localhost:3001/events' \
--header 'Content-Type: application/json' \
--data '{
    "patientId": "patient-123",
    "type": "consultation",
    "data": {
        "diagnosis": "Routine checkup",
        "notes": "Patient is healthy",
        "doctor": "Dr. Silva"
    },
    "ts": "2025-09-23T10:30:00.000Z"
}'
```

## 🔧 Environment Configuration

### Useful URLs

- **Application API**: `http://localhost:3001`
- **RabbitMQ Management UI**: `http://localhost:15672`
- **MongoDB Connection**: `mongodb://localhost:27017/injest`

### Available Scripts

- `npm run start:all` - Start all services with Docker Compose
- `npm run start:nest` - Start NestJS application in watch mode
- `npm run docker:stop` - Stop all Docker services

## 📈 Scalability

### Docker Swarm Ready

The application is configured for Docker Swarm deployment, enabling:

- **Horizontal scaling** of application instances
- **Load balancing** across multiple containers
- **High availability** with automatic failover

### Scaling Strategy

For production deployment:

1. **Separate Consumer Service**: Extract the RabbitMQ consumer into a dedicated service for independent scaling
2. **Load Balancer**: Implement load balancing for API instances
3. **Database Clustering**: Configure MongoDB replica sets for high availability

## 🚧 Future Improvements

### Documentation

- [ ] **Swagger/OpenAPI**: Automatic API documentation generation
- [ ] **Architecture Diagrams**: System design documentation

### Performance & Reliability

- [ ] **Error Handling**: Comprehensive error handling and retry mechanisms
- [ ] **Monitoring**: Health checks and application metrics
- [ ] **Logging**: Structured logging with correlation IDs

### Testing

- [ ] **Unit Tests**: Component-level testing
- [ ] **Integration Tests**: Service interaction testing
- [ ] **End-to-End Tests**: Full workflow testing

### DevOps

- [ ] **CI/CD Pipeline**: Automated testing and deployment
- [ ] **Security**: Authentication and authorization
- [ ] **Configuration Management**: Environment-specific configurations

## 🛠️ Technology Stack

- **Backend Framework**: NestJS
- **Message Broker**: RabbitMQ
- **Database**: MongoDB
- **Containerization**: Docker & Docker Compose
- **Language**: TypeScript
- **Package Manager**: npm

## 📝 Project Structure

```text
src/
├── app.controller.ts          # Main application controller
├── app.module.ts             # Root application module
├── app.service.ts            # Main application service
├── main.ts                   # Application entry point
├── common/
│   └── utils/                # Shared utilities
├── events/                   # Event management module
│   ├── events.controller.ts  # Event REST endpoints
│   ├── events.service.ts     # Event business logic
│   ├── events.module.ts      # Event module configuration
│   ├── dto/                  # Data transfer objects
│   └── entities/             # Database entities
└── rabbitmq/                 # Message queue module
    ├── events.consumer.ts    # Message consumer
    ├── rabbitmq.service.ts   # RabbitMQ service
    ├── rabbitmq.module.ts    # RabbitMQ module
    └── interfaces/           # Type definitions
```

## 📄 License

This project is licensed under the UNLICENSED license.
