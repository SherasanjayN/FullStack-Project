import { Router } from 'express'
import {
  createUser,
  deleteUser,
  getUser,
  getUsers,
  updateUser,
} from '../controllers/userController.js'

const router = Router()

router.route('/').post(createUser).get(getUsers)
router.route('/:id').get(getUser).put(updateUser).delete(deleteUser)

export default router
