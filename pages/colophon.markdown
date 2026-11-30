---
layout: page
title: Colophon
permalink: /colophon/
description: "How jaronchai.com is built: its design system, content and files."
sitemap: false
---
{% assign public_page_count = 7 %}
{% assign utility_count = 3 %}
{% assign talks_sorted = site.data.talks | sort: "date" | reverse %}
{% assign talk_count = talks_sorted | size %}
{% assign research_output_count = site.data.research_outputs | size %}
{% include upcoming_conferences.html %}
{% assign upcoming_count = upcoming_conferences | size %}
{% assign note_count = 0 %}
{% for post in site.posts %}
  {% unless post.path contains "template" %}
    {% assign note_count = note_count | plus: 1 %}
  {% endunless %}
{% endfor %}
{% assign asset_files = site.static_files | where_exp: "file", "file.path contains '/assets/'" | sort: "path" %}
{% assign asset_count = asset_files | size %}
{% assign image_count = 0 %}
{% assign document_count = 0 %}
{% assign video_count = 0 %}
{% assign style_count = 0 %}
{% assign other_asset_count = 0 %}
{% assign talk_asset_count = 0 %}
{% assign writing_image_asset_count = 0 %}
{% assign general_asset_count = 0 %}
{% assign image_exts = "|.jpg|.jpeg|.png|.gif|.webp|.svg|.heic|" %}
{% assign document_exts = "|.pdf|.doc|.docx|.ppt|.pptx|.xls|.xlsx|" %}
{% assign video_exts = "|.mp4|.mov|.webm|.m4v|" %}
{% assign style_exts = "|.css|.scss|" %}
{% for asset in asset_files %}
  {% assign asset_ext = asset.extname | downcase %}
  {% assign asset_ext_key = "|" | append: asset_ext | append: "|" %}
  {% if image_exts contains asset_ext_key %}
    {% assign image_count = image_count | plus: 1 %}
  {% elsif document_exts contains asset_ext_key %}
    {% assign document_count = document_count | plus: 1 %}
  {% elsif video_exts contains asset_ext_key %}
    {% assign video_count = video_count | plus: 1 %}
  {% elsif style_exts contains asset_ext_key %}
    {% assign style_count = style_count | plus: 1 %}
  {% else %}
    {% assign other_asset_count = other_asset_count | plus: 1 %}
  {% endif %}
  {% if asset.path contains "/assets/talks/" %}
    {% assign talk_asset_count = talk_asset_count | plus: 1 %}
  {% elsif asset.path contains "/assets/image/" %}
    {% assign writing_image_asset_count = writing_image_asset_count | plus: 1 %}
  {% else %}
    {% assign general_asset_count = general_asset_count | plus: 1 %}
  {% endif %}
{% endfor %}


<p class="page-intro">
  How this site is made: what it contains, the design system it follows, and the files it serves.
  It is built with Jekyll and hosted on GitHub Pages.
</p>

<section class="sitemap-section metadata-section" aria-labelledby="metadata-overview">
  <h2 id="metadata-overview">Overview</h2>
  <dl class="metadata-grid" aria-label="Site metadata summary">
    <div>
      <dt>{{ public_page_count }}</dt>
      <dd>Pages</dd>
    </div>
    <div>
      <dt>{{ talk_count }}</dt>
      <dd>Talk records</dd>
    </div>
    <div>
      <dt>{{ research_output_count }}</dt>
      <dd>Research outputs</dd>
    </div>
    <div>
      <dt>{{ note_count }}</dt>
      <dd>Writing notes</dd>
    </div>
    <div>
      <dt>{{ upcoming_count }}</dt>
      <dd>Upcoming</dd>
    </div>
    <div>
      <dt>{{ utility_count }}</dt>
      <dd>Utility pages</dd>
    </div>
  </dl>
  <p class="metadata-note">Counts are generated from the posts, data files and assets each time the site is built.</p>
</section>

<section class="sitemap-section metadata-design" aria-labelledby="metadata-design">
  <h2 id="metadata-design">Design guide</h2>
  <div class="design-guide-grid">
    <div>
      <h3>Color</h3>
      <ul class="palette-list palette-list--compact">
        <li>
          <span class="palette-swatch" style="--swatch: #fffefd"></span>
          <div><strong>Paper</strong> <code>#fffefd</code><p>background</p></div>
        </li>
        <li>
          <span class="palette-swatch" style="--swatch: #23201b"></span>
          <div><strong>Ink</strong> <code>#23201b</code><p>primary text</p></div>
        </li>
        <li>
          <span class="palette-swatch" style="--swatch: #5f6970"></span>
          <div><strong>Muted</strong> <code>#5f6970</code><p>dates, notes, metadata</p></div>
        </li>
        <li>
          <span class="palette-swatch" style="--swatch: #56B4E9"></span>
          <div><strong>Baby blue</strong> <code>#56B4E9</code><p>brand colour: header band, link underlines, active states, year breaks (never text on light)</p></div>
        </li>
        <li>
          <span class="palette-swatch" style="--swatch: #dceff8"></span>
          <div><strong>Blue rule</strong> <code>#dceff8</code><p>quiet dividers</p></div>
        </li>
        <li>
          <span class="palette-swatch" style="--swatch: #f3fbff"></span>
          <div><strong>Blue wash</strong> <code>#f3fbff</code><p>code background</p></div>
        </li>
        <li>
          <span class="palette-swatch" style="--swatch: #1f6f99"></span>
          <div><strong>Blue ink</strong> <code>#1f6f99</code><p>blue text and focus rings (5.5:1)</p></div>
        </li>
        <li>
          <span class="palette-swatch" style="--swatch: #F6AA00"></span>
          <div><strong>Gold</strong> <code>#F6AA00</code><p>reserved accent</p></div>
        </li>
        <li>
          <span class="palette-swatch" style="--swatch: #00A785"></span>
          <div><strong>Green</strong> <code>#00A785</code><p>reserved accent</p></div>
        </li>
      </ul>
    </div>

    <div>
      <h3>Typography</h3>
      <div class="type-specimen-list type-specimen-list--compact">
        <article class="type-specimen type-specimen--serif">
          <p class="type-specimen__sample">Jaronchai Dilokkalayakul</p>
          <div>
            <h3>Literata</h3>
            <p>page titles, lead paragraphs, long-form reading</p>
          </div>
        </article>
        <article class="type-specimen type-specimen--sans">
          <p class="type-specimen__sample">Research data, talks, notes.</p>
          <div>
            <h3>IBM Plex Sans</h3>
            <p>interface, lists, navigation, headings inside posts</p>
          </div>
        </article>
        <article class="type-specimen type-specimen--mono">
          <p class="type-specimen__sample">_data/talks.yml · #56B4E9</p>
          <div>
            <h3>IBM Plex Mono</h3>
            <p>code, filenames, values</p>
          </div>
        </article>
      </div>
    </div>
  </div>
