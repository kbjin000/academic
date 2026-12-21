---
layout: archive
title: "사이트맵"
permalink: /sitemap/
author_profile: true
---

{% include base_path %}

사이트의 페이지와 글을 모아 볼 수 있습니다. [XML 사이트맵]({{ base_path }}/sitemap.xml)도 제공합니다.

<h2>페이지</h2>
{% include archive-pages.html %}

<h2>글</h2>
{% for post in site.posts %}
  {% include archive-single.html %}
{% endfor %}

{% capture written_label %}'None'{% endcapture %}

{% for collection in site.collections %}
{% unless collection.output == false or collection.label == "posts" %}
  {% capture label %}{{ collection.label }}{% endcapture %}
  {% if label != written_label %}
  <h2>{% case label %}{% when "publications" %}연구 실적{% when "talks" %}학술 발표{% when "teaching" %}강의{% when "portfolio" %}프로젝트{% else %}{{ label }}{% endcase %}</h2>
  {% capture written_label %}{{ label }}{% endcapture %}
  {% endif %}
{% endunless %}
{% for post in collection.docs %}
  {% unless collection.output == false or collection.label == "posts" %}
  {% include archive-single.html %}
  {% endunless %}
{% endfor %}
{% endfor %}
