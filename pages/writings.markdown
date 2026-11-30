---
layout: page
title: Writings
permalink: /writings/
description: "Jaronchai Dilokkalayakul's master's thesis, project write-ups and technical notes on data platforms, machine learning and vector search."
---

<!-- <p class="page-intro">
  Research outputs, project notes, technical walkthroughs, and reflective updates.
</p> -->

{% assign research_outputs = site.data.research_outputs %}

{% if research_outputs.size > 0 %}
<section class="writings-section" aria-labelledby="writing-outputs">
  <!-- <p class="section-kicker">Research outputs</p> -->
  <h2 id="writing-outputs">Publications and thesis</h2>

  <ol class="output-list">
  {% for output in research_outputs %}
    <li class="output-item">
      <p class="output-type">{{ output.type }}</p>
      <div class="output-copy">
        <p class="output-status">{{ output.status }}</p>
        {% if output.url %}
        <a class="output-title" href="{{ output.url }}">{{ output.title }}</a>
        {% else %}
        <h3 class="output-title">{{ output.title }}</h3>
        {% endif %}
        <p class="output-meta">{{ output.institution }}</p>
        {% if output.note %}
        <p>{{ output.note }}</p>
        {% endif %}
      </div>
    </li>
  {% endfor %}
  </ol>
</section>
{% endif %}

<section class="writings-section" aria-labelledby="writing-notes">
  <!-- <p class="section-kicker">Notes archive</p> -->
  <h2 id="writing-notes">Notes and project writing</h2>

  {%- assign all_tags = "" -%}
  {%- for post in site.posts -%}
    {%- for tag in post.tags -%}
      {%- assign all_tags = all_tags | append: tag | append: " " -%}
    {%- endfor -%}
  {%- endfor -%}
  {%- assign all_tags = all_tags | split: " " | uniq | sort %}

  <div class="writings-filter" data-writings-filter hidden>
    <div class="writings-filter__tags" role="group" aria-label="Filter by tag">
      <button type="button" class="tag-chip" data-tag="" aria-pressed="true">All</button>
      {%- for tag in all_tags %}
        {%- assign tag_count = 0 -%}
        {%- for post in site.posts -%}
          {%- if post.tags contains tag -%}{%- assign tag_count = tag_count | plus: 1 -%}{%- endif -%}
        {%- endfor -%}
        {%- if tag_count > 1 %}
      <button type="button" class="tag-chip" data-tag="{{ tag }}" aria-pressed="false">{{ tag }}</button>
        {%- endif -%}
      {%- endfor %}
    </div>
    <label class="writings-filter__search">
      <span class="visually-hidden">Search writing</span>
      <input type="search" placeholder="Search writing" autocomplete="off">
    </label>
    <p class="writings-filter__status" data-filter-status aria-live="polite" hidden></p>
  </div>

  {% assign current_year = "" %}

  <div class="weblog-record">
  {% for post in site.posts %}
    {% unless post.path contains "template" %}
      {% assign post_year = post.date | date: "%Y" %}
      {% if post_year != current_year %}
        {% assign current_year = post_year %}
        <h3 class="weblog-year" data-post-year="{{ post_year }}">{{ post_year }}</h3>
      {% endif %}

      {%- assign summary = post.description | default: post.excerpt | strip_html | strip_newlines | truncatewords: 26 %}
      <article class="weblog-entry" data-post-entry data-year="{{ post_year }}" data-tags="{{ post.tags | join: ' ' }}">
        <time class="weblog-date" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %-d" }}</time>
        <div>
          <h4 class="weblog-title">
            <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
          </h4>
          {%- if summary != "" %}
          <p class="weblog-summary">{{ summary }}</p>
          {%- endif %}
        </div>
      </article>
    {% endunless %}
  {% endfor %}
  </div>
  <p class="writings-filter__empty" data-filter-empty hidden>No posts match. <a href="{{ '/writings/' | relative_url }}">Clear filters</a></p>
</section>
