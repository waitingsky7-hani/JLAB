/* =========================================================================
   JLAB 홈페이지 — 문구를 한곳에 모은 파일 (2026-12-21)
   -------------------------------------------------------------------------
   ★ 문구를 바꿀 때는 이 파일의 따옴표 안 글자만 고치면 됩니다. (1분 컷)
     · 반영 방법: 저장소의 main과 gh-pages 두 브랜치에 함께 올립니다.
       (Pages가 gh-pages 브랜치를 보고 있어서 gh-pages도 갱신해야 1분 안에 주소에 뜹니다:
        git push origin main main:gh-pages)
     · <strong>, <em>, <br> 같은 HTML 태그도 그대로 넣을 수 있습니다.
     · index.html에는 같은 기본 글이 한 번 더 들어 있어, 스크립트가 꺼져 있어도 읽힙니다.
       (둘을 고칠 때는 content.js만 고치면 화면이 우선 이 파일을 씁니다.)
   키 이름: hero.* / slogan.* / jlab.* / bomnal.* / bomi.* / campaign.* / soon.* / footer.*
   ========================================================================= */
window.JLAB_COPY = {
  /* 상단 */
  "header.brand": "JLAB",

  /* 1. 첫 화면 — JLAB 인트로 모션의 마지막 장면을 그대로 이어받음 */
  "hero.kicker": "Journal Laboratory",
  "hero.who": "우린",
  "hero.record": "기록",
  "hero.eul": "을",
  "hero.study": "연구",
  "hero.rest": "합니다.",
  "hero.en": "We study records.",

  /* 슬로건 (첫 화면 바로 아래) */
  "slogan.text": "기억에 맡기지 마세요. <em>봄날</em>에 남기세요.",

  /* 2. JLAB 소개 — 연구소와 출발점 */
  "jlab.eyebrow": "01 · About JLAB",
  "jlab.title": "기록을 연구하는 연구소",
  "jlab.statement": "기록은 종이에서 잉어버리고,<br>사람 머리에서 흐려집니다.",
  "jlab.statement2": "그래서 우리는 기록을 연구합니다.",
  "jlab.origin.title": "우리 가족의 기록에서 시작된 연구소",
  "jlab.origin.body": "아버지가 오래 병원을 다니시면서 진료 일정과 받은 약, 선생님께 들은 말이 메모만으로는 감당이 되지 않았습니다. 그 기록에서 JLAB이 시작되었습니다.",
  "jlab.body": "JLAB(제이랩)은 Journal(기록)과 Laboratory(연구소)를 합친 이름입니다. 기억은 흐려지니 남길 수 있게 만드는 도구를 만들고, 남긴 기록이 오래 쓰이도록 연구합니다.",
  "jlab.word1.lat": "Journal",
  "jlab.word1.ko": "기록",
  "jlab.word2.lat": "Laboratory",
  "jlab.word2.ko": "연구소",
  "jlab.word3.lat": "JLAB",
  "jlab.word3.ko": "기록을 연구하는 회사",

  /* 3. 봄날 소개 */
  "bomnal.eyebrow": "02 · BOM NAL 봄날",
  "bomnal.title": "봄날",
  "bomnal.lead": "진료와 약, 가족이 함께 남기는 <strong>건강기록 앱</strong>입니다.",
  "bomnal.body": "진료실에서 들은 말, 받은 약, 다음 진료 때 물어볼 것. 흩어지면 잊히는 것들을 한곳에 모아 두고, 가족 누구나 이어서 볼 수 있게 합니다.",
  "bomnal.f1.t": "진료 기록",
  "bomnal.f1.d": "진료 날짜와 선생님께 들은 말을 한 줄씩 남깁니다.",
  "bomnal.f2.t": "복용약 기록",
  "bomnal.f2.d": "약 이름과 먹는 때를 적어 두고 가족과 함께 확인합니다.",
  "bomnal.f3.t": "병원별 기록",
  "bomnal.f3.d": "병원마다 나뉜 진료 내역을 한곳에서 모아 봅니다.",
  "bomnal.f4.t": "가족 공유",
  "bomnal.f4.d": "가족이 같은 기록을 함께 보고 이어서 남깁니다.",
  "bomnal.notice": "봄날은 진단·처방 등 의료행위를 하지 않습니다. 기록하고 정리하는 일을 돕는 서비스입니다.",

  /* 4. 봄이 소개 */
  "bomi.eyebrow": "03 · BOMI 봄이",
  "bomi.title": "봄이",
  "bomi.lead": "초록 베레모, 수첩, 노란 몽땅연필. 봄날의 <strong>1살 도우미</strong>입니다.",
  "bomi.body": "앱 버전이 올라가면 봄이도 한 살씩 나이를 먹습니다.",

  /* 5. 브랜드 캠페인 4문장 */
  "campaign.eyebrow": "04 · Campaign",
  "campaign.1": "우리는 <em>기록</em>을 연구합니다.",
  "campaign.2": "우리는 부모님의 <em>건강</em>을 기록합니다.",
  "campaign.3": "우리는 부모님과의 소중한 <em>기억</em>을 기록합니다.",
  "campaign.4": "우리는 <em>당신의 기억</em>도 소중히 기록합니다.",

  /* 6. 클로징 — 출시 준비 중 / 문의 준비 중 (연락처 비공개) */
  "soon.eyebrow": "05 · Coming Soon",
  "soon.title": "출시 준비 중",
  "soon.lead": "봄날 앱은 <strong>2027년 상반기 출시</strong>를 목표로 준비하고 있습니다.",
  "soon.contact.label": "문의",
  "soon.contact.value": "준비 중",
  "soon.note": "연락처는 준비가 되는 대로 이 페이지에 안내합니다.",

  /* 7. 푸터 */
  "footer.copy": "© 2026 JLAB. All rights reserved.",
  "footer.sub": "JLAB — Journal Laboratory · 봄날 BOM NAL"
};

(function applyCopy() {
  var copy = window.JLAB_COPY || {};
  document.querySelectorAll("[data-copy]").forEach(function (el) {
    var key = el.getAttribute("data-copy");
    if (Object.prototype.hasOwnProperty.call(copy, key)) {
      el.innerHTML = copy[key];
    }
  });
})();
