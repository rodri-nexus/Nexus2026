// Datos de ejemplo para la demo. Planes, precios, profes y horarios salen de powergym.net.ar.
// Los socios, pagos, asistencias y evaluaciones son inventados (nombres de ejemplo), y se generan
// en relación a la fecha de hoy para que la demo siempre se vea al día.

import type { Datos, Ejercicio, Plan, Profe, Clase, Socio, Pago, Ingreso, Rutina, Evaluacion, Registro, Reserva, Asignacion, Medio, PlanNutricion, Producto, Pedido } from "./tipos";
import { hoy, sumarDias, periodoDe, sumarMeses, mesesEntre, diaSemana, aTexto } from "./fechas";

export const VERSION = 3;

function azar(semilla: number) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PROFES: Profe[] = [
  { id: "leila", nombre: "Leila Metzler", corto: "Leila", foto: "/app-gym/leila-metzler.jpg", especialidad: "Fundadora · Hipertrofia muscular adaptada", rol: "admin" },
  { id: "katy", nombre: "Claudia Soria", corto: "Katy", foto: "/app-gym/claudia-soria.jpg", especialidad: "Clases personalizadas · Fuerza y cardio", rol: "profe" },
  { id: "caro", nombre: "Carolina Giménez", corto: "Caro", foto: "/app-gym/carolina-gimenez.jpg", especialidad: "Resistencia grupal de alta intensidad", rol: "profe" },
  { id: "tamara", nombre: "Tamara Brassesco", corto: "Tamara", foto: "/app-gym/tamara-brassesco.jpg", especialidad: "Musculación personalizada", rol: "profe" },
  { id: "luisi", nombre: "Luisana Sosa", corto: "Luisi", foto: "/app-gym/luisana-sosa.jpg", especialidad: "Fuerza · Hipertrofia · G.A.P intenso", rol: "profe" },
  { id: "diana", nombre: "Diana Cuevas", corto: "Diana", foto: "/app-gym/diana-cuevas.jpg", especialidad: "Fitness grupal · GAP · Funcional · Musculación", rol: "profe" },
  { id: "luchy", nombre: "Luciana Reynoso", corto: "Luchy", foto: "/app-gym/luciana-reynoso.jpg", especialidad: "Entrenamiento grupal dinámico · Definición", rol: "profe" },
  { id: "tami", nombre: "Tamara Pirillo", corto: "Tami", foto: "/app-gym/tamara-pirillo.jpg", especialidad: "Personalizado · Musculación · Circuitos", rol: "profe" },
];

const PLANES: Plan[] = [
  { id: "p-tamara5", nombre: "Personalizada con Tamara B. · x5", grupo: "Asistencia personalizada", veces: 5, precio: 46000, profeId: "tamara", activo: true },
  { id: "p-leila5", nombre: "Personalizada con Leila · x5", grupo: "Asistencia personalizada", veces: 5, precio: 46000, profeId: "leila", activo: true },
  { id: "p-tami4", nombre: "Personalizada con Tami · x4", grupo: "Asistencia personalizada", veces: 4, precio: 42000, profeId: "tami", activo: true },
  { id: "p-katy4", nombre: "Personalizada con Katy · x4", grupo: "Asistencia personalizada", veces: 4, precio: 42000, profeId: "katy", activo: true },
  { id: "p-luchy3", nombre: "Personalizada con Luchy · x3", grupo: "Asistencia personalizada", veces: 3, precio: 40000, profeId: "luchy", activo: true },
  { id: "p-diana3", nombre: "Personalizada con Diana · x3", grupo: "Asistencia personalizada", veces: 3, precio: 40000, profeId: "diana", activo: true },
  { id: "p-luisi3", nombre: "G.A.P con Luisi · x3", grupo: "Asistencia personalizada", veces: 3, precio: 40000, profeId: "luisi", activo: true },
  { id: "p-pers2", nombre: "Personalizada mensual · x2", grupo: "Asistencia personalizada", veces: 2, precio: 36000, activo: true },
  { id: "p-grupal2", nombre: "Resistencia grupal · x2", grupo: "Resistencia grupal", veces: 2, precio: 28000, profeId: "caro", activo: true },
  { id: "p-grupal3", nombre: "Resistencia grupal · x3", grupo: "Resistencia grupal", veces: 3, precio: 30000, profeId: "caro", activo: true },
  { id: "p-grupal5", nombre: "Resistencia grupal · x4/5", grupo: "Resistencia grupal", veces: 5, precio: 34000, profeId: "caro", activo: true },
  { id: "p-libre3", nombre: "Pase libre · x3", grupo: "Pase libre", veces: 3, precio: 30000, activo: true },
  { id: "p-libre4", nombre: "Pase libre · x4", grupo: "Pase libre", veces: 4, precio: 32000, activo: true },
  { id: "p-libre5", nombre: "Pase libre · x5", grupo: "Pase libre", veces: 5, precio: 34000, activo: true },
  { id: "p-clase", nombre: "Pago por clase", grupo: "Otros", veces: null, precio: 10000, activo: true },
];

