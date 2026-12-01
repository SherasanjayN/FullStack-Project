export default function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error)
  }

  let statusCode = error.statusCode || 500
  let message = statusCode === 500 ? 'Internal server error' : error.message

  if (error.name === 'ValidationError') {
    statusCode = 400
    message = error.message
  } else if (error.name === 'CastError') {
    statusCode = 400
    message = 'Invalid ID'
  } else if (error.code === 11000) {
    statusCode = 409
    message = 'A user with that email already exists'
  } else if (error.type === 'entity.parse.failed') {
    statusCode = 400
    message = 'Invalid JSON body'
  }

  res.status(statusCode).json({ message })
}
