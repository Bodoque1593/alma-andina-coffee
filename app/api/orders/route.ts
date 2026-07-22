import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

// Definimos la estructura exacta de los items
interface OrderItemInput {
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

// Definimos la estructura de lo que llega en el Body
interface OrderRequestBody {
  customerName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  city: string;
  address: string;
  complement?: string;
  notes?: string;
  subtotal: number;
  total: number;
  paymentReference: string;
  items: OrderItemInput[];
}

export async function POST(request: Request) {
  try {
    const body: OrderRequestBody = await request.json();

    const {
      customerName,
      lastName,
      email,
      phone,
      department,
      city,
      address,
      complement,
      notes,
      subtotal,
      total,
      paymentReference,
      items,
    } = body;

    // Validación estricta
    if (!customerName || !email || !paymentReference || !items || items.length === 0) {
      return NextResponse.json(
        { error: "Datos incompletos para procesar la orden." },
        { status: 400 }
      );
    }

    // CREACIÓN DE LA ORDEN (Sin 'any')
    // Nota: Si aquí te sale línea roja, mira el paso 2 abajo.
    const createdOrder = await prisma.order.create({
      data: {
        customerName,
        lastName,
        email,
        phone,
        department,
        city,
        address,
        complement: complement || null,
        notes: notes || null,
        subtotal,
        total,
        status: "pending",
        items: {
          create: items.map((item: OrderItemInput) => ({
            productId: item.productId,
            productName: item.productName,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            subtotal: item.subtotal,
          })),
        },
      },
      include: {
        items: true,
      },
    });

    return NextResponse.json({
      success: true,
      order: createdOrder,
    });
  } catch (error) {
    console.error("ERROR EN ORDEN:", error);
    return NextResponse.json(
      { error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}