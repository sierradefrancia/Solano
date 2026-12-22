---
layout: default
title: Gabi
description: En El Solano, Gabi nos invita a sentarnos, conversar y recorrer la Sierra de Francia.
permalink: /gabi/
illustration:
  src: /assets/images/gabi/gabi-en-el-casarito.webp
  alt: "Gabi bajo un roble de El Casarito con la Peña de Francia al fondo."
  width: 1536
  height: 1024
  credit: "El Solano"
  license: "Uso editorial"
  method: "Ilustración de ficción en estilo acuarela, generada con IA"
---
# Gabi, el "lazarillo" serrano

<figure>
  <img src="{{ page.illustration.src | relative_url }}" alt="{{ page.illustration.alt | escape }}" width="1536" height="1024" decoding="async">
</figure>

—¡Hombre! ¿Y tú por aquí? Anda, arrímate, que te voy a contar una cosa…

¿Vienes de lejos? Pues siéntate primero, que no vas a conocer la Sierra en una tarde por mucha prisa que traigas.

Yo soy del Casarito. Si mañana te apetece, nos damos una vuelta por La Alberca. Pero no me preguntes a qué hora volvemos, que igual llegamos a la plaza en cinco minutos y tardamos una hora en cruzarla. ¡Con la gente que hay que saludar!

Y luego nos subimos a la Peña. ¿Tú sabes lo que le pasó a Simón Vela? Ven, que te lo cuento por el camino.

A mí me gusta mucho este sitio, El Solano. Tú llegas con una cosa en la cabeza, te sientas junto a alguien y, cuando te levantas, llevas dos. O ninguna, porque resulta que lo que tú creías saber no era como lo creías.

El otro día me preguntaron por qué crecen unos líquenes encima de las piedras y otros en los árboles. Estuve a punto de contestar. ¡Menos mal que me acordé de que aquí viene gente con más estudios que yo!

Déjalos que te lo cuenten ellos, que también tienen mucho que decir. [Por aquí tienes otras lecturas](/articulos/).

¿Nos vamos? Bueno, si no tienes más remedio, vete tú delante. Que yo todavía no he acabado de contar una cosa…

{% assign obras = site.articulos | where: 'status','published' | where: 'published', true | where: 'narrator','Gabi' | sort: 'date_published' | reverse %}
{% assign series_gabi = site.pages | where: 'layout','serie' | where: 'status','published' | where: 'narrator','Gabi' %}
{% for serie in series_gabi %}
{% assign entregas = obras | where: 'series',serie.series_id %}
{% if entregas.size > 0 %}
## [{{ serie.title }}]({{ serie.url | relative_url }})
{{ serie.description }}
{% endif %}
{% endfor %}

{% assign independientes = '' | split: ',' %}{% for obra in obras %}{% unless obra.series %}{% assign independientes = independientes | push: obra %}{% endunless %}{% endfor %}
{% if independientes.size > 0 %}
## Historias de Gabi
{% include listado.html obras=independientes %}
{% endif %}
{% for serie in series_gabi %}
{% assign entregas = obras | where: 'series',serie.series_id | sort:'series_order' %}
{% if entregas.size > 0 %}
## En esta serie: {{ serie.title }}
{% include listado.html obras=entregas %}
{% endif %}
{% endfor %}

<p class="work-meta">Voz literaria de El Solano. <a href="/sobre/">Criterios editoriales</a>.</p>
