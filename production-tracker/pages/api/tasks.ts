import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const tasks = await prisma.task.findMany({ include: { project: true } })
    res.json(tasks)
  } else {
    res.status(405).end()
  }
}
