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
{% if obras.size > 0 %}
<section class="section"><h2>Últimas publicaciones</h2>{% assign recientes = obras | slice: 0, 5 %}{% include listado.html obras=recientes %}<a href="{{ '/articulos/' | relative_url }}">Ver todos los artículos</a></section>
{% endif %}
<section class="section encounter">
<div><p class="kicker">Una voz de la Sierra</p><h2>Gabi, el Lazarillo serrano</h2><p>Del Casarito, joven sin edad y salao como pocos. Tiene el don de convertir una vuelta por cualquier pueblo en una conversación sobre la vida. Le gusta lo conocido, y aún más aquello que todos pasan por alto.</p><p>Gabi es un personaje literario. No hace falta que lo sepa todo para ser un buen compañero: por aquí también se sientan otras voces, con sus saberes y sus propias preguntas.</p><a class="button outline" href="{{ '/gabi/' | relative_url }}">Siéntate con Gabi</a></div>
<blockquote>«Anda, siéntate un rato. Que por mucho que corras, la Sierra va a seguir ahí.»<cite>Gabi · voz literaria</cite></blockquote>
</section>
<section class="section"><h2>Muchas maneras de contar</h2><div class="editorial-grid"><div><a href="{{ '/articulos/' | relative_url }}"><h3>Artículos</h3></a><p>Relatos, ensayo, investigación, divulgación y conversaciones. Cada obra con la libertad de su género y el rigor que merece.</p></div><div><a href="{{ '/series/' | relative_url }}"><h3>Series</h3></a><p>Historias que piden tiempo, capítulos que dialogan y proyectos de lectura que crecen entrega a entrega.</p></div></div></section>
<section class="section last"><h2>Una Sierra, tres maneras de conocerla</h2><p><a href="https://lasierradefrancia.es/">El Atlas</a> preserva y organiza el conocimiento del territorio. <a href="https://turismo.lasierradefrancia.es/">Turismo</a> ayuda a vivirlo. El Solano abre espacio para la interpretación, la creación y la lectura.</p></section>
