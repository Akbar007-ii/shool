import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { email, password } = body;

    const teacher = await prisma.teacher.findUnique({
      where: {
        email,
      },
    });

    if (!teacher) {
      return NextResponse.json({
        success: false,
        message: "Колдонуучу табылган жок",
      });
    }

    if (teacher.password !== password) {
      return NextResponse.json({
        success: false,
        message: "Пароль туура эмес",
      });
    }

    return NextResponse.json({
      success: true,
      user: {
        id: teacher.id,
        name: teacher.name,
        email: teacher.email,
        role: teacher.role,
      },
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "Server error",
    });
  }
}