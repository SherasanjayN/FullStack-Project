import User from '../models/User.js'

export async function createUser(req, res) {
  const user = await User.create(req.body)
  res.status(201).json(user)
}

export async function getUsers(req, res) {
  const users = await User.find()
  res.json(users)
}

export async function getUser(req, res) {
  const user = await User.findById(req.params.id)
  if (!user) {
    return res.status(404).json({ message: 'User not found' })
  }
  res.json(user)
}

export async function updateUser(req, res) {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })
  if (!user) {
    return res.status(404).json({ message: 'User not found' })
  }
  res.json(user)
}

export async function deleteUser(req, res) {
  const user = await User.findByIdAndDelete(req.params.id)
  if (!user) {
    return res.status(404).json({ message: 'User not found' })
  }
  res.status(204).end()
}
