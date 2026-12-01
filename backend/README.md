# Backend API

## Run it

Start MongoDB, then from this folder run:

```sh
npm install
npm run dev
```

The server uses `mongodb://127.0.0.1:27017/task-manager` by default. Set
`MONGO_URI` to use another MongoDB connection string and `PORT` to change the
server port (default `5000`).

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET, POST | `/api/users` | List or create users |
| GET, PUT, DELETE | `/api/users/:id` | Read, update, or delete one user |
| GET, POST | `/api/tasks` | List or create tasks |
| GET, PUT, DELETE | `/api/tasks/:id` | Read, update, or delete one task |

Users need `name` and `email`. Tasks need a `title`; `description` and `user`
(a user ID) are optional. Task `status` can be `pending`, `in-progress`, or
`completed`.
