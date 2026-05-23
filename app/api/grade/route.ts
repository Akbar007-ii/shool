import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const teacher = await prisma.teacher.findFirst();

    if (!teacher) {
      return Response.json(
        { error: "Адегенде мугалим кошуңуз" },
        { status: 400 }
      );
    }

    let lesson = await prisma.lesson.findFirst({
      where: {
        classroomId: Number(body.classroomId),
        subjectId: Number(body.subjectId),
        teacherId: teacher.id,
      },
      orderBy: { id: "desc" },
    });

    if (!lesson) {
      lesson = await prisma.lesson.create({
        data: {
          date: new Date(),
          topic: "Журнал сабагы",
          quarter: 1,
          classroomId: Number(body.classroomId),
          subjectId: Number(body.subjectId),
          teacherId: teacher.id,
        },
      });
    }

    const grade = await prisma.grade.create({
      data: {
        value: Number(body.value),
        studentId: Number(body.studentId),
        subjectId: Number(body.subjectId),
        teacherId: teacher.id,
        lessonId: lesson.id,
      },
    });

    return Response.json(grade);
  } catch (error) {
    console.log(error);
    return Response.json({ error: "Баа сакталган жок" }, { status: 500 });
  }
}
export async function PUT(req: Request) {
  try {
    const body = await req.json();

    const grade = await prisma.grade.update({
      where: {
        id: body.id,
      },

      data: {
        value: body.value,
      },
    });

    return Response.json(grade);

  } catch (error) {
    return Response.json(
      { error: "Баа өзгөртүүдө ката кетти" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const body = await req.json();

    await prisma.grade.delete({
      where: {
        id: body.id,
      },
    });

    return Response.json({
      success: true,
    });

  } catch (error) {
    return Response.json(
      { error: "Баа өчүрүүдө ката кетти" },
      { status: 500 }
    );
  }
}