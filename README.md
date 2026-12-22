# El Solano — base funcional
Jekyll, GitHub Pages. Dominio: solano.lasierradefrancia.es. Encargo NX-SOLANO-003 y SEO-SOLANO-001. `launch_ready: false` mantiene noindex,follow en HTML, robots sin anuncio de sitemap, sitemap vacío y llms sin inventario. No cambiar hasta autorización de Nexus y verificación SEO. CNAME se preserva.

## Publicación y metadatos
Las obras tienen una única sede `/articulos/{slug}/`. Solo colocar obras aprobadas en `_articulos`; borradores de trabajo en `editorial/` (excluido), con `published: false`. Jekyll dispone además de valor por defecto published:false para la colección. Para obra aprobada se exige published:true, status:published. Comprobar salida real antes de desplegar; no usar --unpublished. No migrar ni reproducir patrimonio del Atlas sin autorización.

```yaml
layout: articulo
title: <título>
description: <resumen>
slug: <slug>
editorial_id: <ID persistente>
status: draft
published: false
genre: <clave de _data/taxonomias.yml>
themes: []
atlas_entities: []
atlas_sources: [] # lista de objetos url, title y function
series: null
series_order: null
collections: []
author: <autoría acreditada>
author_type: null # Person u Organization solo si corresponde
narrator: null # Gabi si realmente narra
epistemic_mode: <clave de taxonomías>
date_published: null
last_modified_at: null
illustration: null # src, alt, credit, license, method, source, width, height
```
Las piezas de género ficticio necesitan nota de ficción y fuentes de contexto; no inventar autorías. Series: página con layout serie, permalink /series/{slug}/, series_id, status published solo con al menos una obra publicada, descripción y sinopsis. Colecciones: layout coleccion, works (IDs en orden), permalink /colecciones/{slug}/, contenido real y selección explicada. No generar índices vacíos ni duplicar textos. Fichas y rutas canónicas independientes de clasificación. No publicar material familiar. No fotografías; ilustración artística con trazabilidad.

## Gabi: criterio de representación
Aportación de dirección humana (21-12-2026): «Gabi debe contarse solo. No hay que explicarlo, hay que vivirlo. Seguirlo y escucharlo, y que cada uno lo vea como lo siente». Mostrar su identidad mediante voz, acciones, encuentros, silencios y relatos; no anticipar su personalidad con descripciones, psicología explícita ni una biografía pública. Mantener el origen en El Casarito y la atemporalidad sin explicarlos al lector. Gabi reconoce las otras voces del Solano en su propia conversación. Basta una identificación literaria discreta y el enlace a criterios editoriales; las obras que lo requieran mantienen sus fuentes y notas epistémicas. Su canon autónomo se coordina con Nexus; no trasladar documentación privada a la web.

## Profundidad narrativa de El Solano
Dirección humana (21-12-2026): «No quiero artículos escuetos. Los artículos deben sumerger al lector en la historia. Si no no merece la pena contarlos». Las piezas recuperadas son materia prima, no destino automático de publicación. Convertirlas en obras de lectura inmersiva mediante estructura narrativa, contexto histórico y humano, fuentes y una perspectiva propia; rango orientativo 2.000–3.500 palabras ajustado a la materia, nunca relleno. Distinguir reconstrucción documentada, interpretación y ficción. No inventar diálogos, escenas ni vivencias o intenciones de personas reales; los testimonios se atribuyen a su fuente. Mantener el Atlas como referencia documental y no confundir ampliación editorial con comprobación primaria.

## Recuperación de artículos del Atlas
Las reediciones piloto conservan texto, fuentes y procedencia, con date_published de su primera edición en El Solano y source_revision de la edición original. No se inventa una autoría individual. Las copias íntegras conservan noindex:true en cada obra hasta resolver con SEO la estrategia de URL/autoridad original; el sitemap y llms excluyen esas obras incluso cuando launch_ready cambie. No retirar ni alterar el Atlas sin decisión coordinada.

## Verificación
`bundle install`; `bundle exec jekyll build`; comprobar sitemap y llms, estado de borradores y HTML de cada página. En fase de montaje: cinco páginas de presentación y primeras obras recuperadas en revisión, sin indexación; `robots.txt` permite rastreo del noindex. Identidad gráfica y primera selección de obras pendientes de revisión. No usar fechas de compilación como modificaciones sustanciales.

## Descubrimiento transversal (SEO04)
Los seis temas tienen índices estáticos con listados generados desde metadatos de obras publicadas. Gabi conserva su espacio propio; sus series se ordenan por series_order y sus historias independientes se separan. Las URLs de las obras no cambian. Las relaciones editoriales explícitas están en _data/relaciones.yml (slugs; enlazar solo obras publicadas). El buscador local /buscar/ carga un JSON generado por Jekyll con título, descripción, género, tema, entidades y texto de las obras publicadas; filtra sin distinguir tildes, sin servicios externos y con catálogo HTML alternativo. Excluir la pantalla de búsqueda de indexación y sitemap. Revisar tamaño y tiempos de carga del índice cuando el corpus crezca. No activar launch_ready hasta validación coordinada; ninguna fecha de obra se altera por estos cambios.

## Activación SEO controlada · 22/12/2026
Pablo autoriza el lanzamiento SEO. Se activa launch_ready y se libera de noindex el corpus original de Gabi (9 obras) y su serie. Se conservan las seis reediciones SOL-REC con noindex:true hasta resolver individualmente la relación con el Atlas. La búsqueda queda noindex. No se modifican las fechas ni los textos de las obras. Sitemap y llms listan únicamente el contenido aprobado para indexación; robots anuncia sitemap.
