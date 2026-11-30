---
title: Jaronchai Dilokkalayakul
layout: default
profile: true
---

{% assign talks_sorted = site.data.talks | sort: "date" | reverse %}
{% assign research_outputs = site.data.research_outputs %}
{% include upcoming_conferences.html %}

<section class="home-issue" aria-labelledby="home-title">
  <div class="home-issue__copy">
    <p class="home-kicker">PhD student in information sciences</p>
    <h1 id="home-title">
      Jaronchai
      <span>Dilokkalayakul</span>
    </h1>
    <!-- <p class="home-deck">
      Data engineer and bioinformatics researcher, focusing on heterogeneous data integration.
    </p> -->

    <p class="home-context">
      Data engineer and bioinformatics researcher, focusing on heterogeneous data integration. Based in Sendai, from Bangkok, previously a data engineer at IBM.
    </p>
    <nav class="about-links" aria-label="Profile links">
      <a href="{{ '/resume/' | relative_url }}">Resume</a>
      <a href="https://www.linkedin.com/in/jaronchai/" rel="me">LinkedIn</a>
      <a href="https://github.com/{{ site.github_username }}" rel="me">GitHub</a>
    </nav>
  </div>

  <aside class="home-brief" aria-label="Affiliations">
    <!-- <p class="home-brief__label">Current Affiliations</p> -->
    <dl>
      <div>
        <dt>Institute</dt>
        <dd>
          <a href="https://www.is.tohoku.ac.jp/en/">Tohoku University, Graduate School of Information Sciences (GSIS)</a>
        </dd>
      </div>
      <div>
        <dt>Laboratory</dt>
        <dd>
          <a href="https://www.bio.is.tohoku.ac.jp/en/">Information Biology Laboratory</a>
        </dd>
      </div>
      <div>
        <dt>Affiliated with</dt>
        <dd>
          WPI-AIMEC,
          MEXT,
          <a href="https://www.jst.go.jp/aspire/en/about_en.html">ASPIRE</a>,
          <a href="https://gp-ees.tohoku.ac.jp/en/">GP-EES</a>
        </dd>
      </div>
    </dl>
  </aside>
</section>

<section class="home-section home-section--focus" aria-labelledby="current-focus">
  <div class="focus-lead">
    <h2 id="current-focus">Making biological monitoring data interoperable.</h2>
    <p>
      I work across bioinformatics, data infrastructure, and scientific workflow design,
      connecting scattered biological data so evidence is easier to reason with.
      <span class="focus-topics">AI and LLM <span aria-hidden="true">•</span> Data Infrastructure <span aria-hidden="true">•</span> Science Communication</span>
    </p>
  </div>
</section>

{% if research_outputs.size > 0 %}
<section class="home-section home-outputs" aria-labelledby="research-outputs">
  <div class="section-heading">
    <!-- <p class="section-kicker">Research</p> -->
    <h2 id="research-outputs">Publications</h2>
  </div>

  <ol class="output-list">
  {% for output in research_outputs %}
    <li class="output-item">
      <p class="output-type">{{ output.type }}</p>
      <div class="output-copy">
        <!-- <p class="output-status">{{ output.status }}</p> -->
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

{% if upcoming_conferences.size > 0 %}
<section class="home-section home-upcoming" aria-labelledby="upcoming-conferences">
  <div class="section-heading">
    <h2 id="upcoming-conferences">Where I will be next</h2>
  </div>

  <ol class="upcoming-list">
  {% for conference in upcoming_conferences %}
    <li class="upcoming-item">
      <time class="upcoming-date" datetime="{{ conference.date_start }}">{{ conference.date_label }}</time>
      <div class="upcoming-copy">
        {% if conference.website %}
        <a class="upcoming-title" href="{{ conference.website }}">
          {{ conference.title }}
        </a>
        {% else %}
        <span class="upcoming-title">{{ conference.title }}</span>
        {% endif %}
        <p class="upcoming-meta">{{ conference.location }}</p>
        {% if conference.note %}
        <p>{{ conference.note }}</p>
        {% endif %}
      </div>
    </li>
  {% endfor %}
  </ol>
</section>
{% endif %}

<section class="home-section" aria-labelledby="recent-talks">
  <div class="section-heading section-heading--with-link">
    <div>
      <!-- <p class="section-kicker">Conference record</p> -->
      <h2 id="recent-talks">Recent talks</h2>
    </div>
    <a class="section-link" href="{{ '/talks/' | relative_url }}">All talks</a>
  </div>

  <ol class="talk-list talk-list--compact">
  {%- for talk in talks_sorted limit: 5 %}
    {% include talk.html talk=talk tag="li" heading="h3" date_format="%b %-d, %Y" %}
  {%- endfor %}
  </ol>
</section>

<section class="home-section home-archive" aria-labelledby="selected-work">
  <div class="section-heading section-heading--with-link">
    <div>
      <!-- <p class="section-kicker">Selected works</p> -->
      <h2 id="selected-work">Selected notes</h2>
    </div>
    <a class="section-link" href="{{ '/writings/' | relative_url }}">All writing</a>
  </div>

  {% assign selected_urls = "" %}
  <ol class="editorial-list selected-works-list">
  {% for post in site.posts %}
    {% if post.project or post.featured == true %}
      {% assign post_key = post.url | append: "|" %}
      {% unless selected_urls contains post_key %}
      <li class="editorial-item">
        <time class="editorial-date" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %Y" }}</time>
        <div class="editorial-copy">
          <a class="editorial-title" href="{{ post.url | relative_url }}">{{ post.title }}</a>
        </div>
      </li>
      {% assign selected_urls = selected_urls | append: post_key %}
      {% endunless %}
    {% endif %}
  {% endfor %}
  </ol>
</section>
