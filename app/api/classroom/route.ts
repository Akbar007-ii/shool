import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  const classrooms = await prisma.classroom.findMany();
  return Response.json(classrooms);
}

export async function POST(req: Request) {
  const body = await req.json();

  const classroom = await prisma.classroom.create({
    data: { name: body.name },
  });

  return Response.json(classroom);
}

export async function DELETE(req: Request) {
  const body = await req.json();

  await prisma.classroom.delete({
    where: { id: body.id },
  });

  return Response.json({ success: true });
}

export async function PUT(req: Request) {
  const body = await req.json();

  const classroom = await prisma.classroom.update({
    where: { id: body.id },
    data: { name: body.name },
  });

  return Response.json(classroom);
}