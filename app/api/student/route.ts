import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  const students = await prisma.student.findMany({
    include: {
      classroom: true,
      grades: true,
    },
    orderBy: {
      lastName: "asc",
    },
  });

  return Response.json(students);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const existing = await prisma.student.findFirst({
      where: {
        firstName: body.firstName,
        lastName: body.lastName,
        classroomId: Number(body.classroomId),
      },
    });

    if (existing) {
      return Response.json(
        { error: "Бул окуучу бул класста мурун эле бар" },
        { status: 400 }
      );
    }

    const student = await prisma.student.create({
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        classroomId: Number(body.classroomId),
      },
    });

    return Response.json(student);
  } catch (error) {
    console.log(error);
    return Response.json({ error: "Ката кетти" }, { status: 500 });
  }
}