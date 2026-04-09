# NestJS Chat Application

A real-time chat application built with NestJS, TypeORM, and Socket.IO.

## Features

- User authentication with JWT
- Real-time messaging with WebSockets
- Room-based chat
- Message persistence

## Installation

```bash
npm install
npm run start:dev
```

## API Endpoints

- POST /auth/register - Register user
- POST /auth/login - Login user
- WebSocket events: joinRoom, sendMessage, newMessage