// Grilla semanal armada con los horarios de la landing (la ajusta Leila desde Clases)
function clases(): Clase[] {
  const c: Clase[] = [];
  let n = 0;
  const add = (nombre: string, dias: number[], hora: string, profeId: string, cupo: number, color: Clase["color"], duracion = 60) =>
    dias.forEach((dia) => c.push({ id: "c" + ++n, nombre, dia, hora, duracion, profeId, cupo, color }));
  const LV = [1, 2, 3, 4, 5];
  add("Musculación personal", LV, "08:00", "tamara", 8, "vio");
  add("Core y glúteos poderosos", [2, 4], "08:00", "luchy", 12, "rosa");
  add("Personalizado", LV, "09:00", "leila", 6, "vio");
  add("Personalizado", LV, "10:00", "katy", 6, "vio");
  add("Personalizado", LV, "11:00", "tami", 6, "vio");
  add("Personalizado", LV, "12:00", "tamara", 6, "vio");
  add("G.A.P", [1, 3, 5], "13:30", "luisi", 12, "lima");
  add("Actividad personal guiada", [2, 4], "13:30", "diana", 8, "cian");
  add("Funcional personalizado", LV, "15:00", "diana", 8, "cian");
  add("Musculación personal", LV, "16:00", "leila", 8, "vio");
  add("Pase libre", [2, 4], "16:30", "tami", 15, "cian", 90);
  add("Personalizado", LV, "17:00", "katy", 6, "vio");
  add("G.A.P", LV, "18:00", "luisi", 14, "lima");
  add("Circuito", [1, 3], "19:00", "caro", 14, "rosa");
  add("Power Dancing", [2], "19:00", "luchy", 16, "rosa");
  add("Spinning", [4], "19:00", "caro", 12, "rosa");
  add("Funcional personalizado", LV, "20:00", "diana", 10, "cian");
  add("Personalizado", [1, 3, 5], "20:30", "tamara", 6, "vio");
  add("Pase libre", [6], "10:00", "leila", 15, "cian", 180);
  return c;
}

const EJ: [string, Ejercicio["grupo"], string, string][] = [
  ["Sentadilla con barra", "Piernas", "Barra y rack", "Pies al ancho de hombros, espalda neutra, bajá hasta romper el paralelo."],
  ["Sentadilla goblet", "Piernas", "Mancuerna o pesa rusa", "Pesa pegada al pecho, codos adentro de las rodillas."],
  ["Prensa 45°", "Piernas", "Máquina", "No despegues la cola del respaldo al bajar."],
  ["Estocadas caminando", "Piernas", "Mancuernas", "Paso largo, rodilla de atrás casi toca el piso."],
  ["Sillón de cuádriceps", "Piernas", "Máquina", "Subí controlado y sostené un segundo arriba."],
  ["Camilla femoral", "Piernas", "Máquina", "Cadera pegada al banco, bajá lento."],
  ["Peso muerto rumano", "Glúteos", "Barra o mancuernas", "Rodillas apenas flexionadas, llevá la cadera atrás."],
  ["Hip thrust", "Glúteos", "Barra y banco", "Mentón al pecho, apretá glúteos arriba."],
  ["Patada de glúteo en polea", "Glúteos", "Polea baja", "Torso firme, no arquees la espalda."],
  ["Abducción en máquina", "Glúteos", "Máquina", "Inclinate un poco adelante para más glúteo medio."],
  ["Puente de glúteos con banda", "Glúteos", "Banda elástica", "Empujá las rodillas hacia afuera contra la banda."],
  ["Sentadilla búlgara", "Glúteos", "Mancuernas y banco", "Torso apenas inclinado, peso en el pie de adelante."],
  ["Jalón al pecho", "Espalda", "Polea alta", "Llevá la barra al pecho bajando los codos."],
  ["Remo con mancuerna", "Espalda", "Mancuerna y banco", "Codo pegado al cuerpo, tirá hacia la cadera."],
  ["Remo bajo en polea", "Espalda", "Polea baja", "Pecho alto, juntá omóplatos al final."],
  ["Dominadas asistidas", "Espalda", "Máquina o banda", "Bajá completo, subí hasta el mentón."],
  ["Hiperextensiones", "Espalda", "Banco romano", "Subí hasta alinear el cuerpo, sin hiperextender."],
  ["Press de banca", "Pecho", "Barra y banco", "Omóplatos juntos, la barra baja a la mitad del pecho."],
  ["Press inclinado con mancuernas", "Pecho", "Mancuernas y banco", "Banco a 30°, bajá hasta la línea del pecho."],
  ["Aperturas en peck deck", "Pecho", "Máquina", "Codos apenas flexionados, cerrá apretando."],
  ["Flexiones de brazos", "Pecho", "Peso corporal", "Cuerpo en línea, podés apoyar rodillas."],
  ["Press militar con mancuernas", "Hombros", "Mancuernas", "Sentada, sin arquear la espalda."],
  ["Elevaciones laterales", "Hombros", "Mancuernas", "Subí hasta la altura del hombro, codos suaves."],
  ["Face pull", "Hombros", "Polea con soga", "Tirá hacia la cara abriendo los codos."],
  ["Curl de bíceps con mancuernas", "Brazos", "Mancuernas", "Codos fijos al costado del cuerpo."],
  ["Curl martillo", "Brazos", "Mancuernas", "Palmas enfrentadas, sin balanceo."],
  ["Extensión de tríceps en polea", "Brazos", "Polea alta", "Codos quietos, extendé completo."],
  ["Fondos en banco", "Brazos", "Banco", "Bajá hasta 90° de codo."],
  ["Plancha frontal", "Core", "Colchoneta", "Abdomen y glúteos apretados, no dejes caer la cadera."],
  ["Plancha lateral", "Core", "Colchoneta", "Cadera alta, cuerpo en línea."],
  ["Crunch en fitball", "Core", "Fitball", "Subí exhalando, mirada al techo."],
  ["Dead bug", "Core", "Colchoneta", "Zona lumbar pegada al piso todo el tiempo."],
  ["Elevación de piernas", "Core", "Colchoneta o paralelas", "Bajá lento sin arquear la espalda."],
  ["Russian twist", "Core", "Disco o pelota", "Girá el torso, no solo los brazos."],
  ["Bicicleta fija", "Cardio", "Bicicleta", "Ritmo constante, resistencia media."],
  ["Cinta (caminata inclinada)", "Cardio", "Cinta", "Inclinación 8 a 12 %, sin agarrarte."],
  ["Soga", "Cardio", "Soga", "Saltos cortos sobre la punta de los pies."],
  ["Burpees", "Cardio", "Peso corporal", "Ritmo sostenido, pecho al piso si podés."],
  ["Escaladores", "Cardio", "Peso corporal", "Hombros arriba de las manos, rodillas rápidas."],
  ["Swing con pesa rusa", "Cardio", "Pesa rusa", "El impulso sale de la cadera, no de los brazos."],
];

