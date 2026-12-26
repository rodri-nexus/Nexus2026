"use client";
import { usarServidor } from "@/lib/gym/store";
import Aplicacion from "../_c/Aplicacion";

// Versión real: los datos viven en la base del gimnasio
export default function PaginaReal({ params }: { params: { gym: string } }) {
  usarServidor(params.gym);
  return <Aplicacion />;
}
