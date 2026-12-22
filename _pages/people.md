---
layout: archive
title: "People"
permalink: /people/
author_profile: true
---

<p class="archive-intro">도시공간과 지역사회의 변화를 공간데이터와 현장 관찰을 통해 탐구하는 구성원을 소개합니다.</p>

<div class="people-directory">
  <p class="people-note"><strong>예시 프로필 안내</strong> 이 페이지의 인물명과 소개는 홈페이지 구성을 위한 가상 예시이며 실제 연구실 구성원 정보가 아닙니다. 프로필 사진 역시 AI로 생성한 예시 이미지입니다.</p>

  <section class="people-section" aria-labelledby="people-graduate-title">
    <h2 class="people-section__heading" id="people-graduate-title">
      <span>대학원생</span>
      <span class="people-section__count">GRADUATE STUDENTS · {{ site.data.people.graduate.size }}</span>
    </h2>
    <div class="people-grid">
      {% for person in site.data.people.graduate %}
        <article class="people-card">
          <div class="people-card__header">
            <div class="people-card__portrait" role="img" aria-label="{{ person.name | escape }}의 프로필 사진"{% if person.photo %} style="background-image: url('{{ person.photo | escape }}');"{% endif %}></div>
            <div class="people-card__identity">
              <h3 class="people-card__name">{{ person.name | escape }}</h3>
              <p class="people-card__role">{{ person.role | escape }}</p>
            </div>
          </div>
          <p class="people-card__bio">{{ person.bio | escape }}</p>
          <ul class="people-card__tags">
            {% for tag in person.tags %}<li>{{ tag | escape }}</li>{% endfor %}
          </ul>
          <dl class="people-card__details">
            <div><dt>관심 주제</dt><dd>{{ person.interest | escape }}</dd></div>
            <div><dt>연구 방법</dt><dd>{{ person.method | escape }}</dd></div>
          </dl>
        </article>
      {% else %}
        <p>등록된 대학원생이 없습니다.</p>
      {% endfor %}
    </div>
  </section>

  <section class="people-section" aria-labelledby="people-undergraduate-title">
    <h2 class="people-section__heading" id="people-undergraduate-title">
      <span>학부연구생</span>
      <span class="people-section__count">UNDERGRADUATE RESEARCHERS · {{ site.data.people.undergraduate.size }}</span>
    </h2>
    <div class="people-grid">
      {% for person in site.data.people.undergraduate %}
        <article class="people-card">
          <div class="people-card__header">
            <div class="people-card__portrait" role="img" aria-label="{{ person.name | escape }}의 프로필 사진"{% if person.photo %} style="background-image: url('{{ person.photo | escape }}');"{% endif %}></div>
            <div class="people-card__identity">
              <h3 class="people-card__name">{{ person.name | escape }}</h3>
              <p class="people-card__role">{{ person.role | escape }}</p>
            </div>
          </div>
          <p class="people-card__bio">{{ person.bio | escape }}</p>
          <ul class="people-card__tags">
            {% for tag in person.tags %}<li>{{ tag | escape }}</li>{% endfor %}
          </ul>
          <dl class="people-card__details">
            <div><dt>관심 주제</dt><dd>{{ person.interest | escape }}</dd></div>
            <div><dt>참여 활동</dt><dd>{{ person.activity | escape }}</dd></div>
          </dl>
        </article>
      {% else %}
        <p>등록된 학부연구생이 없습니다.</p>
      {% endfor %}
    </div>
  </section>

  <p class="people-footnote">※ 실제 구성원으로 교체할 때에는 이름, 과정, 연구 주제 및 사진을 본인 동의하에 업데이트해 주세요.</p>
</div>
