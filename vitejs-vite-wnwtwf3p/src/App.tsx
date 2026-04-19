import { useEffect, useState } from 'react';

export default function LandingInstagramProducto() {
  const fotos = [
    'https://http2.mlstatic.com/D_NQ_NP_862915-MLA110625144219_042026-F.jpg',
    'https://http2.mlstatic.com/D_NQ_NP_712704-MLA110058484459_042026-F.jpg',
    'https://http2.mlstatic.com/D_NQ_NP_745818-MLA110625054585_042026-F.jpg',
    'https://http2.mlstatic.com/D_NQ_NP_687158-MLA109736481892_042026-F.jpg',
    'https://http2.mlstatic.com/D_NQ_NP_877704-MLA109735902830_042026-F.jpg',
    'https://http2.mlstatic.com/D_NQ_NP_654415-MLA109211852302_042026-F.jpg',
    'https://http2.mlstatic.com/D_NQ_NP_773004-MLA109464497942_042026-F.jpg',
    'https://http2.mlstatic.com/D_NQ_NP_601172-MLA109463261064_042026-F.jpg',
    'https://http2.mlstatic.com/D_NQ_NP_745350-MLA109211349488_042026-F.jpg',
    'https://http2.mlstatic.com/D_NQ_NP_803887-MLA110058484479_042026-F.jpg',
  ];

  const [fotoActiva, setFotoActiva] = useState(0);
  const [mensajeVisible, setMensajeVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFotoActiva((prev) => (prev + 1) % fotos.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [fotos.length]);

  const producto = {
    titulo: 'Remera algodon premium california',
    precio: '$27.999',
    precioAnterior: '$36.999',
    cuotas: '6 cuotas sin interés de $5.000',
    envio: 'Envíos a todo el país por correo o mensajería.',
    stock: 'Disponible para producción',
    urgencia: '🔥 Esta semana estamos tomando pedidos con entrega prioritaria',
    badge: 'Más vendido',
    whatsApp:
      'https://wa.me/5491167936208?text=Hola%20quiero%20comprar%20la%20remera%20algodon%20premium%20california',
    instagram: 'https://www.instagram.com/laboratorioderemeras.ar/?hl=es',
    pagoLink: 'https://mpago.la/1PsiwVo',
    web: 'https://www.laboratorioderemeras.com.ar',
  };

  return (
    <div className="min-h-screen bg-[#ededed] text-[#333]">
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#fff159] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black font-bold text-white shadow-sm">
              LR
            </div>
            <div>
              <div className="text-sm font-bold sm:text-base">
                Laboratorio de Remeras
              </div>
              <div className="text-xs text-black/70">
                Diseños únicos, compra rápida y atención directa
              </div>
            </div>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <a
              href={producto.whatsApp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-xl bg-[#00a650] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              WhatsApp
            </a>

            <a
              href={producto.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-xl bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              Instagram
            </a>

            <a
              href={producto.web}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              Web
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl p-4 md:p-6">
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-black/10 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                {producto.badge}
              </span>
              <span className="text-xs font-medium text-black/60">
                {fotoActiva + 1} / {fotos.length}
              </span>
            </div>

            <div className="group relative mb-4 overflow-hidden rounded-3xl border border-black/10 bg-[#f6f6f6]">
              <img
                src={fotos[fotoActiva]}
                alt="Producto principal"
                className="h-[420px] w-full object-cover transition duration-300 group-hover:scale-[1.03] md:h-[560px]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent p-4 text-white">
                <div className="text-sm font-semibold">
                  Remera personalizada premium
                </div>
                <div className="text-xs text-white/85">
                  Calidad Full HD · Estampa duradera · Hecha a pedido
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {fotos.map((foto, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setFotoActiva(i)}
                  className={`overflow-hidden rounded-2xl border bg-white transition ${
                    fotoActiva === i
                      ? 'border-blue-500 ring-2 ring-blue-200'
                      : 'border-black/10 hover:border-black/30'
                  }`}
                  aria-label={`Ver foto ${i + 1}`}
                >
                  <img
                    src={foto}
                    alt={`Miniatura ${i + 1}`}
                    className="h-20 w-full object-cover sm:h-24"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  {producto.stock}
                </span>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                  Envíos a todo el país
                </span>
              </div>

              <h1 className="text-3xl font-bold leading-tight md:text-4xl">
                {producto.titulo}
              </h1>

              <p className="mt-3 rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm font-medium text-orange-700">
                {producto.urgencia}
              </p>

              <div className="mt-4 flex flex-wrap items-end gap-3">
                <span className="text-4xl font-bold tracking-tight">
                  {producto.precio}
                </span>
                <span className="text-lg text-gray-400 line-through">
                  {producto.precioAnterior}
                </span>
              </div>

              <div className="mt-1 text-base font-semibold text-green-700">
                {producto.cuotas}
              </div>

              <div className="mt-5 grid gap-3">
                <a
                  href={producto.pagoLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl bg-blue-500 py-3 text-center font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-md"
                >
                  Comprar ahora
                </a>

                <a
                  href={producto.whatsApp}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl bg-green-600 py-3 text-center font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-md"
                >
                  Comprar por WhatsApp
                </a>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-50 p-3 text-center">
                  <div className="font-semibold">DTF Full HD</div>
                  <div className="text-black/60">Alta definición</div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3 text-center">
                  <div className="font-semibold">Algodón Premium</div>
                  <div className="text-black/60">Suave y durable</div>
                </div>
                <div className="col-span-2 rounded-2xl bg-slate-50 p-3 text-center sm:col-span-1">
                  <div className="font-semibold">Atención directa</div>
                  <div className="text-black/60">Respuesta rápida</div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm text-sm leading-6">
              <h2 className="mb-3 text-lg font-bold">Descripción</h2>

              <p className="mb-3">
                ¿Querés tener una remera con el diseño que siempre soñaste, de
                tu banda, peli o personaje favorito?
              </p>

              <p className="mb-3">
                En Laboratorio de Remeras hacemos la prenda que te representa,
                con la mejor calidad y durabilidad del mercado.
              </p>

              <p className="mb-3">
                Usamos tecnología DTF, lo más avanzado en estampado textil.
                Colores Full HD, definición perfecta y resistencia total al uso
                y los lavados.
              </p>

              <p className="mb-3">
                El precio incluye una estampa frente o dorso. Por defecto se
                realiza en el frente. Si la preferís en el dorso, avisanos al
                confirmar la compra.
              </p>

              <p className="font-semibold">CALIDAD PREMIUM</p>

              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>100% algodón peinado 24/1</li>
                <li>
                  Confección propia con doble costura y tapacostura reforzada
                </li>
                <li>No encoge, no destiñe y no se deforma</li>
                <li>Impresión DTF Full HD de alta durabilidad</li>
                <li>Terminación profesional lista para uso intensivo</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm">
              <h2 className="mb-3 text-lg font-bold">Formas de entrega</h2>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-50 p-4 text-sm">
                  <div className="font-semibold">Correo</div>
                  <div className="mt-1 text-black/65">
                    Despachamos a todo el país
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 text-sm">
                  <div className="font-semibold">Mensajería</div>
                  <div className="mt-1 text-black/65">
                    Consultá disponibilidad por zona
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 text-sm">
                  <div className="font-semibold">Retiro</div>
                  <div className="mt-1 text-black/65">
                    Coordinación directa por WhatsApp
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm">
              <h2 className="mb-2 font-semibold">Contacto</h2>
              <p className="mb-3 text-sm">WhatsApp: +54 9 11 6793-6208</p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={producto.whatsApp}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-[#00a650] px-4 py-2 text-white"
                >
                  WhatsApp
                </a>
                <a
                  href={producto.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 px-4 py-2 text-white"
                >
                  Instagram
                </a>
                <a
                  href={producto.web}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-black px-4 py-2 text-white"
                >
                  Web
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-24px)] max-w-md -translate-x-1/2 sm:hidden">
        <div className="rounded-2xl border border-black/10 bg-white/95 p-3 shadow-2xl backdrop-blur">
          <div className="mb-2 flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold">¿Te gustó este diseño?</div>
              <div className="text-xs text-black/60">
                Escribinos y te respondemos rápido
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMensajeVisible((prev) => !prev)}
              className="rounded-lg border border-black/10 px-2 py-1 text-xs"
            >
              {mensajeVisible ? 'Ocultar' : 'Ver'}
            </button>
          </div>

          {mensajeVisible && (
            <div className="grid grid-cols-2 gap-2">
              <a
                href={producto.whatsApp}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-[#00a650] px-4 py-3 text-center text-sm font-semibold text-white"
              >
                WhatsApp
              </a>
              <a
                href={producto.pagoLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-blue-500 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Comprar
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
