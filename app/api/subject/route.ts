import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  const subjects = await prisma.subject.findMany();
  return Response.json(subjects);
}

export async function POST(req: Request) {
  const body = await req.json();

  const subject = await prisma.subject.create({
    data: {
      name: body.name,
    },
  });

  return Response.json(subject);
}