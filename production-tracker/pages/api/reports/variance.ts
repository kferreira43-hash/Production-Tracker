import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default async function handler(req, res) {
  const tasks = await prisma.task.findMany()
  const planned = tasks.reduce((sum, t) => sum + t.hours, 0)
  const timesheets = await prisma.timesheet.findMany()
  const actual = timesheets.reduce((sum, t) => sum + t.hours, 0)
  res.json({ planned, actual, variance: actual - planned })
}
