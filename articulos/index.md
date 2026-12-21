---
layout: default
title: Artículos
description: Relatos, ciencia, ensayos, investigaciones y conversaciones de El Solano. Una obra, una voz y una lectura propia.
permalink: /articulos/
---
# Artículos

<p class="standfirst">Cada historia encuentra su manera de ser contada. El Solano reúne obras con perspectivas diversas, no una colección de fichas ni una lista de noticias.</p>

{% assign obras = site.articulos | where: 'status','published' | where: 'published', true | sort: 'date_published' | reverse %}
{% if obras.size > 0 %}
{% include listado.html obras=obras %}
{% else %}
La primera selección de obras se está preparando. Solo aparecerán aquí piezas terminadas, revisadas y disponibles para leer.
{% endif %}

## Distintas formas de mirar

Un relato puede abrir una puerta a la memoria; un ensayo, cuestionar lo que damos por supuesto. Una investigación o un artículo científico exige fuentes, método y límites claros. Una entrevista debe preservar la voz de quien habla; nunca simularemos una conversación como si hubiera ocurrido.

La historia y la naturaleza, el patrimonio, el paisaje, la gastronomía y la vida social serán asuntos que se cruzan, no fronteras que separan. Una obra puede participar de varias conversaciones sin dejar de tener un lugar propio.

Si prefieres seguir una lectura prolongada, conoce [las series](/series/). Si buscas la voz singular de nuestro acompañante literario, [Gabi te espera](/gabi/). Los [criterios editoriales](/sobre/) explican cómo distinguimos literatura, opinión y evidencia.
