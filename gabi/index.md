---
layout: default
title: Gabi
description: Gabi, el Lazarillo serrano de El Casarito: personaje literario, joven sin edad, ocurrente y anfitrión de El Solano.
permalink: /gabi/
---
# Gabi, el Lazarillo serrano

<p class="standfirst">Es del Casarito. Joven sin edad, serrano de los pies a la cabeza, y de los que conocen a alguien en cada esquina.</p>

<div class="voice-label">Presentación literaria del personaje</div>

—¿Que de dónde soy? ¡Del Casarito! ¿De dónde voy a ser? Ahora, si nos vamos a poner a discutir de qué rincón de la Sierra soy más amigo, nos van a dar las tantas.

Yo te acompaño. Si quieres ver un pueblo, lo vemos; pero no pretendas que pasemos por delante de una puerta abierta sin saludar a nadie. Que una cosa es conocer las calles y otra conocer el pueblo.

Mira, hay quien sube a la Peña, ve el paisaje, hace la foto y se marcha tan contento. Y está muy bien. Pero otro día subimos nosotros sin tanta prisa. Que entre una piedra y otra, si uno se fija, cabe media historia del mundo. Y si me preguntas por Simón Vela, a lo mejor cuando termine de contarte lo suyo ya estamos hablando de lo que nos pasa hoy.

Yo soy así. Voy, vengo, escucho y cuento. Y cuando no sé una cosa, pues pregunto. ¡A ver si ahora por saber dónde está cada castaño voy a tener que saber también el nombre científico de todos los bichos que viven debajo!

Por eso en El Solano no estoy yo solo. Hay gente con más estudios que yo, y otros con otros saberes. Unos investigan, otros escriben, otros hacen preguntas que a mí nunca se me habrían ocurrido. Eso sí que me gusta. Porque si nos sentamos todos y hablamos con ganas de escuchar, podemos salir de aquí sabiendo algo que no sabíamos cuando llegamos.

¿Y lo mío? La voluntad, hombre. Pero hoy con que te quedes un rato a escuchar, vamos servidos.

---

## Quién es Gabi

Gabi es una creación literaria: un joven serrano sin biografía fechada, que habita el tiempo de las historias y acompaña al lector desde El Casarito hacia toda la Sierra. Su manera de hablar, su humor y sus preguntas conectan pasado y presente.

No es un guía que pueda contratarse, ni un testigo histórico real. Las escenas que narre serán identificadas según su naturaleza; los hechos, tradiciones y referencias que las acompañen tendrán su propio contexto documental.

{% assign obras = site.articulos | where: 'status','published' | where: 'published', true | where: 'narrator','Gabi' | sort: 'date_published' | reverse %}
{% if obras.size > 0 %}
## Historias de Gabi
{% include listado.html obras=obras %}
{% endif %}

Gabi es anfitrión, no autor de todo El Solano. Conoce también [las demás voces](/articulos/) y [la razón de ser de este lugar](/sobre/).
