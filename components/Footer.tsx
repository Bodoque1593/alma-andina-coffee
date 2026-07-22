import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1a1512] text-[#f8f5ef]">
      {/* Sección de Newsletter / Club de Café */}
      <div className="border-b border-white/5 py-16">
        <div className="mx-auto max-w-7xl px-8 text-center">
          <h3 className="mb-4 font-serif text-3xl italic tracking-wide">Únete al Club de Café</h3>
          <p className="mb-8 text-[11px] uppercase tracking-[0.3em] text-[#d4af37]">
            Recibe acceso exclusivo a lotes de edición limitada
          </p>
          <div className="mx-auto flex max-w-md gap-2">
            <input 
              type="email" 
              placeholder="Tu correo electrónico" 
              className="w-full border-b border-[#f8f5ef]/30 bg-transparent py-2 text-sm outline-none focus:border-[#d4af37] transition-all"
            />
            <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4af37] hover:text-[#f8f5ef] transition-colors">
              Suscribirse
            </button>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="mx-auto grid max-w-7xl gap-16 px-8 py-20 md:grid-cols-4">
        {/* Marca y Propósito */}
        <div className="col-span-2">
          <h3 className="mb-6 font-serif text-2xl tracking-[0.1em]">ALMA ANDINA</h3>
          <p className="max-w-sm text-[13px] leading-8 text-[#ddd5cb]/60 font-light">
            Seleccionamos y tostamos los granos más excepcionales de los Andes colombianos. 
            Nuestra misión es llevar la pureza del origen directamente a tu taza, 
            respetando el trabajo artesanal de nuestros caficultores.
          </p>
        </div>

        {/* Navegación */}
        <div>
          <h4 className="mb-6 text-[11px] font-bold uppercase tracking-[0.25em] text-[#d4af37]">Explorar</h4>
          <ul className="space-y-4 text-[13px] font-light text-[#ddd5cb]/60">
            <li><Link href="/" className="hover:text-[#f8f5ef] transition-colors">Inicio</Link></li>
            <li><Link href="/tienda" className="hover:text-[#f8f5ef] transition-colors">Tienda</Link></li>
            <li><Link href="/negocios" className="hover:text-[#f8f5ef] transition-colors">Negocios B2B</Link></li>
            <li><Link href="/contacto" className="hover:text-[#f8f5ef] transition-colors">Contacto</Link></li>
          </ul>
        </div>

        {/* Contacto / Ubicación */}
        <div>
          <h4 className="mb-6 text-[11px] font-bold uppercase tracking-[0.25em] text-[#d4af37]">Cundinamarca</h4>
          <p className="text-[13px] leading-8 text-[#ddd5cb]/60 font-light">
            Suministro premium para hoteles, <br />
            restaurantes y espacios gourmet. <br />
            <span className="mt-4 block italic">info@almaandina.com</span>
          </p>
        </div>
      </div>

      {/* Barra Inferior de Copyright */}
      <div className="border-t border-white/5 px-8 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-[9px] uppercase tracking-[0.2em] text-[#ddd5cb]/30">
            © 2024 Alma Andina · Premium Colombian Coffee
          </p>
          <div className="flex gap-8">
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#ddd5cb]/30 cursor-pointer hover:text-[#f8f5ef]">Privacidad</span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#ddd5cb]/30 cursor-pointer hover:text-[#f8f5ef]">Términos</span>
          </div>
        </div>
      </div>
    </footer>
  );
}