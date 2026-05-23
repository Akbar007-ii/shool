import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function avg(values: number[]) {
  if (values.length === 0) return 0;
  return Number((values.reduce((a, b) => a + b, 0) / values.length).toFixed(2));
}

export async function GET() {
  const students = await prisma.student.findMany({
    include: {
      classroom: true,
      grades: {
        include: {
          subject: true,
        },
      },
    },
  });

  const classrooms = await prisma.classroom.findMany();
  const subjects = await prisma.subject.findMany();

  const classRanking = classrooms
    .map((c) => {
      const grades = students
        .filter((s) => s.classroomId === c.id)
        .flatMap((s) => s.grades.map((g) => g.value));

      return {
        id: c.id,
        name: c.name,
        average: avg(grades),
        count: grades.length,
      };
    })
    .sort((a, b) => b.average - a.average);

  const studentRanking = students
    .map((s) => ({
      id: s.id,
      name: `${s.lastName} ${s.firstName}`,
      classroom: s.classroom?.name,
      average: avg(s.grades.map((g) => g.value)),
      count: s.grades.length,
    }))
    .sort((a, b) => b.average - a.average);

  const subjectRanking = subjects
    .map((sub) => {
      const grades = students.flatMap((s) =>
        s.grades.filter((g) => g.subjectId === sub.id).map((g) => g.value)
      );

      return {
        id: sub.id,
        name: sub.name,
        average: avg(grades),
        count: grades.length,
      };
    })
    .sort((a, b) => b.average - a.average);

  const classSubjectRanking = classrooms.map((c) => ({
    id: c.id,
    name: c.name,
    subjects: subjects
      .map((sub) => {
        const grades = students
          .filter((s) => s.classroomId === c.id)
          .flatMap((s) =>
            s.grades.filter((g) => g.subjectId === sub.id).map((g) => g.value)
          );

        return {
          id: sub.id,
          name: sub.name,
          average: avg(grades),
          count: grades.length,
        };
      })
      .sort((a, b) => b.average - a.average),
  }));

  return Response.json({
    classRanking,
    studentRanking,
    subjectRanking,
    classSubjectRanking,
  });
}