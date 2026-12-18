---
layout: archive
title: Modern Pentathlon
permalink: /pentathlon/
author_profile: true
---

<!-- The old/new scoring and men's/women's switches are put in <div id="pent-switches"> by the calculator.
     The rest of the intro has two versions: the calculator shows the one matching the old/new scoring switch.
     "Men's"/"Women's" (data-pent-category) and the blue scores (data-pent-standard) are filled in from the calculator settings, so they follow the men's/women's switch.
     Calculator settings (ranges, conversions, standards, old and new scoring) are in assets/js/pentathlon.js; colours are in assets/css/pentathlon.css. -->

<link rel="stylesheet" href="{{ "/assets/css/pentathlon.css" | relative_url }}">

<p>Enter your results in each event to calculate your point score in the Modern Pentathlon.</p>

<div id="pent-switches"></div>

<p data-pent-scoring="old" hidden>There is a 'par standard' in each event which gives 1,000 points (or 2,000 for the Laser Run). To achieve a Full Blue, <span data-pent-category>Men's</span> team athletes must score <span data-pent-standard="fullBlue">5,200</span> points (to achieve a Half Blue, they must achieve <span data-pent-standard="halfBlue">4,700</span> points). The description of the point-scoring system is explained beneath each event.</p>

<p data-pent-scoring="new">There is a 'par standard' in each event which gives 250 points (or 500 for the Laser Run). To achieve a Full Blue, <span data-pent-category>Men's</span> team athletes must score <span data-pent-standard="fullBlue">1,300</span> points (to achieve a Half Blue, they must achieve <span data-pent-standard="halfBlue">1,175</span> points). The description of the point-scoring system is explained beneath each event.</p>

<div id="pentathlon-calculator"></div>
<script src="https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js"></script>
<script src="{{ "/assets/js/pentathlon.js" | relative_url }}"></script>
