import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad | Galería Arte",
  description: "Política de privacidad de Galería Arte. Conoce cómo recopilamos, usamos y protegemos tu información personal.",
};

export default function PrivacidadPage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          Aviso de <span className="text-amber-600">Privacidad</span>
        </h1>
        <p className="text-stone-500 dark:text-stone-400 text-center mb-12">
          Cómo protegemos tu información personal.
        </p>

        <div className="prose prose-stone dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-bold mb-3">1. Datos que Recopilamos</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Recopilamos información que usted nos proporciona directamente al realizarnos un pedido o contactarnos: nombre, correo electrónico, teléfono, dirección de envío y datos de pago.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">2. Uso de la Información</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Utilizamos su información para: procesar y enviar sus pedidos, comunicarnos con usted sobre su pedido, enviar información promocional (solo si usted lo autoriza), y mejorar nuestros servicios.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">3. Protección de Datos</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Implementamos medidas de seguridad técnicas y organizativas para proteger su información personal contra acceso no autorizado, alteración, divulgación o destrucción.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">4. Cookies</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Utilizamos cookies y tecnologías similares para mejorar su experiencia de navegación, recordar sus preferencias y analizar el tráfico del sitio. Puede configurar su navegador para rechazar cookies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">5. Compartir Información</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              No vendemos ni compartimos su información personal con terceros, excepto cuando sea necesario para procesar su pedido (por ejemplo, con empresas de mensajería) o cuando lo requiera la ley.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">6. Sus Derechos</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Usted tiene derecho a acceder, rectificar, cancelar o solicitar la eliminación de sus datos personales. Para ejercer estos derechos, contáctenos en info@galeriaarte.com.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">7. Cambios en este Aviso</h2>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              Nos reservamos el derecho de actualizar este aviso de privacidad. Los cambios serán publicados en esta página con la fecha de última actualización.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