const ejercicios = (): Ejercicio[] => EJ.map(([nombre, grupo, equipo, indicaciones], i) => ({ id: "e" + (i + 1), nombre, grupo, equipo, indicaciones, video: "" }));

const it = (e: number, series: number, reps: string, descanso = 60, carga = "", nota = "") => ({ ejercicioId: "e" + e, series, reps, descanso, carga, nota });

function rutinasGenerales(): Rutina[] {
  const base = { tipo: "general" as const, autor: "leila", creada: sumarDias(hoy(), -60) };
  return [
    {
      ...base, id: "r-inicial", nombre: "Full body inicial", objetivo: "Adaptación y técnica", nivel: "Inicial",
      dias: [
        { nombre: "Día A", items: [it(2, 3, "12", 60), it(13, 3, "12", 60), it(8, 3, "15", 60), it(22, 3, "12", 60), it(29, 3, "30 seg", 45)] },
        { nombre: "Día B", items: [it(3, 3, "12", 60), it(15, 3, "12", 60), it(11, 3, "15", 45), it(21, 3, "10", 60), it(32, 3, "10 por lado", 45)] },
      ],
    },
    {
      ...base, id: "r-gluteos", nombre: "Glúteos y piernas", objetivo: "Fuerza y tono de tren inferior", nivel: "Intermedio",
      dias: [
        { nombre: "Glúteos", items: [it(8, 4, "10", 90, "", "Pausa de 2 seg arriba"), it(7, 4, "10", 90), it(12, 3, "10 por pierna", 75), it(9, 3, "15", 45), it(10, 3, "20", 45)] },
        { nombre: "Piernas", items: [it(1, 4, "8", 120), it(3, 4, "12", 90), it(4, 3, "12 por pierna", 75), it(5, 3, "15", 60), it(6, 3, "12", 60)] },
      ],
    },
    {
      ...base, id: "r-hiper4", nombre: "Hipertrofia 4 días", objetivo: "Ganar masa muscular", nivel: "Avanzado",
      dias: [
        { nombre: "Pecho y tríceps", items: [it(18, 4, "8", 120), it(19, 4, "10", 90), it(20, 3, "12", 60), it(27, 3, "12", 60), it(28, 3, "al fallo", 60)] },
        { nombre: "Espalda y bíceps", items: [it(13, 4, "10", 90), it(14, 4, "10", 90), it(15, 3, "12", 75), it(25, 3, "12", 60), it(26, 3, "12", 60)] },
        { nombre: "Piernas", items: [it(1, 5, "6", 150), it(7, 4, "8", 120), it(3, 4, "12", 90), it(5, 3, "15", 60), it(6, 3, "15", 60)] },
        { nombre: "Hombros y core", items: [it(22, 4, "10", 90), it(23, 4, "15", 45), it(24, 3, "15", 45), it(29, 3, "45 seg", 45), it(31, 3, "20", 45)] },
      ],
    },
    {
      ...base, id: "r-quema", nombre: "Circuito quema grasa", objetivo: "Resistencia y definición", nivel: "Intermedio",
      dias: [
        { nombre: "Circuito 1", items: [it(40, 4, "40 seg", 20), it(2, 4, "15", 20), it(38, 4, "10", 20), it(14, 4, "12", 20), it(39, 4, "40 seg", 60, "", "Repetí el circuito 4 veces")] },
        { nombre: "Circuito 2", items: [it(37, 4, "1 min", 20), it(4, 4, "12", 20), it(21, 4, "10", 20), it(34, 4, "20", 20), it(36, 1, "15 min", 0)] },
      ],
    },
  ];
}

