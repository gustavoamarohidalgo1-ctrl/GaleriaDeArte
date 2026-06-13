import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        { success: false, errors: ["El email es obligatorio"] },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, errors: ["Email inválido"] },
        { status: 400 }
      );
    }

    // Simulate storing the subscription

    return NextResponse.json({
      success: true,
      message: "Te has suscrito correctamente al newsletter. Recibirás nuestras novedades pronto.",
    });
  } catch {
    return NextResponse.json(
      { success: false, errors: ["Error al procesar la solicitud"] },
      { status: 500 }
    );
  }
}
