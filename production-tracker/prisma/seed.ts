// Prisma seed script
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const project = await prisma.project.create({
    data: {
      name: "Sample Project",
      tasks: {
        create: [
          { name: "Design", hours: 20 },
          { name: "Fabrication", hours: 50 },
          { name: "Assembly", hours: 30 },
        ],
      },
    },
  })
  console.log("Seeded:", project)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
