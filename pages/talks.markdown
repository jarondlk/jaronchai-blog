---
layout: page
title: Talks
permalink: /talks/
description: "Conference talks and posters by Jaronchai Dilokkalayakul on LLMs, biodiversity monitoring, marine data integration and plankton classification."
---

{% assign talks_sorted = site.data.talks | sort: "date" | reverse %}
{% assign current_year = "" %}

<!-- <p class="page-intro">
  A record of past talks research presentations.
</p> -->

<div class="conference-record">
{% for talk in talks_sorted %}
  {% assign talk_year = talk.date | slice: 0, 4 %}
  {% if talk_year != current_year %}
    {% assign current_year = talk_year %}
    <h2 class="record-year">{{ talk_year }}</h2>
  {% endif %}
  {% include talk.html talk=talk full=true date_format="%b %-d" %}
{% endfor %}
</div>