</section>

<section class="sitemap-section" aria-labelledby="sitemap-utility">
  <h2 id="sitemap-utility">Utility pages</h2>
  <ol class="sitemap-list">
    <li>
      <span class="sitemap-date">Redirect</span>
      <div class="sitemap-copy">
        <a href="{{ '/weblog/' | relative_url }}">Weblog</a>
        <p>Compatibility route that forwards readers to Writings.</p>
      </div>
    </li>
    <li>
      <span class="sitemap-date">Feed</span>
      <div class="sitemap-copy">
        <a href="{{ '/feed.xml' | relative_url }}">RSS feed</a>
        <p>Generated feed for writing updates.</p>
      </div>
    </li>
    <li>
      <span class="sitemap-date">Error</span>
      <div class="sitemap-copy">
        <a href="{{ '/404.html' | relative_url }}">404 page</a>
        <p>Fallback route for missing pages.</p>
      </div>
    </li>
  </ol>
</section>

<section class="sitemap-section metadata-assets" aria-labelledby="metadata-assets">
  <h2 id="metadata-assets">Asset register</h2>
  <dl class="asset-summary-grid" aria-label="Asset summary">
    <div>
      <dt>{{ asset_count }}</dt>
      <dd>Total</dd>
    </div>
    <div>
      <dt>{{ image_count }}</dt>
      <dd>Images</dd>
    </div>
    <div>
      <dt>{{ document_count }}</dt>
      <dd>PDF / docs</dd>
    </div>
    <div>
      <dt>{{ video_count }}</dt>
      <dd>Video</dd>
    </div>
    {% if style_count > 0 %}
    <div>
      <dt>{{ style_count }}</dt>
      <dd>Styles</dd>
    </div>
    {% endif %}
    {% if other_asset_count > 0 %}
    <div>
      <dt>{{ other_asset_count }}</dt>
      <dd>Other</dd>
    </div>
    {% endif %}
  </dl>
  <p class="metadata-note">Files are grouped by source folder and generated during the Jekyll build.</p>

  <div class="asset-groups" aria-label="Grouped site assets">
    <details class="asset-group">
      <summary>
        <span>Talk Media</span>
        <small>{{ talk_asset_count }} {% if talk_asset_count == 1 %}file{% else %}files{% endif %}</small>
      </summary>
      <ol class="asset-list" aria-label="Talk media assets">
      {% for asset in asset_files %}
        {% if asset.path contains "/assets/talks/" %}
          <li>
            <span class="asset-kind">{{ asset.extname | remove_first: "." | upcase }}</span>
            <div class="asset-copy">
              <a href="{{ asset.path }}">{{ asset.path | remove_first: "/" }}</a>
            </div>
          </li>
        {% endif %}
      {% endfor %}
      </ol>
    </details>

    <details class="asset-group">
      <summary>
        <span>Writing Images</span>
        <small>{{ writing_image_asset_count }} {% if writing_image_asset_count == 1 %}file{% else %}files{% endif %}</small>
      </summary>
      <ol class="asset-list" aria-label="Writing image assets">
      {% for asset in asset_files %}
        {% if asset.path contains "/assets/image/" %}
          <li>
            <span class="asset-kind">{{ asset.extname | remove_first: "." | upcase }}</span>
            <div class="asset-copy">
              <a href="{{ asset.path }}">{{ asset.path | remove_first: "/" }}</a>
            </div>
          </li>
        {% endif %}
      {% endfor %}
      </ol>
    </details>

    {% if general_asset_count > 0 %}
    <details class="asset-group">
      <summary>
        <span>General Assets</span>
        <small>{{ general_asset_count }} {% if general_asset_count == 1 %}file{% else %}files{% endif %}</small>
      </summary>
      <ol class="asset-list" aria-label="General assets">
      {% for asset in asset_files %}
        {% unless asset.path contains "/assets/talks/" or asset.path contains "/assets/image/" %}
          <li>
            <span class="asset-kind">{{ asset.extname | remove_first: "." | upcase }}</span>
            <div class="asset-copy">
              <a href="{{ asset.path }}">{{ asset.path | remove_first: "/" }}</a>
            </div>
          </li>
        {% endunless %}
      {% endfor %}
      </ol>
    </details>
    {% endif %}
  </div>
</section>

