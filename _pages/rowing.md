---
layout: archive
title: Rowing
permalink: /rowing/
author_profile: true
---

I am a racing correspondent for [Junior Rowing News (JRN)](https://jrn.news/rowing-expert/robert-a-mcdonald/). See some of my recent work below.

<!-- "Latest events" = newest 3 in _data/jrn_articles.json (refreshed daily by .github/workflows/jrn-articles.yml).
     "Previous events" = the links listed in _data/jrn_previous.yml. -->
<link rel="stylesheet" href="{{ "/assets/css/rowing.css" | relative_url }}">

### Latest events:
<div class="jrn-row">
{% for article in site.data.jrn_articles limit:3 %}{% include jrn-card.html article=article %}{% endfor %}
</div>

### Previous events:
<div class="jrn-row">
{% for url in site.data.jrn_previous limit:3 %}{% assign article = site.data.jrn_articles | where: "url", url | first %}{% if article %}{% include jrn-card.html article=article %}{% endif %}{% endfor %}
</div>