const NOMBRES_F = ["Sofía", "Valentina", "Camila", "Martina", "Lucía", "Julieta", "Agustina", "Florencia", "Micaela", "Rocío", "Carolina", "Milagros", "Belén", "Antonella", "Daniela", "Paula", "Romina", "Natalia", "Lorena", "Gisela", "Mariana", "Silvina", "Verónica", "Noelia", "Brenda", "Melina", "Yamila", "Victoria", "Guadalupe", "Celeste", "Ayelén", "Marisol", "Andrea", "Laura", "Graciela", "Patricia", "Soledad", "Evelyn", "Luciana", "Josefina"];
const NOMBRES_M = ["Juan", "Matías", "Lucas", "Nicolás", "Martín", "Facundo", "Tomás", "Gonzalo", "Franco", "Agustín", "Diego", "Pablo", "Ezequiel", "Leandro", "Mauricio", "Hernán", "Sergio", "Cristian", "Joaquín", "Ramiro"];
const APELLIDOS = ["Gómez", "Fernández", "Rodríguez", "González", "Martínez", "López", "Díaz", "Pérez", "Romero", "Sánchez", "Álvarez", "Torres", "Ruiz", "Ramírez", "Flores", "Acosta", "Benítez", "Medina", "Herrera", "Suárez", "Aguirre", "Giménez", "Gutiérrez", "Molina", "Silva", "Castro", "Rojas", "Ortiz", "Núñez", "Luna", "Juárez", "Cabrera", "Ríos", "Ferreyra", "Godoy", "Morales", "Domínguez", "Quiroga", "Vera", "Ledesma", "Schneider", "Weiss", "Kloster", "Müller", "Hoffmann"];
const OBJETIVOS = ["Bajar de peso", "Tonificar", "Ganar masa muscular", "Mejorar la postura", "Salud y bienestar", "Fuerza", "Volver a entrenar después de una lesión", "Resistencia"];
const SALUD = ["", "", "", "", "", "Dolor lumbar, evitar cargas altas en sentadilla", "Operada de rodilla derecha (2023)", "Hipertensión controlada", "Tendinitis en hombro izquierdo", "Asma leve, tener el inhalador a mano"];

// Planes de alimentación de ejemplo (solo demo)
const al = (alimento: string, cantidad: string, nota = "") => ({ alimento, cantidad, nota });
function nutricionDemo(): PlanNutricion[] {
  const base = { tipo: "general" as const, autor: "leila", creada: sumarDias(hoy(), -40) };
  return [
    {
      ...base, id: "n-descenso", nombre: "Descenso de peso", objetivo: "Bajar de peso cuidando la masa muscular",
      calorias: 1600, proteinas: 110, carbos: 160, grasas: 55,
      comidas: [
        { nombre: "Desayuno", hora: "07:30", items: [al("Yogur natural descremado", "200 g"), al("Avena", "40 g"), al("Fruta de estación", "1 unidad")], opcion: "Infusión con leche descremada y 2 tostadas integrales con queso untable light" },
        { nombre: "Media mañana", hora: "10:30", items: [al("Fruta", "1 unidad"), al("Almendras o nueces", "15 g")], opcion: "" },
        { nombre: "Almuerzo", hora: "13:00", items: [al("Pechuga de pollo", "150 g", "a la plancha o al horno"), al("Ensalada de hojas y tomate", "libre"), al("Arroz integral cocido", "120 g")], opcion: "Carne magra o pescado en lugar del pollo" },
        { nombre: "Merienda", hora: "17:00", items: [al("Tostadas integrales", "2 unidades"), al("Queso untable light", "30 g"), al("Infusión", "1 taza")], opcion: "" },
        { nombre: "Cena", hora: "21:00", items: [al("Pescado o carne magra", "150 g"), al("Verduras al horno", "250 g"), al("Aceite de oliva", "1 cucharada")], opcion: "Tortilla de 2 huevos con verduras" },
      ],
      indicaciones: "Tomá 2 litros de agua por día. Evitá gaseosas y jugos. Si entrenás a la tarde, comé la merienda 1 hora antes.",
    },
    {
      ...base, id: "n-masa", nombre: "Ganancia muscular", objetivo: "Aumentar masa muscular",
      calorias: 2400, proteinas: 150, carbos: 280, grasas: 75,
      comidas: [
        { nombre: "Desayuno", hora: "07:30", items: [al("Huevos", "2 unidades"), al("Pan integral", "2 rebanadas"), al("Banana", "1 unidad"), al("Leche", "250 ml")], opcion: "" },
        { nombre: "Media mañana", hora: "10:30", items: [al("Yogur con granola", "200 g + 30 g")], opcion: "" },
        { nombre: "Almuerzo", hora: "13:00", items: [al("Carne vacuna magra", "180 g"), al("Papa o batata", "250 g"), al("Ensalada", "libre")], opcion: "Pollo o pescado en lugar de carne" },
        { nombre: "Antes de entrenar", hora: "17:00", items: [al("Tostadas con mermelada", "2 unidades"), al("Fruta", "1 unidad")], opcion: "" },
        { nombre: "Cena", hora: "21:00", items: [al("Pollo", "180 g"), al("Fideos o arroz cocido", "200 g"), al("Verduras", "200 g")], opcion: "" },
      ],
      indicaciones: "Repartí las proteínas en todas las comidas. Dormí al menos 7 horas.",
    },
  ];
}

