// src/lib/pase.ts
//
// Textos y tamaños que dependen del invitado. Los usan TANTO el render del
// servidor (Pase.astro, Confirmar.astro) como sus scripts del navegador: si
// la escala o la frase estuvieran escritas en dos lados, el texto saltaría
// de tamaño o de redacción al llegar los datos de la base.

/**
 * Tamaño del nombre en la tarjeta del pase según su largo. El nombre NO se
 * fuerza a una sola línea: un "Familia Rodríguez Fernández" baja de renglón
 * en vez de achicarse hasta ser ilegible. La card mide 300px con 24px de aire
 * a cada lado, así que entran unos 15-18 caracteres por línea en Great Vibes.
 */
export function tamanoNombre(nombre: string): string {
  const largo = nombre.length;
  if (largo <= 14) return "2.2rem";
  if (largo <= 22) return "1.95rem";
  if (largo <= 32) return "1.7rem";
  if (largo <= 45) return "1.5rem";
  return "1.35rem";
}

/** "pase" o "pases", en minúscula como en la tarjeta ("3 pases en su honor"). */
export function palabraPases(pases: number): string {
  return pases === 1 ? "pase" : "pases";
}

/**
 * Frase del modal de confirmación, en HTML: el número va en negrita, del
 * mismo tamaño que el resto (más grande cortaba el renglón).
 */
export function fraseDePases(pases: number): string {
  const n = '<strong class="font-semibold text-[#A8864C]">' + pases + "</strong>";
  return pases === 1
    ? "Tienes " + n + " pase reservado."
    : "Tienes " + n + " " + palabraPases(pases) + " reservados.";
}
