import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const exists = await prisma.teacher.findUnique({
      where: { email: body.email },
    });

    if (exists) {
      return Response.json(
        { error: "Бул email мурун катталган" },
        { status: 400 }
      );
    }

    const teacher = await prisma.teacher.create({
      data: {
        name: body.name,
        email: body.email,
        password: body.password,
      },
    });

    return Response.json(teacher);
  } catch (error) {
    console.log(error);
    return Response.json({ error: "Ката кетти" }, { status: 500 });
  }
}