// Productos de ejemplo para la tienda (solo demo: nombres y precios ilustrativos)
const PRODUCTOS_DEMO: Producto[] = [
  { id: "pr-lavanda", nombre: "Sahumerios de lavanda", categoria: "Sahumerios", descripcion: "Caja x 8 varitas. Aroma suave y relajante.", precio: 2500, foto: "", stock: 20, activo: true },
  { id: "pr-palosanto", nombre: "Sahumerios de palo santo", categoria: "Sahumerios", descripcion: "Caja x 8 varitas.", precio: 2500, foto: "", stock: 15, activo: true },
  { id: "pr-vainilla", nombre: "Sahumerios de vainilla", categoria: "Sahumerios", descripcion: "Caja x 8 varitas.", precio: 2500, foto: "", stock: 4, activo: true },
  { id: "pr-textil", nombre: "Aromatizante textil", categoria: "Aromatizantes", descripcion: "250 ml. Para ropa, sábanas y cortinas.", precio: 6000, foto: "", stock: 10, activo: true },
  { id: "pr-difusor", nombre: "Difusor de varillas", categoria: "Aromatizantes", descripcion: "120 ml con varillas de ratán.", precio: 9500, foto: "", stock: 6, activo: true },
  { id: "pr-ambiente", nombre: "Aromatizante de ambiente", categoria: "Aromatizantes", descripcion: "Spray 360 ml.", precio: 5000, foto: "", stock: null, activo: true },
];

