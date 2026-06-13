import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos y Condiciones | Galería Arte",
  description: "Términos y condiciones de uso de Galería Arte. Conoce nuestras políticas de venta, envíos, devoluciones y más.",
};

export default function TerminosPage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          Términos y <span className="text-amber-600">Condiciones</span>
        </h1>
        <p className="text-stone-500 dark:text-stone-400 text-center mb-12">
          Última actualización: Junio 2026
        </p>

        <div className="prose prose-stone dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-bold mb-3">1. Aceptación de Términos</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Al acceder y utilizar el sitio web de Galería Arte, usted acepta estos términos y condiciones. Si no está de acuerdo con alguno de estos términos, por favor no utilice nuestro sitio.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">2. Productos</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Todas las pinturas mostradas en nuestro sitio son obras originales. Cada pieza es única y puede presentar variaciones sutiles respecto a las imágenes mostradas, ya que cada obra es elaborada artesanalmente.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">3. Precios y Pagos</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Los precios están expresados en Pesos Mexicanos (MXN) e incluyen impuestos. Nos reservamos el derecho de modificar precios sin previo aviso. Aceptamos tarjetas de crédito, débito, PayPal y transferencia bancaria.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">4. Envíos</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Realizamos envíos a toda la República Mexicana. El tiempo de entrega estimado es de 3 a 5 días hábiles. Las pinturas se empaquetan con materiales de alta protección para garantizar su llegada en perfectas condiciones.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">5. Devoluciones</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Aceptamos devoluciones dentro de los primeros 30 días posteriores a la recepción del producto. La pintura debe estar en sus condiciones originales y sin daños. El costo de envío de devolución corre por cuenta del cliente.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">6. Pedidos Personalizados</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Los pedidos personalizados requieren un depósito del 50% al momento de la solicitud. El tiempo de ejecución varía según la complejidad de la obra. Los pedidos personalizados no son reembolsables una vez iniciada la creación.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">7. Propiedad Intelectual</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Todo el contenido del sitio, incluyendo imágenes, textos y diseños, es propiedad de Galería Arte o de sus artistas. Está prohibida su reproducción sin autorización escrita.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">8. Contacto</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Para preguntas sobre estos términos, contáctanos en info@galeriaarte.com o al +52 55 1234 5678.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
