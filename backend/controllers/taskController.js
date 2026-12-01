import Task from '../models/Task.js'

export async function createTask(req, res) {
  const task = await Task.create(req.body)
  res.status(201).json(task)
}

export async function getTasks(req, res) {
  const tasks = await Task.find().populate('user', 'name email')
  res.json(tasks)
}

export async function getTask(req, res) {
  const task = await Task.findById(req.params.id).populate('user', 'name email')
  if (!task) {
    return res.status(404).json({ message: 'Task not found' })
  }
  res.json(task)
}

export async function updateTask(req, res) {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate('user', 'name email')
  if (!task) {
    return res.status(404).json({ message: 'Task not found' })
  }
  res.json(task)
}

export async function deleteTask(req, res) {
  const task = await Task.findByIdAndDelete(req.params.id)
  if (!task) {
    return res.status(404).json({ message: 'Task not found' })
  }
  res.status(204).end()
}
