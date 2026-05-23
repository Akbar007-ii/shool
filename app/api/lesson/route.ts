import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {

  const lessons = await prisma.lesson.findMany({
    include: {
      classroom: true,
      subject: true,
      teacher: true,
    },

    orderBy: {
      date: "desc",
    },
  });

  return Response.json(lessons);
}

export async function POST(req: Request) {

  try {

    const body = await req.json();

    const lesson = await prisma.lesson.create({
      data: {

        date: new Date(body.date),

        topic: body.topic,

        quarter: Number(body.quarter),

        classroomId: Number(body.classroomId),

        subjectId: Number(body.subjectId),

        teacherId: Number(body.teacherId),
      },
    });

    return Response.json(lesson);

  } catch (error) {

    console.log(error);

    return Response.json(
      { error: "Сабак түзүүдө ката кетти" },
      { status: 500 }
    );
  }
}
