import { prisma } from "../libs/prisma.js"

export const createViaBody = async (dados: any) => {

    const userCreate = await prisma.user.create({
        data: {
            task: dados.task
        }
    })
    return userCreate
}

export const readTask = async () => {

    const tasks = await prisma.user.findMany({
        select: {
            task: true
        }
    })
    return tasks
}

export const deleteAll = async (data: string) => {

    const tasks = await prisma.user.deleteMany({
        where: {
            task: data
        }
    })
    return tasks
}

