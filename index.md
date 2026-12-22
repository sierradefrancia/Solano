---
layout: default
title: El Solano
description: Una publicación de la Sierra de Francia para contar, escuchar, aprender y pensar. Literatura, divulgación, memoria e investigación.
permalink: /
---
<section class="hero">
<div class="hero-inner">
<p class="kicker">Memoria · Conocimiento · Pensamiento</p>
<h1>Un lugar para contar.<br>Un lugar para escuchar.</h1>
<p class="hero-lead">Hay lugares donde las historias no terminan cuando se marcha quien las cuenta. Vuelven a empezar cada vez que alguien se sienta a escucharlas.</p>
<p>De ese espíritu nace <strong>El Solano</strong>: una publicación de la Sierra de Francia, abierta a la literatura, la ciencia, la memoria y las preguntas de nuestro tiempo.</p>
<a class="button" href="{{ '/sobre/' | relative_url }}">Conoce El Solano</a>
</div>
</section>
{% assign obras = site.articulos | where: 'status','published' | where: 'published', true | sort: 'date_published' | reverse %}
{% assign destacado = obras | where:'slug','la-mujer-que-guardo-los-rostros' | first %}
{% if destacado %}<section class="section"><p class="kicker">Lectura destacada</p><h2><a href="{{ destacado.url | relative_url }}">{{ destacado.title | escape }}</a></h2><p class="standfirst">{{ destacado.description | escape }}</p></section>{% endif %}
{% if obras.size > 0 %}
<section class="section"><h2>Últimas publicaciones</h2>{% assign recientes = obras | slice: 0, 5 %}{% include listado.html obras=recientes %}<a href="{{ '/articulos/' | relative_url }}">Ver todos los artículos</a></section>
{% endif %}
<section class="section encounter">
<div><a href="{{ '/gabi/' | relative_url }}"><img class="gabi-cover" src="{{ '/assets/images/gabi/gabi-en-el-casarito.webp' | relative_url }}" alt="Gabi bajo un roble de El Casarito" width="1536" height="1024" loading="lazy" decoding="async"></a><h2>Gabi, el Lazarillo serrano</h2><a class="button outline" href="{{ '/gabi/' | relative_url }}">Vente con Gabi</a></div>
<blockquote>«¡Hombre! ¿Y tú por aquí? Anda, arrímate, que te voy a contar una cosa…»<cite>Gabi · voz literaria</cite></blockquote>
</section>
<section class="section"><h2>Muchas maneras de contar</h2><div class="editorial-grid"><div><a href="{{ '/articulos/' | relative_url }}"><h3>Artículos</h3></a><p>Relatos, ensayo, investigación, divulgación y conversaciones. Cada obra con la libertad de su género y el rigor que merece.</p></div><div><a href="{{ '/series/' | relative_url }}"><h3>Series</h3></a><p>Historias que piden tiempo, capítulos que dialogan y proyectos de lectura que crecen entrega a entrega.</p></div></div></section>
<section class="section"><h2>Explora por temas</h2>{% include temas.html %}<p><a href="{{ '/temas/' | relative_url }}">Todos los temas</a></p></section>
<section class="section last"><h2>Una Sierra, tres maneras de conocerla</h2><p><a href="https://lasierradefrancia.es/">El Atlas</a> preserva y organiza el conocimiento del territorio. <a href="https://turismo.lasierradefrancia.es/">Turismo</a> ayuda a vivirlo. El Solano abre espacio para la interpretación, la creación y la lectura.</p></section>
