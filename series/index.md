---
layout: default
title: Series
description: Historias por entregas y lecturas con continuidad, sin perder la autonomía de cada obra de El Solano.
permalink: /series/
---
# Series

<p class="standfirst">No todas las historias caben en una sola tarde. Algunas necesitan volver al mismo paisaje, cambiar de mirada o seguir a un personaje durante varias entregas.</p>

{% assign series = site.pages | where: 'layout','serie' | where: 'status','published' %}
{% assign publicados = site.articulos | where: 'status','published' | where: 'published',true %}
{% assign hay_series = false %}
{% for serie in series %}
{% assign capitulos = publicados | where: 'series',serie.series_id %}
{% if capitulos.size > 0 %}
{% assign hay_series = true %}
<h2><a href="{{ serie.url | relative_url }}">{{ serie.title | escape }}</a></h2>
<p>{{ serie.description | escape }}</p>
{% endif %}
{% endfor %}
{% unless hay_series %}
Las primeras series aparecerán cuando exista una entrega disponible. No anunciamos capítulos que aún no se pueden leer.
{% endunless %}

## Leer en continuidad

Una serie tiene una dirección, un orden y una relación entre sus entregas. Puede ser una narración, una investigación sostenida o un proyecto divulgativo que necesita recorrer varias preguntas. Cuando se publique, su índice permitirá empezar por el principio o retomar la lectura desde el episodio que corresponda.

Las colecciones serán otra forma de encuentro: piezas independientes reunidas por afinidad, por una pregunta compartida o por una selección editorial. Se incorporarán conforme haya un corpus que justifique cada conjunto.

Puedes explorar la publicación desde [Artículos](/articulos/) o acercarte a [Gabi](/gabi/), una de las voces recurrentes de El Solano.
