# Online Student Campus Connect

A beginner-friendly React dashboard connected to a small Express API. The dashboard design and sample student information are unchanged.

## Install and run

Open two terminals from the project folder.

In the first terminal, install and start the backend:

```bash
cd backend
npm install
npm start
```

The API runs at `http://localhost:5000`. It provides the sample students at `http://localhost:5000/api/students`.

In the second terminal, install and start the React frontend:

```bash
cd client
npm install
npm run dev
```

Open the localhost address printed by Vite (normally `http://localhost:5173`). The backend CORS setting allows this frontend origin.

## Main files

- `src/App.jsx` loads the students from the backend and displays the existing dashboard.
- `src/components/Navbar.jsx`, `Sidebar.jsx`, and `TaskCard.jsx` make up the existing dashboard.
- `src/components/ErrorBoundary.jsx` shows a simple fallback message and Try Again button when a component throws an error.
- `src/config/axiosConfig.js` creates the Axios instance and rejects requests whose domain is not `http://localhost:5000`.
- `src/main.jsx` wraps the application in the error boundary.
- `backend/server.js` runs Express on port 5000 and returns sample students from `/api/students`.
