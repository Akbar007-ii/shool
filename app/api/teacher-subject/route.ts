import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const body = await req.json();

  const link = await prisma.teacherSubject.create({
    data: {
      teacherId: Number(body.teacherId),
      subjectId: Number(body.subjectId),
    },
  });

  return Response.json(link);
}