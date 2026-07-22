"use client";

import Link from "next/link";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { useCart } from "../../context/CartContext";

export default function CarritoPage() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
    clearCart,
  } = useCart();

  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-14">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-amber-800">
          Tu carrito
        </p>

        <h1 className="mb-10 text-4xl font-bold text-stone-900">
          Productos seleccionados
        </h1>

        {cart.length === 0 ? (
          <div className="rounded-3xl border border-stone-200 bg-white p-10 text-center shadow-sm">
            <p className="mb-5 text-lg text-stone-600">
              Tu carrito está vacío.
            </p>

            <Link
              href="/tienda"
              className="inline-block rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
            >
              Ir a la tienda
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-6">
              {cart.map((item) => (
                <article
                  key={item.id}
                  className="grid gap-4 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm transition duration-300 hover:shadow-md md:grid-cols-[120px_1fr]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-full rounded-2xl object-cover"
                  />

                  <div className="flex flex-col justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold text-stone-900">
                        {item.name}
                      </h2>

                      <p className="mt-1 text-sm text-stone-600">
                        {item.category} · {item.presentation} · Origen{" "}
                        {item.origin}
                      </p>

                      <p className="mt-3 text-lg font-bold text-stone-900">
                        ${item.price.toLocaleString("es-CO")}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="cursor-pointer rounded-full border border-stone-300 px-3 py-1 transition hover:bg-stone-100 active:scale-95"
                      >
                        -
                      </button>

                      <span className="min-w-8 text-center font-medium text-stone-900">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="cursor-pointer rounded-full border border-stone-300 px-3 py-1 transition hover:bg-stone-100 active:scale-95"
                      >
                        +
                      </button>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-3 cursor-pointer text-sm text-red-600 transition hover:underline"
                      >
                        Eliminar
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-sm text-stone-500">Subtotal producto</p>
                      <p className="text-lg font-semibold text-stone-900">
                        ${(item.price * item.quantity).toLocaleString("es-CO")}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="h-fit rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-2xl font-bold text-stone-900">
                Resumen
              </h2>

              <div className="mb-4 flex items-center justify-between text-stone-600">
                <span>Subtotal</span>
                <span>${totalPrice.toLocaleString("es-CO")}</span>
              </div>

              <div className="mb-6 flex items-center justify-between text-stone-600">
                <span>Envío</span>
                <span>Se calculará después</span>
              </div>

              <div className="mb-8 flex items-center justify-between border-t border-stone-200 pt-4 text-lg font-bold text-stone-900">
                <span>Total</span>
                <span>${totalPrice.toLocaleString("es-CO")}</span>
              </div>

              <Link
                href="/checkout"
                className="mb-3 block w-full rounded-full bg-stone-900 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-stone-700"
              >
                Continuar compra
              </Link>

              <button
                onClick={clearCart}
                className="w-full rounded-full border border-stone-300 px-6 py-3 text-sm font-medium text-stone-800 transition hover:bg-stone-100"
              >
                Vaciar carrito
              </button>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}