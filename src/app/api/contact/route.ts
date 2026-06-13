import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    // Validation
    const errors: string[] = [];
    if (!name?.trim()) errors.push("El nombre es requerido");
    if (!email?.trim()) errors.push("El email es requerido");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Email inválido");
    if (!message?.trim()) errors.push("El mensaje es requerido");
    if (message && message.trim().length < 10) errors.push("El mensaje debe tener al menos 10 caracteres");

    if (errors.length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    // In production, send email here (e.g., with Resend, SendGrid, etc.)

    return NextResponse.json({
      success: true,
      message: "Mensaje recibido correctamente. Te responderemos pronto.",
    });
  } catch {
    return NextResponse.json(
      { success: false, errors: ["Error al procesar la solicitud"] },
      { status: 500 }
    );
  }
}
