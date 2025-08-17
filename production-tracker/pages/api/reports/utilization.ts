import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default async function handler(req, res) {
  const timesheets = await prisma.timesheet.findMany()
  const total = timesheets.reduce((sum, t) => sum + t.hours, 0)
  res.json({ utilization: total })
}
