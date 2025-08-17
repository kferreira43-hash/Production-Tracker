import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const projects = await prisma.project.findMany({ include: { tasks: true } })
    res.json(projects)
  } else {
    res.status(405).end()
  }
}