export function semilla(): Datos {
  const r = azar(20260101);
  const elegir = <T,>(a: T[]) => a[Math.floor(r() * a.length)];
  const H = hoy();
  const P = periodoDe(H);
  const diaMes = Number(H.slice(8, 10));

  const pesoPlan: [string, number][] = [
    ["p-tamara5", 9], ["p-leila5", 10], ["p-tami4", 9], ["p-katy4", 9], ["p-luchy3", 8], ["p-diana3", 8], ["p-luisi3", 10], ["p-pers2", 8],
    ["p-grupal2", 7], ["p-grupal3", 9], ["p-grupal5", 6], ["p-libre3", 7], ["p-libre4", 6], ["p-libre5", 5], ["p-clase", 2],
  ];
  const totalPeso = pesoPlan.reduce((s, x) => s + x[1], 0);
  const planAzar = () => {
    let x = r() * totalPeso;
    for (const [id, w] of pesoPlan) if ((x -= w) < 0) return id;
    return "p-libre3";
  };

  const socios: Socio[] = [];
  const pagos: Pago[] = [];
  const ingresos: Ingreso[] = [];
  const usados = new Set<string>();
  const medios: Medio[] = ["Efectivo", "Transferencia", "Transferencia", "Mercado Pago"];
  const TOTAL = 146;
  let np = 0;
  let ni = 0;

  for (let i = 0; i < TOTAL; i++) {
    const mujer = r() < 0.78;
    let nombre = "", apellido = "";
    do {
      nombre = elegir(mujer ? NOMBRES_F : NOMBRES_M);
      apellido = elegir(APELLIDOS);
    } while (usados.has(nombre + apellido));
    usados.add(nombre + apellido);
    const id = "s" + (i + 1);
    const edad = 17 + Math.floor(r() * 46);
    const nac = aTexto(new Date(new Date().getFullYear() - edad, Math.floor(r() * 12), 1 + Math.floor(r() * 28)));
    const mesesAlta = Math.floor(r() * r() * 30); // la mayoría, socios de hace pocos meses
    const alta = sumarDias(H, -(mesesAlta * 30 + Math.floor(r() * 28)));
    const planId = planAzar();
    const plan = PLANES.find((p) => p.id === planId)!;
    const dni = String(Math.floor(20e6 + r() * 26e6) + (edad < 25 ? 18e6 : 0)).slice(0, 8);
    const baja = i >= TOTAL - 10 ? sumarDias(H, -(20 + Math.floor(r() * 90))) : undefined;
    socios.push({
      id, nombre, apellido, dni,
      tel: "343" + String(4000000 + Math.floor(r() * 999999)).slice(0, 7),
      email: r() < 0.6 ? `${nombre}.${apellido}`.toLowerCase().normalize("NFD").replace(/[^a-z.]/g, "") + "@gmail.com" : "",
      nacimiento: nac, alta, planId, profeId: plan.profeId,
      objetivo: elegir(OBJETIVOS), notas: "", salud: elegir(SALUD), baja: baja && baja > alta ? baja : undefined,
    });
    const s = socios[socios.length - 1];

    // Pagos: desde el mes de alta hasta el mes actual (o la baja). Algunos deben el mes actual o más.
    const desde = periodoDe(alta);
    const hasta = s.baja ? periodoDe(s.baja) : P;
    const debe = s.baja ? 0 : r() < 0.2 ? (r() < 0.25 ? 2 : 1) : 0; // meses impagos al final
    const n = mesesEntre(desde, hasta);
    for (let k = 0; k <= n - debe; k++) {
      const per = sumarMeses(desde, k);
      if (per === P && diaMes < 3) continue;
      const tardio = r() < 0.15;
      const dia = per === P ? 1 + Math.floor(r() * Math.min(diaMes, 10)) : tardio ? 11 + Math.floor(r() * 10) : 1 + Math.floor(r() * 10);
      const fecha = per + "-" + String(dia).padStart(2, "0");
      if (fecha < alta && k > 0) continue;
      const recargo = dia >= 16 ? 20 : dia >= 11 ? 10 : 0;
      pagos.push({ id: "pg" + ++np, socioId: id, fecha: fecha < alta ? alta : fecha, periodo: per, concepto: plan.nombre, monto: Math.round((plan.precio * (1 + recargo / 100)) / 100) * 100, recargo, medio: elegir(medios), por: elegir(["leila", "leila", "leila", "katy", "tamara"]) });
    }

    // Asistencias de los últimos 60 días, según cuántas veces por semana entrena. Algunos dejaron de venir.
    if (!s.baja) {
      const veces = plan.veces ?? 1;
      const dejo = r() < 0.12 ? 15 + Math.floor(r() * 25) : 0;
      const hora = elegir(["08", "09", "10", "11", "13", "15", "16", "17", "18", "19", "20"]);
      for (let d = 60; d >= 0; d--) {
        const f = sumarDias(H, -d);
        if (f < alta || d < dejo) continue;
        const ds = diaSemana(f);
        if (ds === 7) continue;
        const prob = ds === 6 ? 0.08 : (veces / 5) * 0.85;
        if (d === 0 && Number(hora) > new Date().getHours()) continue;
        if (r() < prob) ingresos.push({ id: "i" + ++ni, socioId: id, fecha: f, hora: hora + ":" + String(Math.floor(r() * 50) + 5).padStart(2, "0") });
      }
    }
  }

  // Rutinas: generales + personalizadas (copias ajustadas) para los socios con planificación
  const rutinas = rutinasGenerales();
  const asignaciones: Asignacion[] = [];
  const activos = socios.filter((s) => !s.baja);
  activos.forEach((s, i) => {
    const plan = PLANES.find((p) => p.id === s.planId)!;
    const base = s.objetivo === "Ganar masa muscular" ? "r-hiper4" : s.objetivo === "Bajar de peso" || s.objetivo === "Resistencia" ? "r-quema" : s.objetivo === "Tonificar" ? "r-gluteos" : "r-inicial";
    if (plan.grupo === "Asistencia personalizada" && i % 3 === 0) {
      const g = rutinas.find((x) => x.id === base)!;
      const rid = "rp-" + s.id;
      rutinas.push({ ...g, id: rid, tipo: "personalizada", socioId: s.id, baseId: g.id, nombre: `${g.nombre} · ${s.nombre}`, autor: "leila", creada: sumarDias(H, -20 - (i % 30)), vence: sumarDias(H, 40 - (i % 30)), dias: g.dias.map((d) => ({ ...d, items: d.items.map((x) => ({ ...x })) })) });
      asignaciones.push({ socioId: s.id, rutinaId: rid, desde: sumarDias(H, -20) });
    } else if (plan.grupo !== "Resistencia grupal") {
      asignaciones.push({ socioId: s.id, rutinaId: base, desde: sumarDias(H, -30) });
    }
  });

  // Socia de ejemplo para la app del socio: con rutina personalizada, evaluaciones y registros
  const demo = activos.find((s) => asignaciones.some((a) => a.socioId === s.id && a.rutinaId.startsWith("rp-")) && s.objetivo !== "Ganar masa muscular")!;
  demo.nombre = "Sofía";
  demo.apellido = "Ramírez";
  demo.dni = "38456123";
  demo.objetivo = "Tonificar";
  demo.salud = "";
  // Que esté al día este mes
  if (!pagos.some((p) => p.socioId === demo.id && p.periodo === P)) {
    const plan = PLANES.find((p) => p.id === demo.planId)!;
    pagos.push({ id: "pg" + ++np, socioId: demo.id, fecha: P + "-0" + Math.min(5, Math.max(1, diaMes)), periodo: P, concepto: plan.nombre, monto: plan.precio, recargo: 0, medio: "Transferencia", por: "leila" });
  }

  // Evaluaciones mensuales para los que tienen rutina personalizada
  const evaluaciones: Evaluacion[] = [];
  let ne = 0;
  asignaciones.filter((a) => a.rutinaId.startsWith("rp-")).forEach((a) => {
    const s = socios.find((x) => x.id === a.socioId)!;
    const mujer = NOMBRES_F.includes(s.nombre);
    let peso = mujer ? 58 + r() * 22 : 72 + r() * 25;
    let cint = mujer ? 70 + r() * 16 : 82 + r() * 16;
    let grasa = mujer ? 26 + r() * 10 : 18 + r() * 9;
    const baja = s.objetivo !== "Ganar masa muscular";
    for (let k = 4; k >= 0; k--) {
      evaluaciones.push({
        id: "ev" + ++ne, socioId: s.id, fecha: sumarDias(H, -k * 30 - 3), peso: Math.round(peso * 10) / 10, grasa: Math.round(grasa * 10) / 10,
        cintura: Math.round(cint), cadera: Math.round(cint + (mujer ? 22 : 12)), brazo: Math.round((mujer ? 27 : 33) + r() * 3), muslo: Math.round((mujer ? 54 : 56) + r() * 4), nota: "",
      });
      peso += baja ? -(0.3 + r() * 0.9) : 0.3 + r() * 0.6;
      cint += baja ? -(0.4 + r() * 1.2) : r() * 0.4;
      grasa -= 0.3 + r() * 0.6;
    }
  });

  // Registros de entrenamiento de la socia de ejemplo (últimas 4 semanas)
  const registros: Registro[] = [];
  const rd = rutinas.find((x) => x.socioId === demo.id)!;
  rd.nombre = rd.nombre.replace(/ · .*$/, " · Sofía");
  // Pesos de ejemplo según el ejercicio (0: peso corporal, cardio o core)
  const KG: Record<string, number> = { Piernas: 20, Glúteos: 30, Espalda: 17.5, Pecho: 10, Hombros: 5, Brazos: 6 };
  const kgBase = (id: string) => {
    const e = EJ[Number(id.slice(1)) - 1];
    if (!e || /corporal|banda|colchoneta/i.test(e[2]) || e[2] === "Banco") return 0;
    return KG[e[1]] ?? 0;
  };
  let nr = 0;
  for (let semana = 4; semana >= 1; semana--) {
    rd.dias.forEach((dia, di) => {
      const f = sumarDias(H, -semana * 7 + di * 2);
      registros.push({
        id: "rg" + ++nr, socioId: demo.id, rutinaId: rd.id, dia: di, fecha: f,
        series: dia.items.flatMap((x) => Array.from({ length: x.series }, () => ({ ejercicioId: x.ejercicioId, kg: kgBase(x.ejercicioId) ? Math.round((kgBase(x.ejercicioId) + (4 - semana) * 1.25) * 2) / 2 : 0, reps: parseInt(x.reps) || 12 }))),
      });
      ingresos.push({ id: "i" + ++ni, socioId: demo.id, fecha: f, hora: "18:10" });
    });
  }

  // Reservas de esta semana y la que viene, para que las clases tengan gente anotada
  const cl = clases();
  const reservas: Reserva[] = [];
  let nre = 0;
  for (let d = 0; d < 7; d++) {
    const f = sumarDias(H, d);
    const ds = diaSemana(f);
    cl.filter((c) => c.dia === ds).forEach((c) => {
      const cant = Math.floor(c.cupo * (0.35 + r() * 0.65));
      const elegidos = new Set<string>();
      while (elegidos.size < cant) elegidos.add(elegir(activos).id);
      elegidos.forEach((sid) => reservas.push({ id: "rv" + ++nre, claseId: c.id, socioId: sid, fecha: f }));
    });
  }

  // Alimentación: planes generales asignados a algunos socios y uno personalizado para Sofía
  const nutricion = nutricionDemo();
  activos.forEach((s) => {
    if (r() < 0.4) s.nutricionId = s.objetivo === "Ganar masa muscular" ? "n-masa" : "n-descenso";
  });
  const nd: PlanNutricion = { ...structuredClone(nutricion[0]), id: "n-sofia", tipo: "personalizado", socioId: demo.id, baseId: "n-descenso", nombre: "Descenso de peso · Sofía", creada: sumarDias(H, -25), vence: sumarDias(H, 35) };
  nd.comidas[0].items[1] = { alimento: "Avena", cantidad: "30 g", nota: "sin azúcar" };
  nutricion.push(nd);
  demo.nutricionId = nd.id;
  const evDemo = evaluaciones.filter((e) => e.socioId === demo.id).sort((a, b) => (a.fecha < b.fecha ? -1 : 1));
  if (evDemo.length) demo.meta = { medida: "peso", desde: evDemo[0].peso, objetivo: Math.round(evDemo[0].peso - 5), fecha: sumarDias(H, 60) };

  // Tienda: algunos pedidos y ventas de este mes
  const pedidos: Pedido[] = [];
  const venta = (i: number, socioId: string, items: [string, number][], dias: number, estado: Pedido["estado"], medio?: Medio) => {
    const its = items.map(([pid, cantidad]) => {
      const p = PRODUCTOS_DEMO.find((x) => x.id === pid)!;
      return { productoId: pid, nombre: p.nombre, precio: p.precio, cantidad };
    });
    pedidos.push({ id: "pd" + i, socioId, fecha: sumarDias(H, -dias), hora: "18:" + String(10 + i * 7).slice(-2), items: its, total: its.reduce((t, x) => t + x.precio * x.cantidad, 0), estado, medio, nota: "", por: estado === "entregado" ? "leila" : undefined });
  };
  venta(1, activos[3].id, [["pr-lavanda", 2], ["pr-textil", 1]], 0, "nuevo");
  venta(2, activos[8].id, [["pr-difusor", 1]], 1, "listo");
  venta(3, demo.id, [["pr-palosanto", 1]], 6, "entregado", "Efectivo");
  venta(4, activos[12].id, [["pr-ambiente", 2]], 3, "entregado", "Transferencia");
  venta(5, "", [["pr-vainilla", 3]], 2, "entregado", "Efectivo");
  venta(6, activos[20].id, [["pr-textil", 1], ["pr-lavanda", 1]], 9, "entregado", "Mercado Pago");

  return {
    version: VERSION,
    ajustes: {
      gimnasio: "Power Gym", ciudad: "Diamante, Entre Ríos", whatsapp: "", alias: "",
      diaLimite: 10, recargo1: { desde: 11, hasta: 15, pct: 10 }, recargo2: { desde: 16, pct: 20 }, diasRiesgo: 14,
    },
    nutricion, productos: PRODUCTOS_DEMO, pedidos,
    profes: PROFES, planes: PLANES, socios, pagos, ingresos, clases: cl, reservas,
    ejercicios: ejercicios(), rutinas, asignaciones, registros, evaluaciones,
    avisos: [
      { id: "a1", fecha: sumarDias(H, -3), titulo: "Horario de fiestas", texto: "El 24 y el 31 abrimos de 8 a 13 h. El 25 y el 1 de enero el gimnasio permanece cerrado. ¡Felices fiestas! 💜💚", fijado: true },
      { id: "a2", fecha: sumarDias(H, -12), titulo: "Ya arrancó Core y glúteos poderosos", texto: "Martes y jueves a las 8:00 con Luchy. Reservá tu lugar desde la app.", fijado: false },
      { id: "a3", fecha: sumarDias(H, -25), titulo: "Ingreso con niños", texto: "Por seguridad y por el seguro del gimnasio, no está permitido el ingreso de niños y niñas al espacio de entrenamiento. Gracias por acompañarnos.", fijado: false },
    ],
  };
}


// Datos con los que arranca la versión real: lo que es del gimnasio (planes, profes, clases,
// ejercicios y rutinas generales), sin socios ni movimientos inventados.
export function base(): Datos {
  return {
    version: VERSION,
    ajustes: {
      gimnasio: "Power Gym", ciudad: "Diamante, Entre Ríos", whatsapp: "", alias: "",
      diaLimite: 10, recargo1: { desde: 11, hasta: 15, pct: 10 }, recargo2: { desde: 16, pct: 20 }, diasRiesgo: 14,
    },
    profes: PROFES, planes: PLANES, socios: [], pagos: [], ingresos: [], clases: clases(), reservas: [],
    ejercicios: ejercicios(), rutinas: rutinasGenerales(), asignaciones: [], registros: [], evaluaciones: [], avisos: [],
    nutricion: [], productos: [], pedidos: [],
  };
}
