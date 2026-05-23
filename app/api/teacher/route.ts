import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  const teachers = await prisma.teacher.findMany({
    include: {
      subjects: {
        include: {
          subject: true,
        },
      },
    },
  });

  return Response.json(teachers);
}

export async function POST(req: Request) {
  const body = await req.json();

  const teacher = await prisma.teacher.create({
    data: {
      name: body.name,
      email: body.email,
      password: body.password,
    },
  });

  return Response.json(teacher);
}

export async function DELETE(req: Request) {
  const body = await req.json();

  await prisma.teacher.delete({
    where: {
      id: body.id,
    },
  });

  return Response.json({ success: true });
}

export async function PUT(req: Request) {
  const body = await req.json();

  const teacher = await prisma.teacher.update({
    where: {
      id: body.id,
    },

    data: {
      name: body.name,
      email: body.email,
    },
  });

  return Response.json(teacher);
}