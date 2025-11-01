import type { Request, Response } from "express";
import { createViaBody, deleteAll, readTask } from "../service/user.js"

interface CreateTaskDTO {
    taks: string;
}

export const createTask = async (req: Request, res: Response) => {
    try {

        const { task }: { task: string } = req.body

        if (!task || task.trim() === '') {
            return res.status(400).json({ error: 'Task is required' })
        }

        const result = await createViaBody({ task })

        res.status(201).json({ message: 'Task Created Successfully', data: result })
    } catch (error) {
        console.error('Error creating task:', error)
        return res.status(500).json({ error: 'Internal server error' })
    }
}

export const getTask = async (req: Request, res: Response) => {

    try {
        const result = await readTask()
        return res.status(200).json({ status: result })
    } catch (error) {
        return error
    }

}


export const deleteTask = async (req: Request, res: Response) => {

    let { id } = req.params

    if (!id) { return res.status(400).send('Tarefa nao encontrada!') }

    try {
        const result = await deleteAll(id)

        return res.status(200).json({ message: result })
    } catch (error) {
        return error

    }
}
