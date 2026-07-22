import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { data } = body;
    const transaction = data.transaction;

    // 1. Validar que la transacción sea de un evento de transacción terminado
    if (body.event !== "transaction.updated") {
      return NextResponse.json({ received: true });
    }

    // 2. Buscar la orden en tu base de datos por la referencia
    const reference = transaction.reference;
    const wompiStatus = transaction.status; // APPROVED, DECLINED, VOIDED

    // Mapeamos el estado de Wompi a tu base de datos
    let newStatus = "pending";
    if (wompiStatus === "APPROVED") newStatus = "approved";
    if (wompiStatus === "DECLINED") newStatus = "declined";

    // 3. Actualizar la orden en Prisma
    await prisma.order.update({
      where: { paymentReference: reference },
      data: { status: newStatus },
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("WEBHOOK ERROR:", error);
    return NextResponse.json({ error: "Webhook failed" }, { status: 500 });
  }
}