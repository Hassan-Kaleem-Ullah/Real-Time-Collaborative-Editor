# Real-Time Collaborative Editor

A simple real-time collaborative code editor built with React and Node.js. Multiple users can open the application from different browsers, enter their names, and edit the same shared code document simultaneously.

## Features

- Join the shared editor by entering a username.
- See the names of other users currently connected.
- Edit the same code document from multiple browsers.
- Real-time code synchronization between connected users.
- Monaco Editor for a familiar code-editing experience.
- Yjs-powered collaborative editing.
- Docker-based deployment support.

## Tech Stack

Frontend
- React 19
- Vite
- Monaco Editor
- Yjs
- y-monaco
- y-socket.io
- Tailwind CSS 4

Backend
- Node.js
- Express 5
- Socket.IO
- y-socket.io

## How It Works

When a user opens the application and enters their name, they automatically join the shared editing environment.

Other connected users can see their names, and everyone works on the same document. Changes made by one user are synchronized with the other connected users in real time using Yjs and Socket.IO.

There are no separate rooms or room IDs. All connected users share the same editing space.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```terminal
git clone https://github.com/Hassan-Kaleem-Ullah/Real-Time-Collaborative-Editor.git
cd Real-Time-Collaborative-Editor
```

Install frontend dependencies:

```terminal
cd Frontend
npm install
```

Start the frontend development server:

```terminal
npm run dev
```

Install backend dependencies in a separate terminal:

```terminal
cd Backend
npm install
```

Start the backend using your server entry point.

> Make sure the frontend is configured to connect to the backend server.

## Docker Deployment

The project also includes a separate deployment branch with Docker-based deployment configuration.

## Author

**Hassan Kaleem Ullah**

[GitHub Profile](https://github.com/Hassan-Kaleem-Ullah)