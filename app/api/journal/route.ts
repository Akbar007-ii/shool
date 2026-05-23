import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// 1. БАЗАДАН ОКУУЧУЛАРДЫ ЖАНА БААЛАРДЫ АЛЫП КЕЛҮҮ (GET)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const classroomId = parseInt(searchParams.get("classroomId") || "");
    const subjectId = parseInt(searchParams.get("subjectId") || "");

    if (!classroomId || !subjectId) {
      return NextResponse.json({ error: "Класс жана предмет тандалышы керек" }, { status: 400 });
    }

    // Тандалган класстагы окуучуларды жана алардын ушул предметтеги бааларын тартабыз
    const students = await prisma.student.findMany({
      where: { classroomId: classroomId },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        grades: {
          where: { subjectId: subjectId },
          select: {
            id: true,
            value: true,
            lessonId: true,
            quarter: true,
          },
        },
      },
    });

    // Ушул класс жана предмет үчүн өтүлгөн сабактарды (даталарды) тартабыз
    const lessons = await prisma.lesson.findMany({
      where: {
        classroomId: classroomId,
        subjectId: subjectId,
      },
      orderBy: { date: "asc" },
    });

    return NextResponse.json({ students, lessons });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Маалыматты алууда ката кетти" }, { status: 500 });
  }
}

// 2. ЖАҢЫ БАА КОЮУ ЖАНА ЖАҢЫЛОО (POST)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { studentId, teacherId, subjectId, lessonId, value, quarter } = body;

    // Эгер мугалим бааны өчүрүп салса (бош калтырса), базадан ал бааны өчүрөбүз
    if (!value || value.trim() === "") {
      await prisma.grade.deleteMany({
        where: {
          studentId,
          lessonId,
          subjectId,
        },
      });
      return NextResponse.json({ message: "Баа өчүрүлдү" });
    }

    // Бул окуучуга ушул сабакта мурун баа коюлганбы, текшеребиз
    const existingGrade = await prisma.grade.findFirst({
      where: {
        studentId,
        lessonId,
        subjectId,
      },
    });

    if (existingGrade) {
      // Эгер баа бар болсо, аны жаңылайбыз (мисалы "4" эле, "5" кылды)
      const updatedGrade = await prisma.grade.update({
        where: { id: existingGrade.id },
        data: { value: value.toString() },
      });
      return NextResponse.json(updatedGrade);
    } else {
      // Эгер баа жок болсо, жаңы түзөбүз
      const newGrade = await prisma.grade.create({
        data: {
          value: value.toString(),
          quarter: quarter || 1,
          studentId,
          teacherId,
          subjectId,
          lessonId,
        },
      });
      return NextResponse.json(newGrade);
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Бааны сактоодо ката кетти" }, { status: 500 });
  }
}