import prisma from "@@/server/utils"

export default defineEventHandler(async (event) => {
  const data = await readBody(event)
  const id = data.id
  delete data.id
  const el = await prisma.hiking.update({
    data,
    where: { id }
  })
  return el
})