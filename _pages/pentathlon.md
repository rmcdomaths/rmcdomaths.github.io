---
layout: archive
title: Modern Pentathlon
permalink: /pentathlon/
author_profile: true
---

<!-- Two versions of the intro: the calculator shows the one matching the old/new scoring switch.
     Calculator settings (ranges, conversions, standards, old and new scoring) are in assets/js/pentathlon.js; colours are in assets/css/pentathlon.css. -->

<p data-pent-scoring="old">Enter your results in each event to calculate your point score in the Modern Pentathlon. There is a 'par standard' in each event which gives 1,000 points (or 2,000 for the Laser Run). To achieve a Full Blue, you must score 5,200 points (to achieve a Half Blue, you must achieve 4,700 points). The description of the point-scoring system is explained beneath each event.</p>

<p data-pent-scoring="new" hidden>Enter your results in each event to calculate your point score in the Modern Pentathlon. There is a 'par standard' in each event which gives 250 points (or 500 for the Laser Run). To achieve a Full Blue, you must score 1,300 points (to achieve a Half Blue, you must achieve 1,175 points). The description of the point-scoring system is explained beneath each event.</p>

<link rel="stylesheet" href="{{ "/assets/css/pentathlon.css" | relative_url }}">
<div id="pentathlon-calculator"></div>
<script src="https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js"></script>
<script src="{{ "/assets/js/pentathlon.js" | relative_url }}"></script>
