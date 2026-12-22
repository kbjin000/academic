---
permalink: /
title: false
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<div class="home-redesign">

  <section class="home-hero" aria-labelledby="home-hero-title">
    <div class="home-hero__copy">
      <p class="home-eyebrow">URBANHIVE_LAB · ARCHITECTURE &amp; URBAN RESEARCH</p>
      <h1 id="home-hero-title">건축과 도시계획으로<br>도시의 일상을 연구합니다.</h1>
      <p class="home-hero__summary">도시의 공간 구조와 사람들의 일상을 연결해 읽고, 공간데이터와 현장에 기반한 분석으로 더 나은 생활환경의 가능성을 탐구합니다.</p>
      <div class="home-hero__links">
        <a href="{{ '/publications/' | relative_url }}">연구 성과 보기 <span aria-hidden="true">→</span></a>
        <a href="{{ '/portfolio/' | relative_url }}">프로젝트 보기 <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <figure class="home-hero__visual">
      <img src="{{ '/images/urban-spatial-analysis-map.svg' | relative_url }}" alt="도시의 가로망, 녹지, 하천과 이동 네트워크를 표현한 도시공간 분석 개념도" width="1200" height="900" fetchpriority="high">
      <figcaption>URBAN SPATIAL ANALYSIS · CONCEPTUAL MAP</figcaption>
    </figure>
  </section>

  <section class="home-section" aria-labelledby="home-interests-title">
    <div class="home-section__heading">
      <div>
        <p class="home-eyebrow">RESEARCH FOCUS</p>
        <h2 id="home-interests-title">Research Interests</h2>
      </div>
      <p class="home-section__intro">도시 공간과 일상을 연결하는 네 가지 연구 분야</p>
    </div>
    <div class="home-interest-grid">
      <article class="home-interest-card">
        <span class="home-interest-card__number">01</span>
        <h3>Urban Spatial Analysis <span>도시공간 분석</span></h3>
        <p>도시 형태와 가로망, 생활권 구조를 분석해 접근성과 지역 간 공간적 차이를 살펴봅니다.</p>
      </article>
      <article class="home-interest-card">
        <span class="home-interest-card__number">02</span>
        <h3>Urban Data &amp; GIS <span>도시데이터와 공간정보</span></h3>
        <p>GIS·공공데이터·공간통계를 결합해 도시 변화와 지역별 공간 패턴을 해석합니다.</p>
      </article>
      <article class="home-interest-card">
        <span class="home-interest-card__number">03</span>
        <h3>Housing &amp; Community <span>주거환경과 지역사회</span></h3>
        <p>주거환경, 생활 인프라와 공동체의 관계를 통해 일상적 삶의 조건을 연구합니다.</p>
      </article>
      <article class="home-interest-card">
        <span class="home-interest-card__number">04</span>
        <h3>Sustainable &amp; Resilient Cities <span>지속가능한 도시와 회복력</span></h3>
        <p>보행·대중교통·녹지와 기후 적응을 연결해 지속가능한 도시환경을 탐색합니다.</p>
      </article>
    </div>
  </section>

  <section class="home-methods" aria-labelledby="home-methods-title">
    <div class="home-section__heading">
      <div>
        <p class="home-eyebrow">RESEARCH METHODS</p>
        <h2 id="home-methods-title">Methods</h2>
      </div>
    </div>
    <ul class="home-method-list">
      <li>GIS &amp; Spatial Analysis</li>
      <li>Spatial Statistics</li>
      <li>Network Accessibility</li>
      <li>Field Observation</li>
      <li>Evidence-based Planning</li>
    </ul>
  </section>

  {% assign recent_publications = site.publications | where_exp: "item", "item.demo != true" | sort: "date" | reverse | limit: 3 %}
  <section class="home-section home-achievements" aria-labelledby="home-achievements-title">
    <div class="home-section__heading">
      <div>
        <p class="home-eyebrow">SELECTED OUTPUT</p>
        <h2 id="home-achievements-title">Recent Publications</h2>
      </div>
      <a class="home-section__more" href="{{ '/publications/' | relative_url }}">전체 성과 보기 <span aria-hidden="true">→</span></a>
    </div>
    {% if recent_publications.size > 0 %}
      <div class="home-publication-grid">
        {% for item in recent_publications %}
          <article class="home-publication-card">
            <p class="home-publication-card__meta">{{ item.date | date: "%Y" }}{% if item.category %} · {{ item.category | replace: "manuscripts", "Journal Article" | replace: "books", "Book" | replace: "conferences", "Conference" }}{% endif %}</p>
            <h3><a href="{{ item.url | relative_url }}">{{ item.title | escape }}</a></h3>
            {% if item.venue %}<p class="home-publication-card__venue">{{ item.venue | escape }}</p>{% endif %}
          </article>
        {% endfor %}
      </div>
    {% else %}
      <p class="home-achievements__empty">실제 논문·저서 정보가 등록되면 최신 성과 3건이 이곳에 자동으로 표시됩니다.</p>
    {% endif %}
  </section>

  <section class="home-lead" aria-labelledby="home-lead-title">
    <div class="home-lead__portrait">
      {% if site.author.avatar contains "://" %}
        <img src="{{ site.author.avatar }}" alt="{{ site.author.name | default: 'URBANHIVE_LAB 연구책임자' }}">
      {% else %}
        <img src="{{ site.author.avatar | prepend: '/images/' | prepend: site.baseurl }}" alt="{{ site.author.name | default: 'URBANHIVE_LAB 연구책임자' }}">
      {% endif %}
    </div>
    <div class="home-lead__content">
      <p class="home-eyebrow">PRINCIPAL INVESTIGATOR</p>
      <h2 id="home-lead-title">연구책임자 소개</h2>
      {% if site.author.name %}
        <p class="home-lead__name">{{ site.author.name | escape }}</p>
      {% else %}
        <p class="home-lead__name">URBANHIVE_LAB</p>
      {% endif %}
      <p class="home-lead__credentials">교토대학교 박사 <span aria-hidden="true">·</span> AURI 연구 경력</p>
      <p class="home-lead__bio">건축과 도시계획의 관점에서 도시공간의 구조와 변화, 생활환경의 질을 연구합니다.</p>
      <a class="home-section__more" href="{{ '/people/' | relative_url }}">연구실 구성원 보기 <span aria-hidden="true">→</span></a>
    </div>
  </section>

</div>
