import type { Metadata } from "next";
import PaginaLegal from "@/app/components/PaginaLegal";

export const metadata: Metadata = {
  title: "Política de privacidad · Nevux",
  description: "Qué datos usa Nevux para rediseñar tu Tiendanube y cómo los cuida.",
  alternates: { canonical: "https://nevux.ar/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <PaginaLegal titulo="Política de privacidad" bajada="Última actualización: 18 de diciembre de 2026.">
      <section>
        <h2>Quiénes somos</h2>
        <p>
          Nevux (nevux.ar) rediseña tiendas de Tiendanube: portada, fichas de producto, carrito y pie de página. Esta política
          explica qué datos usamos para dar ese servicio, incluida la aplicación Nevux de la Tienda de aplicaciones de
          Tiendanube.
        </p>
      </section>
      <section>
        <h2>Qué datos usamos</h2>
        <ul>
          <li>
            <strong className="text-white">Al instalar la aplicación:</strong> Tiendanube nos comparte el ID, el nombre y la
            dirección de tu tienda, para saber quién la instaló y poder contactarte.
          </li>
          <li>
            <strong className="text-white">Al contactarnos:</strong> los datos que nos mandes por WhatsApp o correo (nombre,
            teléfono, email, link de la tienda).
          </li>
          <li>
            <strong className="text-white">Para armar el diseño:</strong> la información pública de tu tienda (productos,
            fotos, precios y categorías), tal como la ve cualquier visitante.
          </li>
        </ul>
      </section>
      <section>
        <h2>Lo que no hacemos</h2>
        <ul>
          <li>No accedemos a los datos de tus clientes, a tus pedidos ni a los pagos.</li>
          <li>El diseño no interviene en el checkout de Tiendanube.</li>
          <li>No vendemos ni compartimos tus datos con terceros.</li>
        </ul>
      </section>
      <section>
        <h2>En la tienda</h2>
        <p>
          El diseño se carga con un script desde nevux.ar. Puede guardar en el navegador del visitante preferencias simples
          (por ejemplo, si ya cerró un aviso), que quedan en su dispositivo y no se envían a Nevux.
        </p>
      </section>
      <section>
        <h2>Cuánto tiempo los guardamos</h2>
        <p>
          Mientras dure el servicio. Si das de baja la aplicación o el servicio, podés pedirnos que borremos tus datos y lo
          hacemos.
        </p>
      </section>
      <section>
        <h2>Tus derechos</h2>
        <p>
          Podés pedir acceder, corregir o borrar tus datos escribiendo a{" "}
          <a href="mailto:soportenevux@gmail.com">soportenevux@gmail.com</a> o por{" "}
          <a href="https://wa.me/5493434163999">WhatsApp</a>. En Argentina, la Agencia de Acceso a la Información Pública es
          el organismo de control de la Ley 25.326 de Protección de Datos Personales.
        </p>
      </section>
    </PaginaLegal>
  );
}
