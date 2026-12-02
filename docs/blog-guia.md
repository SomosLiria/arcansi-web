# Guía editorial del blog de Arcansi

Instrucciones para quien escriba un artículo (persona o agente automático). Se publican **3 artículos al mes**.

## Para quién escribimos

Dirigentes de pyme y empresa familiar (10-80 personas) que han crecido sin estructura: todo pasa por ellos, facturan y no saben qué ganan, tienen socios o familia en la empresa, o preparan un relevo. Leen en el móvil, tienen poco tiempo y desconfían de los consultores "de PowerPoint".

## Tono

- Cercano y directo, de tú. Como un dirigente que habla a otro dirigente.
- Sin jerga: si aparece un término técnico, se explica en la misma frase ("un cuadro de mando: una hoja al mes que te dice cuánto ganas de verdad").
- Sin exageraciones, sin promesas de resultados, **sin cifras inventadas**. Si se cita un dato, debe tener fuente pública y enlazarse.
- Nunca mencionar a terceras empresas del grupo ni a colaboradores por su nombre. Todo es Arcansi.
- No usar casos de clientes salvo que Arcansi los facilite con permiso.

## Estructura de cada artículo

1. Archivo en `src/content/blog/<slug>.md`. Slug corto, con la palabra clave, sin fechas.
2. Frontmatter obligatorio (ver `src/content.config.ts`):
   - `title`: 50-65 caracteres, palabra clave al principio.
   - `description`: 140-170 caracteres, responde a la búsqueda.
   - `date`: fecha de publicación (AAAA-MM-DD).
   - `category`: Dirección · Finanzas · Empresa familiar · Personas · Ciberseguridad · Digital.
   - `image` e `imageAlt`: imagen en `public/img/` (WebP, 1536×1024 y versión `-900`), alt descriptivo.
   - `keywords`: 3-5 búsquedas reales.
   - `related`: 1-2 rutas de `/consultoria/...` o `/servicios/...` que resuelven el problema.
3. Cuerpo de 900-1.400 palabras:
   - Entrada de 2-3 párrafos que nombre el problema con palabras del lector.
   - 4-6 secciones `##` (forman el índice), alguna `###`.
   - Al menos una lista práctica y una cita destacada (`>`).
   - Pasos que el lector pueda aplicar sin contratar a nadie.
   - Cierre que conecte con la ayuda de Arcansi sin vender (el bloque de llamada a la acción ya lo añade la plantilla).
4. Enlaces internos: 1-2 a otros artículos del blog si existen, y a la página de consultoría o servicio relacionada.

## Imágenes

Cada artículo necesita una foto propia, coherente con la estética de la web: escenas reales de pyme española (taller, almacén, obrador, restaurante, oficina pequeña), luz natural, sin rótulos ni logos de marcas reales, sin personas reconocibles reales. Si no hay foto nueva, reutilizar una de `public/img/` distinta a la de los dos últimos artículos.

## Calendario de temas (prioridad SEO)

Marca con [x] cuando se publique.

- [x] Mi empresa depende de mí: 7 señales y cómo empezar a soltar
- [x] Facturo mucho pero no gano dinero
- [x] Protocolo familiar en una pyme
- [x] Relevo generacional en una pyme pequeña: por dónde empezar
- [ ] Pacto de socios: qué debe incluir y cuándo firmarlo
- [ ] Conflicto entre hermanos socios: cómo ordenarlo sin romper la familia
- [ ] Cómo calcular el margen real de cada producto o servicio
- [ ] Previsión de tesorería a 13 semanas para pymes (con plantilla)
- [ ] Cómo hacer un organigrama y fichas de puesto en una pyme
- [ ] Reuniones de dirección de 30 minutos que sí deciden
- [ ] Cómo subir precios sin perder a tus mejores clientes
- [ ] Seguro de vida entre socios: qué es y por qué protege la empresa
- [ ] Mediación entre socios: cuándo es mejor que ir a juicio
- [ ] Externalizar personal o contratar: cómo decidir
- [ ] Ciberseguridad para una pyme de 15 personas: lo mínimo imprescindible
- [ ] Qué hacer en las primeras 24 horas si te cifran los ordenadores
- [ ] IA en la pyme: 5 usos útiles por puesto de trabajo
- [ ] Cuándo tiene sentido un software a medida (y cuándo no)
- [ ] KPIs para dirigentes de pyme: los 6 que de verdad importan
- [ ] Profesionalizar una empresa familiar: qué significa en la práctica
- [ ] Consultoría para pymes en Barcelona y el Vallès (página local)

## Revisión antes de publicar

Ningún artículo se publica sin que una persona de Arcansi lo lea. El agente automático deja el artículo en una rama y abre una pull request; se publica al aprobarla.
