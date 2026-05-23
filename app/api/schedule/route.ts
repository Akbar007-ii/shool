import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  const schedules = await prisma.schedule.findMany({
    include: {
      classroom: true,
      subject: true,
      teacher: true,
    },
    orderBy: {
      startTime: "asc",
    },
  });

  return Response.json(schedules);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const schedule = await prisma.schedule.create({
      data: {
        day: body.day,
        startTime: body.startTime,
        endTime: body.endTime,
        room: body.room,
        topic: body.topic || "",
        homework: "",
        classroomId: Number(body.classroomId),
        subjectId: Number(body.subjectId),
        teacherId: Number(body.teacherId),
      },
    });

    return Response.json(schedule);
  } catch (error) {
    return Response.json({ error: "Сабак кошулган жок" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();

    const schedule = await prisma.schedule.update({
      where: {
        id: Number(body.id),
      },
      data: {
        day: body.day,
        startTime: body.startTime,
        endTime: body.endTime,
        room: body.room,
        topic: body.topic || "",
        classroomId: Number(body.classroomId),
        subjectId: Number(body.subjectId),
        teacherId: Number(body.teacherId),
      },
    });

    return Response.json(schedule);
  } catch (error) {
    return Response.json({ error: "Сабак өзгөртүлгөн жок" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const body = await req.json();

    await prisma.schedule.delete({
      where: {
        id: Number(body.id),
      },
    });

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: "Сабак өчүрүлгөн жок" }, { status: 500 });
  }
}