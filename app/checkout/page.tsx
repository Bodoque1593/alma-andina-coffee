"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { useCart } from "../../context/CartContext";
import { useRouter } from "next/navigation";

// --- DEFINICIÓN DE TIPOS REALES (ADIÓS AL ANY) ---
interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface WompiTransaction {
  status: "APPROVED" | "DECLINED" | "VOIDED" | "ERROR" | "PENDING";
}

interface WompiResult {
  transaction: WompiTransaction;
}

interface WompiWidgetOptions {
  currency: string;
  amountInCents: number;
  reference: string;
  publicKey: string | undefined;
  signature: { integrity: string };
  redirectUrl: string;
}

declare global {
  interface Window {
    WidgetCheckout: new (options: WompiWidgetOptions) => {
      open: (callback: (result: WompiResult) => void) => void;
    };
  }
}

export default function CheckoutPage() {
  const { cart, totalPrice } = useCart() as { cart: CartItem[], totalPrice: number };
  const router = useRouter();

  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    direccion: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const reference = `ALMA-${Date.now()}`;
      const amountInCents = Math.round(totalPrice * 100);

      // 1. Obtener firma de integridad
      const resSig = await fetch("/api/wompi/integrity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference, amountInCents, currency: "COP" }),
      });
      
      const sigData = await resSig.json() as { signature: string };

      // 2. Ejecutar Wompi con tipos definidos
      if (typeof window.WidgetCheckout !== "undefined") {
        const checkout = new window.WidgetCheckout({
          currency: "COP",
          amountInCents: amountInCents,
          reference: reference,
          publicKey: process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY,
          signature: { integrity: sigData.signature },
          redirectUrl: `${window.location.origin}/confirmacion`, 
        });

        checkout.open((result: WompiResult) => {
          if (result.transaction.status === "APPROVED") {
            router.push(`/confirmacion?ref=${reference}`);
          }
        });
      } else {
        throw new Error("El widget de Wompi no se ha cargado.");
      }

    } catch (err) {
      setError("Error al procesar el pago. Verifica tu conexión.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      <Navbar />
      <section className="mx-auto max-w-5xl px-6 py-14">
        <h1 className="text-4xl font-bold mb-10 text-stone-900">Finalizar compra</h1>
        
        <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
            <h2 className="text-2xl font-bold mb-6 text-stone-900">Datos de Envío</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <input type="text" name="nombre" placeholder="Nombre *" onChange={handleChange} className="p-4 border rounded-2xl outline-none focus:border-stone-500" required />
              <input type="email" name="email" placeholder="Email *" onChange={handleChange} className="p-4 border rounded-2xl outline-none focus:border-stone-500" required />
            </div>
            <input type="text" name="direccion" placeholder="Dirección completa *" onChange={handleChange} className="w-full mt-4 p-4 border rounded-2xl outline-none focus:border-stone-500" required />
          </div>

          <aside className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm h-fit">
            <h2 className="text-2xl font-bold mb-6 text-stone-900">Tu Pedido</h2>
            <div className="space-y-3 mb-6">
              {cart.map((item: CartItem) => (
                <div key={item.id} className="flex justify-between text-stone-600">
                  <span>{item.name} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toLocaleString("es-CO")}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between border-t pt-6 text-2xl font-bold text-stone-900">
              <span>Total</span>
              <span>${totalPrice.toLocaleString("es-CO")}</span>
            </div>
            {error && <p className="text-red-500 text-sm mt-4 font-medium">{error}</p>}
            <button
              type="submit"
              disabled={loading || cart.length === 0}
              className="w-full mt-8 bg-stone-900 text-white py-5 rounded-full font-bold hover:bg-stone-800 transition-all disabled:bg-stone-300"
            >
              {loading ? "PREPARANDO PAGO..." : "PAGAR AHORA"}
            </button>
          </aside>
        </form>
      </section>
      <Footer />
    </main>
  );
}