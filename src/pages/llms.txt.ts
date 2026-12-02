// Resumen en texto plano para asistentes de IA (https://llmstxt.org). Se genera con los datos de la web.
import { getCollection } from "astro:content";
import { SITE, SERVICIOS, AREAS, FAQ_HOME } from "../data/site";

export async function GET() {
  const posts = (await getCollection("blog", ({ data }) => !data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const u = (p: string) => `${SITE.url}${p}`;
  const txt = `# Arcansi

> Grupo de consultoría para dirigentes de pymes y empresas familiares en España (ARCANSI GESTIÓN, S.L., Sant Quirze del Vallès, Barcelona). Ordena la empresa para que no dependa todo del dueño y, como grupo, ejecuta lo que haga falta con un solo interlocutor: pactos de socios, protocolo familiar y mediación, seguros y previsión social, externalización de personal, ciberseguridad, IA, software y presencia digital.

Lema: "Hemos estado exactamente donde estás tú ahora." Equipo con experiencia real dirigiendo empresas (ingeniería, finanzas, ventas y dirección).

Cliente ideal: dueño o socio de una pyme o empresa familiar de 10 a 80 personas (industria, talleres, distribución, hostelería, comercio, servicios) que ha crecido más rápido que su organización: todo pasa por él, factura más pero no sabe qué gana, tiene socios o familia en la empresa o prepara un relevo generacional.

Cómo trabaja: conversación sin compromiso, visita y diagnóstico por escrito, propuesta con alcance, plazos y precio cerrados, ejecución junto al equipo y formación para que la empresa siga sola. Ámbito: toda España. Contacto: ${SITE.email} · ${u("/contacto/")}

## Consultoría (núcleo)
${SERVICIOS.map((s) => `- [${s.nombre}](${u(`/consultoria/${s.slug}/`)}): ${s.resumen}`).join("\n")}

## Servicios del grupo
${AREAS.map((a) => `- [${a.nombre}](${u(`/servicios/${a.slug}/`)}): ${a.resumen}`).join("\n")}

## Preguntas frecuentes
${FAQ_HOME.map((f) => `- ${f.q} ${f.a}`).join("\n")}

## Blog
${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}): ${p.data.description}`).join("\n")}

## Más
- [Situaciones típicas del dirigente de pyme](${u("/situaciones/")})
- [Metodología](${u("/metodologia/")})
- [Sobre Arcansi](${u("/sobre-arcansi/")})
`;
  return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
