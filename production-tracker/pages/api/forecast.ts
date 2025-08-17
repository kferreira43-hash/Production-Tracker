import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default async function handler(req, res) {
  const tasks = await prisma.task.findMany()
  const totalHours = tasks.reduce((sum, t) => sum + t.hours, 0)
  res.json({ forecastedHours: totalHours })
}
