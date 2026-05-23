import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  const studentsCount = await prisma.student.count();
  const teachersCount = await prisma.teacher.count();
  const classroomsCount = await prisma.classroom.count();

  const director =
    (await prisma.teacher.findFirst({
      where: { role: "director" },
    })) ||
    (await prisma.teacher.findFirst({
      where: { role: "admin" },
    }));

  return Response.json({
    schoolName: "№12 атындагы орто мектеп",
    schoolType: "Мамлекеттик",
    address: "Бишкек шаары, Ленин району",
    phone: "+996 312 12 34 56",
    email: "school12@mail.kg",
    workTime: "08:00 - 17:00",

    studentsCount,
    teachersCount,
    classroomsCount,

    directorName: director?.name || "Директор кошула элек",
    directorEmail: director?.email || "",
  });
}