# BChat - Real-Time Chat Application

A full-stack real-time chat application built with React, Node.js, Socket.IO, and MongoDB. Users can sign up, create chat rooms, join existing rooms, and exchange messages in real time.

## Tech Stack

| Layer        | Technology                                                     |
|--------------|----------------------------------------------------------------|
| **Frontend** | React, TypeScript, Vite, Redux Toolkit, React Router           |
| **Backend**  | Node.js, Express, TypeScript, Socket.IO                        |
| **Database** | MongoDB (Mongoose)                                             |
| **Auth**     | JWT + bcrypt                                                   |
| **Infra**    | Docker, Docker Compose                                         |

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running
- [Git](https://git-scm.com/) (to clone the repository)

> **No local Node.js or MongoDB installation is required.** Everything runs inside Docker containers.

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd bchat
```

### 2. Configure environment variables

A `.env` file is included at the project root with default development values. (Review and update if needed)


### 3. Build and run with Docker Compose

```bash
docker compose up --build -d
```

This starts three containers:

| Service    | Port  | Description                        |
|------------|-------|------------------------------------|
| **client** | 5173  | Vite dev server (React frontend)   |
| **server** | 3001  | Express API + Socket.IO server     |
| **mongo**  | 27017 | MongoDB database                   |

### 4. Open the app

Open your browser and navigate to:

```
http://localhost:5173
```

### 5. Create an account

- Click **Sign Up** to create a new account
- Log in with your credentials
- Create a room or browse and join existing rooms
- Start chatting!

## Useful Commands

```bash
# Start all services
docker compose up -d

# Start with rebuild
docker compose up --build -d

# Stop all services
docker compose down

# View logs
docker compose logs -f

# View logs for a specific service
docker compose logs -f server
docker compose logs -f client

# Check container status
docker compose ps

# Restart a specific service
docker compose restart server
```

## Running Without Docker (Local Development)

If you prefer to run services locally instead of Docker:

### Prerequisites

- Node.js 20+
- MongoDB 7+ (running locally or via connection string)

### Server

```bash
cd server
npm install
npm run dev
```

### Client

```bash
cd client
npm install
npm run dev
```

> Make sure MongoDB is running and the `MONGODB_URI` in the `.env` file points to your local MongoDB instance (e.g., `mongodb://localhost:27017/bchat`).