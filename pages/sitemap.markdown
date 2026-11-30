---
layout: page
title: Site index
permalink: /sitemap/
description: "A list of the pages, posts and talks on jaronchai.com."
sitemap: false
---

{% assign talks_sorted = site.data.talks | sort: "date" | reverse %}

<p class="page-intro">
  Every page, post and talk on this site. There is also an <a href="{{ '/feed.xml' | relative_url }}">RSS feed</a> for new writing.
</p>

<section class="sitemap-section" aria-labelledby="sitemap-pages">
  <h2 id="sitemap-pages">Pages</h2>
  <ol class="sitemap-list sitemap-list--pages">
    <li>
      <span class="sitemap-date">Home</span>
      <div class="sitemap-copy">
        <a href="{{ '/' | relative_url }}">Jaronchai Dilokkalayakul</a>
        <p>Homepage, current focus, recent talks, and selected work.</p>
      </div>
    </li>
    <li>
      <span class="sitemap-date">Profile</span>
      <div class="sitemap-copy">
        <a href="{{ '/about/' | relative_url }}">About</a>
        <p>Bio, research coordinates, work style, timeline, and personal context.</p>
      </div>
    </li>
    <li>
      <span class="sitemap-date">Writing</span>
      <div class="sitemap-copy">
        <a href="{{ '/writings/' | relative_url }}">Writings</a>
        <p>Research outputs, project notes, technical walkthroughs, and reflective updates.</p>
      </div>
    </li>
    <li>
      <span class="sitemap-date">Talks</span>
      <div class="sitemap-copy">
        <a href="{{ '/talks/' | relative_url }}">Talks</a>
        <p>Conference talks, posters, slides, images, and video records.</p>
      </div>
    </li>
    <li>
      <span class="sitemap-date">CV</span>
      <div class="sitemap-copy">
        <a href="{{ '/resume/' | relative_url }}">Resume</a>
        <p>Experience, education, awards, and formal academic/professional history.</p>
      </div>
    </li>
    <li>
      <span class="sitemap-date">Current</span>
      <div class="sitemap-copy">
        <a href="{{ '/now/' | relative_url }}">Now</a>
        <p>Current location, current work, and near-term focus.</p>
      </div>
    </li>
    <li>
      <span class="sitemap-date">About the site</span>
      <div class="sitemap-copy">
        <a href="{{ '/colophon/' | relative_url }}">Colophon</a>
        <p>How the site is made: design system, content counts and files.</p>
      </div>
    </li>
  </ol>
</section>

<section class="sitemap-section" aria-labelledby="sitemap-outputs">
  <h2 id="sitemap-outputs">Research outputs</h2>
  <ol class="sitemap-list">
  {% for output in site.data.research_outputs %}
    <li>
      <span class="sitemap-date">{{ output.type }}</span>
      <div class="sitemap-copy">
        {% if output.url %}
        <a href="{{ output.url }}">{{ output.title }}</a>
        {% else %}
        <span class="sitemap-title">{{ output.title }}</span>
        {% endif %}
        <p>{{ output.status }}{% if output.institution %} · {{ output.institution }}{% endif %}</p>
      </div>
    </li>
  {% endfor %}
  </ol>
</section>

<section class="sitemap-section" aria-labelledby="sitemap-posts">
  <h2 id="sitemap-posts">Writing</h2>
  {% assign current_year = "" %}
  <ol class="sitemap-list">
  {% for post in site.posts %}
    {% unless post.path contains "template" %}
      {% assign post_year = post.date | date: "%Y" %}
      <li>
        <time class="sitemap-date" datetime="{{ post.date | date_to_xmlschema }}">
          {% if post_year != current_year %}
            {% assign current_year = post_year %}
            {{ post_year }}
          {% else %}
            {{ post.date | date: "%b %-d" }}
          {% endif %}
        </time>
        <div class="sitemap-copy">
          <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
          <p>{{ post.date | date: "%B %-d, %Y" }}</p>
        </div>
      </li>
    {% endunless %}
  {% endfor %}
  </ol>
</section>

<section class="sitemap-section" aria-labelledby="sitemap-talks">
  <h2 id="sitemap-talks">Talks</h2>
  <ol class="sitemap-list">
  {% for talk in talks_sorted %}
    <li>
      <time class="sitemap-date" datetime="{{ talk.date }}">{{ talk.date | date: "%Y" }}</time>
      <div class="sitemap-copy">
        <a href="{{ '/talks/' | relative_url }}">{{ talk.title }}</a>
        <p>
          {% if talk.event %}{{ talk.event }}{% endif %}
          {% if talk.location %}{% if talk.event %} · {% endif %}{{ talk.location }}{% endif %}
        </p>
      </div>
    </li>
  {% endfor %}
  </ol>
</section>
