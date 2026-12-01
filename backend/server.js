import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import mongoose from 'mongoose'
import errorHandler from './middleware/errorHandler.js'
import taskRoutes from './routes/taskRoutes.js'
import userRoutes from './routes/userRoutes.js'

const app = express()
const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/task-manager'

app.use(helmet())
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/students', (req, res) => {
  res.json([
    { name: 'Shera Sanjay N', count: 49 },
    { name: 'Manova', count: 27 },
    { name: 'Rithish Krishna', count: 40 },
  ])
})

app.use('/api/users', userRoutes)
app.use('/api/tasks', taskRoutes)

app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`)
  error.statusCode = 404
  next(error)
})
app.use(errorHandler)

mongoose
  .connect(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API server is running at http://localhost:${PORT}`)
    })
  })
  .catch((error) => {
    console.error('Could not connect to MongoDB:', error.message)
    process.exitCode = 1
  })
