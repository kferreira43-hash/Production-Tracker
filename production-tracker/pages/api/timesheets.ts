import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const timesheets = await prisma.timesheet.findMany({ include: { task: true } })
    res.json(timesheets)
  } else {
    res.status(405).end()
  }
}
