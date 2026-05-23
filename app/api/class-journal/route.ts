import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const body = await req.json();

  const students = await prisma.student.findMany({
    where: {
      classroomId: Number(body.classroomId),
    },
    include: {
      classroom: true,
      grades: {
        include: {
          subject: true,
        },
      },
    },
    orderBy: [
      { lastName: "asc" },
      { firstName: "asc" },
    ],
  });

  const subjects = await prisma.subject.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return Response.json({
    students,
    subjects,
  });
}