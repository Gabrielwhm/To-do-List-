import express from "express"
import * as controller from "../controller/controller.js"

const router = express.Router()

router.post('/tasks', controller.createTask)
router.get('/tasks', controller.getTask)
router.delete('/tasks/:id', controller.deleteTask)

export default router