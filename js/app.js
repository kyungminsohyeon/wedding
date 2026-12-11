/**
 * PageSisters Inspired Mobile Wedding Invitation Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function getConfig() {
  return window.WEDDING_CONFIG || (typeof WEDDING_CONFIG !== 'undefined' ? WEDDING_CONFIG : null);
}

function initApp() {
  initLanguage();
  renderContentFromConfig();
  initTheme();
  initBgm();
  initFallingPetals();
  initIntroEnvelope();
  initCountdownAndCalendar();
  initCalendarActions();
  initThankyouMode();
  initGallery();
  initAccordions();
  initContactModal();
  initRsvp();
  initGuestbook();
  initShare();
  initScrollReveal();
}

/**
 * 1. 테마 고정 (사용자 요청: 올리브 테마 고정)
 */
function initTheme() {
  document.documentElement.setAttribute('data-theme', 'olive');
}

/**
 * 2. CONFIG 데이터를 페이지 요소에 반영
 */
function renderContentFromConfig() {
  const cfg = getConfig();
  if (!cfg) {
    console.error('WEDDING_CONFIG not loaded');
    return;
  }

  const isEn = (currentLanguage === 'en');

  // 브라우저 탭 타이틀
  document.title = isEn
    ? `${cfg.groom.englishName} & ${cfg.bride.englishName}'s Wedding Invitation`
    : `${cfg.groom.name} & ${cfg.bride.name}의 모바일 청첩장`;

  // Hero 커플 이름
  const heroNames = document.getElementById('heroCoupleNames');
  if (heroNames) {
    if (isEn) {
      heroNames.innerHTML = `${cfg.groom.englishName} <span>&</span> ${cfg.bride.englishName}`;
    } else {
      heroNames.innerHTML = `${cfg.groom.name} <span>&</span> ${cfg.bride.name}`;
    }
  }

  // Hero 일시 & 장소 (요청: 시간까지 한 줄, 아랫줄에 장소)
  const heroDateVenue = document.getElementById('heroDateVenue');
  if (heroDateVenue) {
    if (isEn) {
      heroDateVenue.innerHTML = `
        <span style="font-size: 14px; letter-spacing: 1px;">Sunday, February 28, 2027, at 11:00 AM</span>
        <span style="font-size: 15px; font-weight: 500; color: var(--accent); letter-spacing: 2px;">${cfg.venue.englishName}</span>
      `;
    } else {
      heroDateVenue.innerHTML = `
        <span style="font-size: 14px; letter-spacing: 1px;">${cfg.weddingDate.year}.${String(cfg.weddingDate.month).padStart(2, '0')}.${String(cfg.weddingDate.day).padStart(2, '0')} ${cfg.weddingDate.dayOfWeek} ${cfg.weddingDate.time}</span>
        <span style="font-size: 15px; font-weight: 500; color: var(--accent); letter-spacing: 2px;">${cfg.venue.name}</span>
      `;
    }
  }

  // Cover Image
  const heroImg = document.getElementById('heroCoverImg');
  const heroWrapper = document.querySelector('.hero-photo-wrapper');
  if (heroImg && cfg.coverImage) {
    heroImg.src = cfg.coverImage;
    heroImg.alt = `${cfg.groom.name} & ${cfg.bride.name}`;

    // 메인 커버 사진의 가로/세로 비율 확인 후 스마트 적응형 클래스 부여
    const checkCoverAspect = () => {
      if (heroImg.naturalWidth && heroImg.naturalHeight) {
        if (heroImg.naturalWidth > heroImg.naturalHeight) {
          heroWrapper?.classList.add('is-landscape');
        } else {
          heroWrapper?.classList.remove('is-landscape');
        }
      }
    };
    if (heroImg.complete) {
      checkCoverAspect();
    } else {
      heroImg.onload = checkCoverAspect;
    }
  }

  // Contact Name
  const contactName = document.getElementsByClassName('contact-name');
  if (contactName.length >= 2) {
    contactName[0].innerText = isEn ? (cfg.groom.englishName || cfg.groom.name) : cfg.groom.name;
    contactName[1].innerText = isEn ? (cfg.bride.englishName || cfg.bride.name) : cfg.bride.name;
  }


  // Greeting Message
  const greetingMsg = document.getElementById('greetingMessage');
  if (greetingMsg) {
    greetingMsg.textContent = isEn ? (cfg.greeting.englishMessage || cfg.greeting.message) : cfg.greeting.message;
  }

  // Family Relations
  const groomFamily = document.getElementById('groomFamily');
  if (groomFamily) {
    if (isEn) {
      groomFamily.innerHTML = `
        <span class="family-parents"><strong>${cfg.groom.father.name}</strong> & <strong>${cfg.groom.mother.name}</strong></span>
        <span class="family-relation">'s eldest son</span>
        <span class="family-child">${cfg.groom.englishName}</span>
      `;
    } else {
      groomFamily.innerHTML = `
        <span class="family-parents"><strong>${cfg.groom.father.name}</strong> · <strong>${cfg.groom.mother.name}</strong></span>
        <span class="family-relation">의 ${cfg.groom.relation}</span>
        <span class="family-child">${cfg.groom.name}</span>
      `;
    }
  }

  const brideFamily = document.getElementById('brideFamily');
  if (brideFamily) {
    if (isEn) {
      brideFamily.innerHTML = `
        <span class="family-parents"><strong>${cfg.bride.father.name}</strong> & <strong>${cfg.bride.mother.name}</strong></span>
        <span class="family-relation">'s eldest daughter</span>
        <span class="family-child">${cfg.bride.englishName}</span>
      `;
    } else {
      brideFamily.innerHTML = `
        <span class="family-parents"><strong>${cfg.bride.father.name}</strong> · <strong>${cfg.bride.mother.name}</strong></span>
        <span class="family-relation">의 ${cfg.bride.relation}</span>
        <span class="family-child">${cfg.bride.name}</span>
      `;
    }
  }

  // Venue Info (요청: 더화이트베일 엔터 영어 & 4층 W홀 반영)
  const venueName = document.getElementById('venueName');
  if (venueName) {
    if (isEn) {
      venueName.innerHTML = `
        ${cfg.venue.englishName}<br>
        <span style="font-size: 15px; font-weight: 400; letter-spacing: 2.5px; color: var(--text-muted); display: block; margin-top: 4px;">${cfg.venue.name}</span>
      `;
    } else {
      venueName.innerHTML = `
        ${cfg.venue.name}<br>
        <span style="font-size: 15px; font-weight: 400; letter-spacing: 2.5px; color: var(--text-muted); display: block; margin-top: 4px;">${cfg.venue.englishName}</span>
      `;
    }
  }

  const venueHall = document.getElementById('venueHall');
  if (venueHall) {
    venueHall.textContent = isEn ? "4F W Hall" : cfg.venue.hall;
  }

  const venueAddress = document.getElementById('venueAddress');
  if (venueAddress) {
    venueAddress.textContent = isEn
      ? "14, Seochojungang-ro, Seocho-gu, Seoul, Republic of Korea"
      : cfg.venue.address;
  }

  const venueAddressDetail = document.getElementById('venueAddressDetail');
  if (venueAddressDetail) {
    venueAddressDetail.textContent = isEn ? "(The White Veil, 4F W Hall)" : cfg.venue.addressDetail;
  }

  // Navi Links
  const linkKakao = document.getElementById('linkKakao');
  if (linkKakao) linkKakao.href = cfg.venue.naviLinks.kakaoMap;

  const linkNaver = document.getElementById('linkNaver');
  if (linkNaver) linkNaver.href = cfg.venue.naviLinks.naverMap;

  const linkTmap = document.getElementById('linkTmap');
  if (linkTmap) linkTmap.href = cfg.venue.naviLinks.tmap;

  // Render Accounts
  renderAccounts(cfg);

  // Render UI static labels
  applyStaticTranslations();
}

/**
 * 계좌 목록 렌더링
 */
function renderAccounts(cfg) {
  const isEn = (currentLanguage === 'en');
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.ko;
  const copyLabel = t.copyBtn;

  const groomAccountList = document.getElementById('groomAccountList');
  if (groomAccountList) {
    const groomLabel = isEn ? `Groom ${cfg.groom.englishName}` : `신랑 ${cfg.groom.name}`;
    const groomCopyMsg = isEn ? `Groom ${cfg.groom.englishName}'s account copied.` : `신랑 ${cfg.groom.name} 계좌번호가 복사되었습니다.`;
    let html = `
      <div class="account-card">
        <div class="account-info">
          <span class="account-owner">${groomLabel}</span>
          <span class="account-details">${cfg.groom.account.bank} ${cfg.groom.account.number}</span>
        </div>
        <div style="display: flex; gap: 6px; align-items: center;">
          <!-- <a href="https://qr.kakaopay.com" target="_blank" rel="noopener noreferrer" class="kakaopay-btn" title="${isEn ? 'KakaoPay' : '카카오페이 송금'}">
             <span>Pay</span>
           </a> --!>
          <button class="copy-btn" onclick="copyToClipboard('${cfg.groom.account.bank} ${cfg.groom.account.number}', '${groomCopyMsg.replace(/'/g, "\\'")}')">
            ${copyLabel}
          </button>
        </div>
      </div>
    `;

    cfg.groom.parentAccounts.forEach(acc => {
      const parentLabel = isEn ? `Groom's ${acc.relation === '아버지' ? 'Father' : 'Mother'} ${acc.name}` : `신랑측 ${acc.relation} ${acc.name}`;
      const parentCopyMsg = isEn ? `${acc.name}'s account copied.` : `${acc.relation} ${acc.name} 계좌번호가 복사되었습니다.`;
      html += `
        <div class="account-card">
          <div class="account-info">
            <span class="account-owner">${parentLabel}</span>
            <span class="account-details">${acc.bank} ${acc.number}</span>
          </div>
          <button class="copy-btn" onclick="copyToClipboard('${acc.bank} ${acc.number}', '${parentCopyMsg.replace(/'/g, "\\'")}')">
            ${copyLabel}
          </button>
        </div>
      `;
    });
    groomAccountList.innerHTML = html;
  }

  const brideAccountList = document.getElementById('brideAccountList');
  if (brideAccountList) {
    const brideLabel = isEn ? `Bride ${cfg.bride.englishName}` : `신부 ${cfg.bride.name}`;
    const brideCopyMsg = isEn ? `Bride ${cfg.bride.englishName}'s account copied.` : `신부 ${cfg.bride.name} 계좌번호가 복사되었습니다.`;
    let html = `
      <div class="account-card">
        <div class="account-info">
          <span class="account-owner">${brideLabel}</span>
          <span class="account-details">${cfg.bride.account.bank} ${cfg.bride.account.number}</span>
        </div>
        <div style="display: flex; gap: 6px; align-items: center;">
          <!-- <a href="https://qr.kakaopay.com" target="_blank" rel="noopener noreferrer" class="kakaopay-btn" title="${isEn ? 'KakaoPay' : '카카오페이 송금'}">
             <span>Pay</span>
           </a> --!>
          <button class="copy-btn" onclick="copyToClipboard('${cfg.bride.account.bank} ${cfg.bride.account.number}', '${brideCopyMsg.replace(/'/g, "\\'")}')">
            ${copyLabel}
          </button>
        </div>
      </div>
    `;

    cfg.bride.parentAccounts.forEach(acc => {
      const parentLabel = isEn ? `Bride's ${acc.relation === '아버지' ? 'Father' : 'Mother'} ${acc.name}` : `신부측 ${acc.relation} ${acc.name}`;
      const parentCopyMsg = isEn ? `${acc.name}'s account copied.` : `${acc.relation} ${acc.name} 계좌번호가 복사되었습니다.`;
      html += `
        <div class="account-card">
          <div class="account-info">
            <span class="account-owner">${parentLabel}</span>
            <span class="account-details">${acc.bank} ${acc.number}</span>
          </div>
          <button class="copy-btn" onclick="copyToClipboard('${acc.bank} ${acc.number}', '${parentCopyMsg.replace(/'/g, "\\'")}')">
            ${copyLabel}
          </button>
        </div>
      `;
    });
    brideAccountList.innerHTML = html;
  }
}

/**
 * 3. BGM 토글
 */
function initBgm() {
  const bgmBtn = document.getElementById('bgmBtn');
  if (!bgmBtn) return;

  const bgmSrc = 'assets/bgm.mp3';

  // 사용자가 화면 어디든 처음 터치/클릭했을 때 오디오가 아직 재생 전이면 자동 시작
  const startAudioOnFirstGesture = () => {
    if (window.weddingAudio && !window.weddingAudio.isPlaying) {
      window.weddingAudio.play(bgmSrc);
    }
    window.removeEventListener('click', startAudioOnFirstGesture);
    window.removeEventListener('touchend', startAudioOnFirstGesture);
  };

  window.addEventListener('click', startAudioOnFirstGesture, { once: true });
  window.addEventListener('touchend', startAudioOnFirstGesture, { once: true });

  bgmBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // 첫 제스처 리스너와 충돌 방지
    if (window.weddingAudio) {
      window.weddingAudio.toggle(bgmSrc);
    }
  });
}

/**
 * 4. D-Day 카운트다운 & 캘린더 생성
 */
function initCountdownAndCalendar() {
  const cfg = getConfig();
  if (!cfg) return;

  const targetDate = new Date(cfg.weddingDate.isoString);

  // 캘린더 헤더 렌더링 (요청: 2027.02 -> 2027.02.28 변경, 밑에 문구 삭제)
  const calHeaderMonth = document.getElementById('calYearMonth');
  if (calHeaderMonth) {
    calHeaderMonth.textContent = `${cfg.weddingDate.year}.${String(cfg.weddingDate.month).padStart(2, '0')}.${String(cfg.weddingDate.day).padStart(2, '0')}`;
  }

  // 달력 테이블 렌더링
  renderCalendarTable(cfg.weddingDate.year, cfg.weddingDate.month, cfg.weddingDate.day);

  // 실시간 카운트다운 업데이트
  function updateCountdown() {
    const now = new Date();
    const diff = targetDate - now;

    const daysEl = document.getElementById('countDays');
    const hoursEl = document.getElementById('countHours');
    const minsEl = document.getElementById('countMins');
    const secsEl = document.getElementById('countSecs');
    const bannerEl = document.getElementById('countdownBanner');

    if (diff > 0) {
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
      if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
      if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');

      if (bannerEl) {
        if (currentLanguage === 'en') {
          bannerEl.innerHTML = `<strong>${days} days</strong> left until ${cfg.groom.englishName} & ${cfg.bride.englishName}'s Wedding!`;
        } else {
          bannerEl.innerHTML = `${cfg.groom.name} & ${cfg.bride.name}의 결혼식이 <strong>${days}일</strong> 남았습니다.`;
        }
      }
    } else {
      if (daysEl) daysEl.textContent = '00';
      if (hoursEl) hoursEl.textContent = '00';
      if (minsEl) minsEl.textContent = '00';
      if (secsEl) secsEl.textContent = '00';
      if (bannerEl) {
        if (currentLanguage === 'en') {
          bannerEl.innerHTML = `Thank you so much for celebrating with us today!`;
        } else {
          bannerEl.innerHTML = `소중한 발걸음으로 축복해 주셔서 <strong>감사합니다.</strong>`;
        }
      }
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function renderCalendarTable(year, month, targetDay) {
  const calBody = document.getElementById('calendarBody');
  if (!calBody) return;

  const firstDay = new Date(year, month - 1, 1).getDay(); // 0: 일요일
  const lastDate = new Date(year, month, 0).getDate();

  let html = '<tr>';
  let dayCount = 0;

  // 첫째 주 빈칸
  for (let i = 0; i < firstDay; i++) {
    html += '<td class="empty"></td>';
    dayCount++;
  }

  // 날짜 채우기
  for (let d = 1; d <= lastDate; d++) {
    if (dayCount % 7 === 0 && dayCount !== 0) {
      html += '</tr><tr>';
    }

    const isSunday = (dayCount % 7 === 0);
    const isTarget = (d === targetDay);

    let classes = [];
    if (isSunday) classes.push('sunday');
    if (isTarget) classes.push('d-day-cell');

    const classStr = classes.length ? ` class="${classes.join(' ')}"` : '';
    html += `<td${classStr}><span>${d}</span></td>`;

    dayCount++;
  }

  // 마지막 주 빈칸
  while (dayCount % 7 !== 0) {
    html += '<td class="empty"></td>';
    dayCount++;
  }

  html += '</tr>';
  calBody.innerHTML = html;
}

/**
 * 5. 갤러리 (터치 슬라이더 & 모자이크 그리드 듀얼 뷰)
 */
let currentLightboxIdx = 0;
let currentSliderIdx = 0;

function initGallery() {
  const cfg = getConfig();
  if (!cfg || !cfg.gallery) return;

  const sliderContainer = document.getElementById('gallerySlides');
  const gridContainer = document.getElementById('galleryGrid');
  const counterEl = document.getElementById('gallerySliderCounter');
  const btnSlider = document.getElementById('btnGallerySlider');
  const btnGrid = document.getElementById('btnGalleryGrid');
  const sliderWrapper = document.getElementById('gallerySliderContainer');

  // 1. 슬라이더 렌더링
  if (sliderContainer) {
    sliderContainer.innerHTML = '';
    cfg.gallery.forEach((item, index) => {
      const slide = document.createElement('div');
      slide.className = `gallery-slide ${item.aspect === 'landscape' ? 'is-landscape' : ''}`;
      slide.innerHTML = `<img src="${item.opt}" alt="${item.alt}" loading="lazy" />`;
      slide.addEventListener('click', () => openLightbox(index));
      sliderContainer.appendChild(slide);
    });
  }

  // 2. 그리드 렌더링
  if (gridContainer) {
    gridContainer.innerHTML = '';
    cfg.gallery.forEach((item, index) => {
      const itemEl = document.createElement('div');
      itemEl.className = `gallery-item ${item.aspect === 'landscape' ? 'span-2' : ''}`;
      itemEl.innerHTML = `
        <img src="${item.opt}" alt="${item.alt}" loading="lazy" />
        <div class="gallery-item-overlay">
          <div class="gallery-zoom-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              <line x1="11" y1="8" x2="11" y2="14"></line>
              <line x1="8" y1="11" x2="14" y2="11"></line>
            </svg>
          </div>
        </div>
      `;
      itemEl.addEventListener('click', () => openLightbox(index));
      gridContainer.appendChild(itemEl);
    });
  }

  // 3. 슬라이더 이동 함수
  function goToSlide(idx) {
    currentSliderIdx = (idx + cfg.gallery.length) % cfg.gallery.length;
    if (sliderContainer) {
      sliderContainer.style.transform = `translateX(-${currentSliderIdx * 100}%)`;
    }
    if (counterEl) {
      counterEl.textContent = `${currentSliderIdx + 1} / ${cfg.gallery.length}`;
    }
  }

  // 슬라이더 좌우 버튼
  const prevBtn = document.getElementById('gallerySliderPrev');
  const nextBtn = document.getElementById('gallerySliderNext');
  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSliderIdx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSliderIdx + 1));

  // 슬라이더 터치 스와이프 제스처
  if (sliderWrapper) {
    let sStartX = 0;
    let sEndX = 0;

    sliderWrapper.addEventListener('touchstart', (e) => {
      sStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    sliderWrapper.addEventListener('touchend', (e) => {
      sEndX = e.changedTouches[0].screenX;
      const diff = sEndX - sStartX;
      if (Math.abs(diff) > 35) {
        if (diff > 0) goToSlide(currentSliderIdx - 1);
        else goToSlide(currentSliderIdx + 1);
      }
    }, { passive: true });
  }

  // 4. 모드 전환 버튼 (슬라이드 ↔ 그리드)
  if (btnSlider && btnGrid) {
    btnSlider.addEventListener('click', () => {
      btnSlider.classList.add('active');
      btnGrid.classList.remove('active');
      if (sliderWrapper) sliderWrapper.style.display = 'block';
      if (gridContainer) gridContainer.style.display = 'none';
    });

    btnGrid.addEventListener('click', () => {
      btnGrid.classList.add('active');
      btnSlider.classList.remove('active');
      if (sliderWrapper) sliderWrapper.style.display = 'none';
      if (gridContainer) gridContainer.style.display = 'grid';
    });
  }

  initLightboxControls();
}

/**
 * 풀스크린 라이트박스
 */
function openLightbox(index) {
  const cfg = getConfig();
  if (!cfg || !cfg.gallery[index]) return;

  currentLightboxIdx = index;
  const modal = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImg');
  const counter = document.getElementById('lightboxCounter');

  img.src = cfg.gallery[index].full || cfg.gallery[index].opt;
  counter.textContent = `${index + 1} / ${cfg.gallery.length}`;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const modal = document.getElementById('lightboxModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function prevLightbox() {
  const cfg = getConfig();
  currentLightboxIdx = (currentLightboxIdx - 1 + cfg.gallery.length) % cfg.gallery.length;
  openLightbox(currentLightboxIdx);
}

function nextLightbox() {
  const cfg = getConfig();
  currentLightboxIdx = (currentLightboxIdx + 1) % cfg.gallery.length;
  openLightbox(currentLightboxIdx);
}

function initLightboxControls() {
  const modal = document.getElementById('lightboxModal');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', prevLightbox);
  if (nextBtn) nextBtn.addEventListener('click', nextLightbox);

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('lightbox-content')) {
      closeLightbox();
    }
  });

  // 키보드 화살표
  window.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevLightbox();
    if (e.key === 'ArrowRight') nextLightbox();
  });

  // 터치 스와이프
  let touchStartX = 0;
  let touchEndX = 0;

  modal.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  modal.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) prevLightbox();
      else nextLightbox();
    }
  }, { passive: true });
}

/**
 * 6. 계좌 아코디언 토글
 */
function initAccordions() {
  const accordions = document.querySelectorAll('.accordion-header');
  accordions.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const body = item.querySelector('.accordion-body');
      const isOpen = item.classList.contains('open');

      if (isOpen) {
        body.style.maxHeight = '0';
        item.classList.remove('open');
      } else {
        body.style.maxHeight = body.scrollHeight + 'px';
        item.classList.add('open');
      }
    });
  });
}

/**
 * 7. 연락처 모달 (요청: 부모님 제외, 신랑 진경민 & 신부 박소현 연락처만 표시)
 */
function initContactModal() {
  const modal = document.getElementById('contactModal');
  const triggerBtn = document.getElementById('contactTriggerBtn');
  const closeBtn = document.getElementById('contactCloseBtn');
  const listContainer = document.getElementById('contactCardList');

  if (!modal || !triggerBtn || !listContainer) return;

  const cfg = getConfig();

  // 신랑 & 신부 두 사람만 렌더링
  let html = `
    <!-- 신랑 진경민 -->
    <div class="contact-card-row">
      <div class="contact-person-info">
        <span class="contact-role">신랑</span>
        <span class="contact-name">${cfg.groom.name}</span>
      </div>
      <div class="contact-actions">
        <a href="tel:${cfg.groom.phone}" class="contact-action-btn" title="전화걸기">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
        </a>
        <a href="sms:${cfg.groom.phone}" class="contact-action-btn" title="문자보내기">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        </a>
      </div>
    </div>

    <!-- 신부 박소현 -->
    <div class="contact-card-row">
      <div class="contact-person-info">
        <span class="contact-role">신부</span>
        <span class="contact-name">${cfg.bride.name}</span>
      </div>
      <div class="contact-actions">
        <a href="tel:${cfg.bride.phone}" class="contact-action-btn" title="전화걸기">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
        </a>
        <a href="sms:${cfg.bride.phone}" class="contact-action-btn" title="문자보내기">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        </a>
      </div>
    </div>
  `;

  listContainer.innerHTML = html;

  triggerBtn.addEventListener('click', () => {
    modal.classList.add('active');
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}

/**
 * 8. RSVP (참석 의사 전달)
 */
function initRsvp() {
  const form = document.getElementById('rsvpForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const side = form.querySelector('input[name="rsvpSide"]:checked')?.value || '신랑측';
    const attendance = form.querySelector('input[name="rsvpAttendance"]:checked')?.value || '참석';
    const name = document.getElementById('rsvpName').value.trim();
    const count = document.getElementById('rsvpCount').value;
    const meal = document.getElementById('rsvpMeal').value;
    const memo = document.getElementById('rsvpMemo').value.trim();

    if (!name) {
      showToast('성함을 입력해 주세요.');
      return;
    }

    const rsvpData = {
      side,
      attendance,
      name,
      count,
      meal,
      memo,
      date: new Date().toISOString()
    };

    // 로컬 스토리지에 저장
    const rsvpList = JSON.parse(localStorage.getItem('wedding_rsvp_list') || '[]');
    rsvpList.push(rsvpData);
    localStorage.setItem('wedding_rsvp_list', JSON.stringify(rsvpList));

    showToast('참석 정보가 성공적으로 전달되었습니다. 감사합니다!');
    form.reset();
  });
}

/**
 * 9. 방명록 (요청: 경민아 수진아 -> 경민아 소현아 수정)
 */
function initGuestbook() {
  const form = document.getElementById('guestbookForm');
  const listEl = document.getElementById('guestbookList');
  if (!form || !listEl) return;

  const defaultMessages = [
    {
      name: "김민재",
      content: "경민아 소현아 결혼 너무 축하해! 둘이 평생 행복하게 잘 살길 바라!",
      date: "2026.11.10"
    },
    {
      name: "이지원",
      content: "선남선녀 커플의 새로운 출발을 응원합니다. 식장에서 만나요!",
      date: "2026.11.12"
    }
  ];

  function getStoredMessages() {
    const stored = localStorage.getItem('wedding_guestbook');
    if (!stored) {
      localStorage.setItem('wedding_guestbook', JSON.stringify(defaultMessages));
      return defaultMessages;
    }
    return JSON.parse(stored);
  }

  function renderGuestbook() {
    const messages = getStoredMessages();
    listEl.innerHTML = '';

    messages.forEach(msg => {
      const item = document.createElement('div');
      item.className = 'guestbook-item';
      item.innerHTML = `
        <div class="guestbook-item-header">
          <span class="guestbook-name">${escapeHtml(msg.name)}</span>
          <span class="guestbook-date">${msg.date}</span>
        </div>
        <div class="guestbook-content">${escapeHtml(msg.content)}</div>
      `;
      listEl.appendChild(item);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('guestName');
    const contentInput = document.getElementById('guestContent');

    const name = nameInput.value.trim();
    const content = contentInput.value.trim();

    if (!name || !content) {
      showToast('이름과 축하 메시지를 모두 입력해 주세요.');
      return;
    }

    const today = new Date();
    const dateStr = `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getDate()).padStart(2, '0')}`;

    const newMsg = { name, content, date: dateStr };
    const messages = getStoredMessages();
    messages.unshift(newMsg);
    localStorage.setItem('wedding_guestbook', JSON.stringify(messages));

    renderGuestbook();
    nameInput.value = '';
    contentInput.value = '';
    showToast('소중한 축하 메시지가 등록되었습니다.');
  });

  renderGuestbook();
}

/**
 * 10. 공유하기 & 주소/계좌 복사
 */
function initShare() {
  const shareBtn = document.getElementById('shareKakaoBtn');
  const copyLinkBtn = document.getElementById('copyLinkBtn');
  const copyAddressBtn = document.getElementById('copyAddressBtn');

  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', () => {
      copyToClipboard(window.location.href, '청첩장 링크가 복사되었습니다.');
    });
  }

  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', () => {
      const cfg = getConfig();
      const addr = cfg ? cfg.venue.address : '';
      copyToClipboard(addr, '웨딩홀 주소가 복사되었습니다.');
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', async (e) => {
      if (e) e.preventDefault();
      const cfg = getConfig();
      if (!cfg) return;

      const isEn = (currentLanguage === 'en');
      const shareData = {
        title: isEn
          ? `${cfg.groom.englishName} & ${cfg.bride.englishName}'s Wedding Invitation`
          : `${cfg.groom.name} & ${cfg.bride.name}의 모바일 청첩장`,
        text: isEn
          ? `Please join us in celebrating our wedding.`
          : `저희 두 사람의 새로운 시작을 함께 축복해 주세요.`,
        url: window.location.href
      };

      // 안드로이드 / iOS / 웹 환경 Web Share 호환 처리
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          // 사용자가 공유창을 취소(AbortError)한 경우는 복사 토스트를 띄우지 않고 자연스럽게 닫힘
          if (err.name === 'AbortError') {
            return;
          }
          // 브라우저 권한이나 데이터 형식 이슈로 실패한 경우에만 아래 폴백으로 진행
        }
      }

      // Web Share를 지원하지 않거나 실패한 경우 (주로 PC 브라우저)
      const copyMsg = isEn
        ? 'Invitation link copied.'
        : '청첩장 링크가 복사되었습니다.';
      copyToClipboard(window.location.href, copyMsg);
    });
  }
}

/**
 * 클립보드 복사 헬퍼 함수
 */
window.copyToClipboard = function (text, successMsg = '복사되었습니다.') {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg);
    }).catch(() => {
      fallbackCopy(text, successMsg);
    });
  } else {
    fallbackCopy(text, successMsg);
  }
};

function fallbackCopy(text, successMsg) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch (err) {
    showToast('복사에 실패했습니다.');
  }
  document.body.removeChild(textarea);
}

/**
 * 토스트 메시지
 */
function showToast(message) {
  let toast = document.getElementById('toastMsg');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastMsg';
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  if (window.toastTimer) clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

/**
 * 11. 스크롤 Reveal 인터랙션
 */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  // 첫 화면 뷰포트에 이미 들어와 있는 요소들은 즉시 활성화
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 100) {
      el.classList.add('active');
    }
  });

  if (!('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px 50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

function escapeHtml(string) {
  const entityMap = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
    '/': '&#x2F;'
  };
  return String(string).replace(/[&<>"'\/]/g, s => entityMap[s]);
}

/**
 * 12. 프리미엄 실링 왁스 봉투 인트로 (무조건 개봉 후 입장)
 */
function initIntroEnvelope() {
  const overlay = document.getElementById('introEnvelope');
  const openBtn = document.getElementById('sealOpenBtn');
  if (!overlay) return;

  function handleOpenEnvelope(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (overlay.classList.contains('opened')) return;

    overlay.classList.add('opened');

    // 봉투 열릴 때 BGM 부드럽게 자동 시작 시도
    if (window.weddingAudio && !window.weddingAudio.isPlaying) {
      window.weddingAudio.play('assets/bgm.mp3');
    }
  }

  if (openBtn) {
    openBtn.addEventListener('click', handleOpenEnvelope);
    openBtn.addEventListener('touchend', handleOpenEnvelope);
  }

  // 실링 버튼 외에 봉투 카드 어디를 터치해도 자연스럽게 열리도록 보조
  const card = overlay.querySelector('.envelope-card');
  if (card) {
    card.addEventListener('click', handleOpenEnvelope);
    card.addEventListener('touchend', handleOpenEnvelope);
  }
}

/**
 * 13. 겨울 끝자락 ~ 봄맞이 꽃잎 / 눈꽃 캔버스 애니메이션 (살롱드레터 2번 변형)
 */
function initFallingPetals() {
  const canvas = document.getElementById('fallingCanvas');
  const toggleBtn = document.getElementById('petalToggleBtn');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationId = null;
  let isRunning = true;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // 2월 28일 계절감: 은은한 하얀 눈꽃 파티클 + 살랑이는 연분홍 벚꽃잎의 조화
  const particles = [];
  const particleCount = 28;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 4 + 2,
      speedY: Math.random() * 0.8 + 0.4,
      speedX: Math.sin(Math.random()) * 0.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      // 70%는 벚꽃잎, 30%는 반짝이는 하얀 눈송이
      isSnow: Math.random() < 0.3,
      alpha: Math.random() * 0.5 + 0.3
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.alpha;

      if (p.isSnow) {
        // 부드러운 눈송이
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(0, 0, p.radius * 0.7, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // 은은한 봄맞이 꽃잎
        ctx.fillStyle = '#F4D8DC';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.radius * 1.4, p.radius * 0.8, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      p.y += p.speedY;
      p.x += Math.sin(p.angle) * 0.4;
      p.angle += p.spin;

      if (p.y > canvas.height + 10) {
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
      if (p.x > canvas.width + 10) p.x = -10;
      if (p.x < -10) p.x = canvas.width + 10;
    });

    if (isRunning) {
      animationId = requestAnimationFrame(draw);
    }
  }

  animationId = requestAnimationFrame(draw);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isRunning = !isRunning;
      if (isRunning) {
        toggleBtn.classList.remove('off');
        animationId = requestAnimationFrame(draw);
      } else {
        toggleBtn.classList.add('off');
        cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    });
  }
}

/**
 * 14. 캘린더 일정 등록 (구글 캘린더 & 애플 캘린더 .ics)
 */
function initCalendarActions() {
  const btnGoogle = document.getElementById('btnGoogleCalendar');
  const btnIcs = document.getElementById('btnIcsCalendar');
  const cfg = getConfig();
  if (!cfg) return;

  const title = encodeURIComponent(`${cfg.groom.name} & ${cfg.bride.name} 결혼식`);
  const details = encodeURIComponent(`진경민 & 박소현의 결혼식에 초대합니다.\n장소: ${cfg.venue.name} ${cfg.venue.hall}\n주소: ${cfg.venue.address}`);
  const location = encodeURIComponent(`${cfg.venue.name} (${cfg.venue.address})`);

  // 2027.02.28 11:00 ~ 13:00 KST (UTC: 20270228T020000Z ~ 20270228T040000Z)
  const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20270228T020000Z/20270228T040000Z&details=${details}&location=${location}`;

  if (btnGoogle) {
    btnGoogle.href = gcalUrl;
  }

  if (btnIcs) {
    btnIcs.addEventListener('click', () => {
      const icsData = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Kyungmin & Sohyeon//Wedding//KO',
        'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        'DTSTART:20270228T020000Z',
        'DTEND:20270228T040000Z',
        `SUMMARY:${cfg.groom.name} & ${cfg.bride.name} 결혼식`,
        `DESCRIPTION:${cfg.venue.name} ${cfg.venue.hall}에서 열리는 결혼식입니다.`,
        `LOCATION:${cfg.venue.name} (${cfg.venue.address})`,
        'STATUS:CONFIRMED',
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.setAttribute('download', 'kyungmin-sohyeon-wedding.ics');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('캘린더 일정이 다운로드되었습니다.');
    });
  }
}

/**
 * 15. 예식일 이후 감사장 모드 자동 전환 (2027.02.28 13:00 이후)
 */
function initThankyouMode() {
  const banner = document.getElementById('thankyouBanner');
  if (!banner) return;

  const weddingEnd = new Date('2027-02-28T13:00:00+09:00');
  const now = new Date();

  if (now > weddingEnd) {
    banner.classList.add('active');
  }
}

/**
 * 16. 다국어 (KR / EN) 처리 기능 (/english 경로 접속 지원)
 */
let currentLanguage = 'ko';

function initLanguage() {
  // URL 경로가 /english 이거나 파일명이 english인 경우 영문 모드로 동작
  const path = window.location.pathname.toLowerCase();
  if (path.includes('/english') || path.endsWith('english') || path.endsWith('english.html')) {
    currentLanguage = 'en';
  } else {
    currentLanguage = 'ko';
  }

  document.documentElement.setAttribute('lang', currentLanguage);

  if (currentLanguage === 'en') {
    applyEnglishStructure();
  }
}

function applyEnglishStructure() {
  const familyTreeBox = document.getElementsByClassName('family-tree');
  const accountEl = document.getElementById('account');
  const venueSubEl = document.getElementById("venue-name-sub");

  if (accountEl) {
    accountEl.style.display = 'none';
  }
  if (venueSubEl) {
    venueSubEl.style.display = 'none';
  }
  if (familyTreeBox.length > 0) {
    familyTreeBox[0].style.display = 'none';
  }
}

const TRANSLATIONS = {
  ko: {
    // 씰링 모달
    envelopeHint: "실링을 터치하여 청첩장을 열어보세요",
    envelopeOpen: "OPEN",
    // 상단 네비
    bgmOn: "BGM ON",
    bgmOff: "BGM",
    // 히어로
    scroll: "SCROLL",
    // 모시는 글
    invitationTag: "INVITATION",
    invitationTitle: "소중한 분들을 초대합니다",
    contactBtn: "신랑 & 신부에게 연락하기",
    // 캘린더
    calendarTag: "CALENDAR",
    calendarTitle: "소중한 날, 함께해 주세요",
    days: "Days",
    hours: "Hours",
    mins: "Mins",
    secs: "Secs",
    googleCal: "📅 구글 캘린더 등록",
    icsCal: "🍏 애플/기기 캘린더 (.ics)",
    weatherTitle: "예식 당일 날씨 & 안내",
    weatherDesc: "2월 말 서초동의 맑고 온화한 초봄 날씨가 예상됩니다. 실내 연회장이 쾌적하게 준비되어 있습니다.",
    calDaysHeader: ["일", "월", "화", "수", "목", "금", "토"],
    // 갤러리
    gallerySlideBtn: "⇄ 슬라이드",
    galleryGridBtn: "⊞ 그리드",
    // 오시는 길
    locationTag: "LOCATION",
    locationTitle: "오시는 길",
    copyAddressBtn: "주소 복사",
    mapGuide: "아래 버튼을 눌러 원하시는 지도로 바로 길안내를 받으세요.",
    tSubwayTag: "지하철",
    tSubwayText: "<strong>3호선 남부터미널역 4번 출구</strong> (도보 2분)",
    tBusTag: "버스",
    tBusText: "<strong>남부터미널 / 서초동예술의전당</strong> 하차",
    tParkingTag: "주차",
    tParkingText: "<strong>맞은편 전용 주차타워</strong> (하객 2시간 무료 주차)",
    // 마음 전하실 곳
    accountTag: "ACCOUNT",
    accountTitle: "마음 전하실 곳",
    accountDesc: "참석이 어려우신 분들을 위해<br>축하의 마음을 전할 수 있는 계좌번호를 안내해 드립니다.",
    groomAccordion: "신랑측 계좌번호 확인하기",
    brideAccordion: "신부측 계좌번호 확인하기",
    copyBtn: "복사",
    // 참석 전달
    rsvpTag: "RSVP",
    rsvpTitle: "참석 여부 전달하기",
    rsvpDesc: "원활한 연회 및 예식 준비를 위해<br>참석 여부를 미리 알려주시면 감사하겠습니다.",
    rsvpOpenNew: "화면이 잘 보이지 않으시면 새 창으로 열기 ↗",
    // 공유
    shareTag: "SHARE",
    shareTitle: "모바일 청첩장 공유하기",
    shareKakao: "공유하기",
    shareCopyLink: "링크 복사",
    // 연락처 모달
    contactModalTitle: "축하 연락하기",
    groomRole: "신랑",
    brideRole: "신부",
    // 토스트
    copiedMsg: "복사되었습니다.",
    linkCopiedMsg: "청첩장 링크가 복사되었습니다.",
    addrCopiedMsg: "예식장 주소가 복사되었습니다.",
    icsDownloadedMsg: "캘린더 일정이 다운로드되었습니다.",
    // 감사장 배너
    thankyouTitle: "소중한 축복에 마음 깊이 감사드립니다",
    thankyouDesc: "저희 두 사람의 새로운 시작을 함께 축복해 주신 모든 분들의 따뜻한 마음을 평생 잊지 않고 행복하게 잘 살겠습니다.",
    // 지도 위 장소명
    mapPinLabel: "더화이트베일 4층 W홀"
  },
  en: {
    // 씰링 모달
    envelopeHint: "Tap the seal to open the wedding invitation",
    envelopeOpen: "OPEN",
    // 상단 네비
    bgmOn: "BGM ON",
    bgmOff: "BGM",
    // 히어로
    scroll: "SCROLL",
    // 모시는 글
    invitationTag: "",
    invitationTitle: "",
    contactBtn: "Contact Groom & Bride",
    // 캘린더
    calendarTag: "", // "CALENDAR",
    calendarTitle: "SAVE OUR SPECIAL DATE",
    days: "Days",
    hours: "Hours",
    mins: "Mins",
    secs: "Secs",
    googleCal: "📅 Add to Google Calendar",
    icsCal: "🍏 Apple / Device (.ics)",
    weatherTitle: "Weather & Venue Notice",
    weatherDesc: "Pleasant late-winter / early-spring weather expected in Seoul.",
    calDaysHeader: ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"],
    // 갤러리
    gallerySlideBtn: "⇄ Slides",
    galleryGridBtn: "⊞ Grid",
    // 오시는 길
    locationTag: "", // "Getting Here",
    locationTitle: "LOCATION",
    copyAddressBtn: "Copy Address",
    mapGuide: "Tap a button below to open directions in your map app.",
    tSubwayTag: "Subway",
    tSubwayText: "<strong>Line 3 Nambu Bus Terminal Station Exit 4</strong> (2 min walk)",
    tBusTag: "Bus",
    tBusText: "Get off at <strong>Nambu Bus Terminal / Seoul Arts Center</strong>",
    tParkingTag: "Parking",
    tParkingText: "<strong>Dedicated parking tower opposite the venue</strong> (2 hours free)",
    // 마음 전하실 곳
    accountTag: "ACCOUNT",
    accountTitle: "Send Congratulations",
    accountDesc: "For those unable to attend in person,<br>we share our account details with humble gratitude.",
    groomAccordion: "Groom's Family Account",
    brideAccordion: "Bride's Family Account",
    copyBtn: "Copy",
    // 참석 전달
    rsvpTag: "RSVP",
    rsvpTitle: "RSVP",
    rsvpDesc: "Please let us know if you can join us<br>so we may prepare the banquet with care.",
    rsvpOpenNew: "Open RSVP form in new tab ↗",
    // 공유
    shareTag: "SHARE",
    shareTitle: "Share Invitation",
    shareKakao: "Share",
    shareCopyLink: "Copy Link",
    // 연락처 모달
    contactModalTitle: "Contact Us",
    groomRole: "Groom",
    brideRole: "Bride",
    // 토스트
    copiedMsg: "Copied to clipboard.",
    linkCopiedMsg: "Invitation link copied.",
    addrCopiedMsg: "Venue address copied.",
    icsDownloadedMsg: "Calendar event downloaded.",
    // 감사장 배너
    thankyouTitle: "With Heartfelt Gratitude",
    thankyouDesc: "We will forever cherish the warmth and love you shared as we begin our journey together.",
    // 지도 위 장소명
    mapPinLabel: "The White Veil 4F W Hall"
  }
};

function applyStaticTranslations() {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.ko;

  // 씰링 모달
  const envHint = document.querySelector('.envelope-hint');
  if (envHint) envHint.textContent = t.envelopeHint;

  // 섹션 태그 및 타이틀
  const greetingSec = document.getElementById('greeting');
  if (greetingSec) {
    const tag = greetingSec.querySelector('.section-tag');
    const title = greetingSec.querySelector('.section-title');
    if (tag) tag.textContent = t.invitationTag;
    if (title) title.textContent = t.invitationTitle;
  }

  const contactTriggerBtn = document.getElementById('contactTriggerBtn');
  if (contactTriggerBtn) {
    contactTriggerBtn.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
      </svg>
      ${t.contactBtn}
    `;
  }

  // 캘린더 섹션
  const calSec = document.getElementById('calendar');
  if (calSec) {
    const tag = calSec.querySelector('.section-tag');
    const title = calSec.querySelector('.section-title');
    if (tag) tag.textContent = t.calendarTag;
    if (title) title.textContent = t.calendarTitle;
  }

  const thList = document.querySelectorAll('.calendar-table thead th');
  if (thList.length === 7) {
    t.calDaysHeader.forEach((dayStr, idx) => {
      thList[idx].textContent = dayStr;
    });
  }

  const countItems = document.querySelectorAll('.countdown-item .count-label');
  if (countItems.length === 4) {
    countItems[0].textContent = t.days;
    countItems[1].textContent = t.hours;
    countItems[2].textContent = t.mins;
    countItems[3].textContent = t.secs;
  }

  const btnGcal = document.getElementById('btnGoogleCalendar');
  if (btnGcal) btnGcal.querySelector('span').textContent = t.googleCal;

  const btnIcs = document.getElementById('btnIcsCalendar');
  if (btnIcs) btnIcs.querySelector('span').textContent = t.icsCal;

  const weatherCard = document.querySelector('.weather-content');
  if (weatherCard) {
    const h5 = weatherCard.querySelector('h5');
    const p = weatherCard.querySelector('p');
    if (h5) h5.textContent = t.weatherTitle;
    if (p) p.textContent = t.weatherDesc;
  }

  // 갤러리 모드 버튼
  const btnSlide = document.getElementById('btnGallerySlider');
  if (btnSlide) btnSlide.querySelector('span').textContent = t.gallerySlideBtn;
  const btnGrid = document.getElementById('btnGalleryGrid');
  if (btnGrid) btnGrid.querySelector('span').textContent = t.galleryGridBtn;

  // 오시는 길
  const locSec = document.getElementById('location');
  if (locSec) {
    const tag = locSec.querySelector('.section-tag');
    const title = locSec.querySelector('.section-title');
    if (tag) tag.textContent = t.locationTag;
    if (title) title.textContent = t.locationTitle;
  }

  const copyAddrBtn = document.getElementById('copyAddressBtn');
  if (copyAddrBtn) {
    copyAddrBtn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
      </svg>
      ${t.copyAddressBtn}
    `;
  }

  const mapGuideP = document.querySelector('.map-embed-overlay p:last-child');
  if (mapGuideP) mapGuideP.textContent = t.mapGuide;

  const tItems = document.querySelectorAll('.transport-item-slim');
  if (tItems.length >= 3) {
    tItems[0].querySelector('.transport-tag').textContent = t.tSubwayTag;
    tItems[0].querySelector('.transport-text').innerHTML = t.tSubwayText;

    tItems[1].querySelector('.transport-tag').textContent = t.tBusTag;
    tItems[1].querySelector('.transport-text').innerHTML = t.tBusText;

    tItems[2].querySelector('.transport-tag').textContent = t.tParkingTag;
    tItems[2].querySelector('.transport-text').innerHTML = t.tParkingText;
  }

  // 마음 전하실 곳
  const accSec = document.getElementById('account');
  if (accSec) {
    const tag = accSec.querySelector('.section-tag');
    const title = accSec.querySelector('.section-title');
    if (tag) tag.textContent = t.accountTag;
    if (title) title.textContent = t.accountTitle;
  }

  const accDesc = document.querySelector('.account-desc');
  if (accDesc) accDesc.innerHTML = t.accountDesc;

  const accHeaders = document.querySelectorAll('.accordion-header .accordion-title');
  if (accHeaders.length >= 2) {
    accHeaders[0].textContent = t.groomAccordion;
    accHeaders[1].textContent = t.brideAccordion;
  }

  // RSVP
  const rsvpSec = document.getElementById('rsvp');
  if (rsvpSec) {
    const tag = rsvpSec.querySelector('.section-tag');
    const title = rsvpSec.querySelector('.section-title');
    if (tag) tag.textContent = t.rsvpTag;
    if (title) title.textContent = t.rsvpTitle;
  }

  const rsvpDesc = document.querySelector('.rsvp-desc');
  if (rsvpDesc) rsvpDesc.innerHTML = t.rsvpDesc;

  const rsvpOpenA = document.querySelector('.rsvp-card div a');
  if (rsvpOpenA) rsvpOpenA.textContent = t.rsvpOpenNew;

  if (currentLanguage === 'en') {
    const rsvpForm = document.getElementById('rsvpForm');
    if (rsvpForm) {
      const attendanceLabel = rsvpForm.querySelector(':scope > .form-label');
      if (attendanceLabel) attendanceLabel.textContent = 'Are you able to attend?';

      const radioLabels = rsvpForm.querySelectorAll('.radio-btn-label');
      radioLabels.forEach((label) => {
        const input = label.querySelector('input[name="rsvpAttendance"]');
        if (!input) return;
        const textNode = Array.from(label.childNodes).find((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
        const targetText = input.value.includes('Yes')
          ? ' Available to attend'
          : ' Congratulations in spirit (unable to attend)';
        if (textNode) {
          textNode.textContent = targetText;
        }
      });

      const nameLabel = rsvpForm.querySelector('label[for="rsvpName"]');
      if (nameLabel) nameLabel.textContent = 'What is your name?';
      const nameInput = document.getElementById('rsvpName');
      if (nameInput) nameInput.placeholder = 'Please enter the names of the attendees.';

      const countLabel = rsvpForm.querySelector('label[for="rsvpCount"]');
      if (countLabel) countLabel.textContent = 'The number of guests including you';
      const countSelect = document.getElementById('rsvpCount');
      if (countSelect) {
        const opt1 = countSelect.querySelector('option[value="1"]');
        if (opt1) opt1.textContent = '1 (Only you)';
        const opt4 = countSelect.querySelector('option[value*="4"]');
        if (opt4) opt4.textContent = '4 or more';
      }

      const mealLabel = rsvpForm.querySelector('label[for="rsvpMeal"]');
      if (mealLabel) mealLabel.textContent = 'Will you be joining us for lunch?';
      const mealSelect = document.getElementById('rsvpMeal');
      if (mealSelect) {
        const optYes = mealSelect.querySelector('option[value*="Yes"]');
        if (optYes) optYes.textContent = 'Yes';
        const optNo = mealSelect.querySelector('option[value*="No"]');
        if (optNo) optNo.textContent = 'No';
        const optTbd = mealSelect.querySelector('option[value*="TBD"]');
        if (optTbd) optTbd.textContent = 'TBD';
      }

      const memoLabel = rsvpForm.querySelector('label[for="rsvpMemo"]');
      if (memoLabel) memoLabel.textContent = 'Note to the host (Optional)';
      const memoInput = document.getElementById('rsvpMemo');
      if (memoInput) memoInput.placeholder = 'Please leave a message for the bride and groom or any other notes.';

      const submitBtn = rsvpForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.textContent = 'Confirming attendance';
    }
  }

  // 공유
  const shareSec = document.getElementById('share');
  if (shareSec) {
    const tag = shareSec.querySelector('.section-tag');
    const title = shareSec.querySelector('h3');
    if (tag) tag.textContent = t.shareTag;
    if (title) title.textContent = t.shareTitle;
  }

  const shareKakao = document.getElementById('shareKakaoBtn');
  if (shareKakao) {
    shareKakao.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3C6.48 3 2 6.58 2 11c0 2.87 1.86 5.39 4.67 6.72l-.96 3.56a.5.5 0 0 0 .73.54l4.24-2.82c.43.04.87.06 1.32.06 5.52 0 10-3.58 10-8s-4.48-8-10-8z"/>
      </svg>
      ${t.shareKakao}
    `;
  }

  const copyLinkBtn = document.getElementById('copyLinkBtn');
  if (copyLinkBtn) {
    copyLinkBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
      </svg>
      ${t.shareCopyLink}
    `;
  }

  // 연락처 모달 헤더
  const contactModalTitle = document.querySelector('.modal-sheet-title');
  if (contactModalTitle) contactModalTitle.textContent = t.contactModalTitle;
  const contactRoles = document.querySelectorAll('.contact-role');
  if (contactRoles.length >= 2) {
    contactRoles[0].textContent = t.groomRole;
    contactRoles[1].textContent = t.brideRole;
  }

  // 감사장 배너
  const thankyouBanner = document.getElementById('thankyouBanner');
  if (thankyouBanner) {
    const h4 = thankyouBanner.querySelector('h4');
    const p = thankyouBanner.querySelector('p');
    if (h4) h4.textContent = t.thankyouTitle;
    if (p) p.textContent = t.thankyouDesc;
  }

  // 지도 위 장소명
  const mapPinLabel = document.querySelector('.map-embed-overlay p:first-child');
  if (mapPinLabel) mapPinLabel.textContent = t.mapPinLabel;
}

function updateCountdownTextOnly() {
  const cfg = getConfig();
  if (!cfg) return;
  const targetDate = new Date(cfg.weddingDate.isoString);
  const now = new Date();
  const diff = targetDate - now;
  const bannerEl = document.getElementById('countdownBanner');
  if (!bannerEl) return;

  if (diff > 0) {
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (currentLanguage === 'en') {
      bannerEl.innerHTML = `<strong>${days} days</strong> left until ${cfg.groom.englishName} & ${cfg.bride.englishName}'s Wedding!`;
    } else {
      bannerEl.innerHTML = `${cfg.groom.name} & ${cfg.bride.name}의 결혼식이 <strong>${days}일</strong> 남았습니다.`;
    }
  } else {
    if (currentLanguage === 'en') {
      bannerEl.innerHTML = `Thank you so much for celebrating with us today!`;
    } else {
      bannerEl.innerHTML = `소중한 발걸음으로 축복해 주셔서 <strong>감사합니다.</strong>`;
    }
  }
}


const RSVP_FORM_URL =
  "https://docs.google.com/forms/d/1gkoix-sYNahkL5h-VgjDD9INf8h60voor0fOLe7PQXU/formResponse";

// Google Forms 질문별 entry ID
const RSVP_ENTRIES = {
  attendance: "entry.877086558",
  name: "entry.1498135098",
  count: "entry.1424661284",
  meal: "entry.859754816",
  memo: "entry.2606285"
};

const form = document.getElementById("rsvpForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!form.reportValidity()) return;

  const submitButton = form.querySelector(
    'button[type="submit"]'
  );

  const originalText = submitButton.textContent;

  // 입력값 수집 (Google Forms는 application/x-www-form-urlencoded 형식 사용)
  const data = new URLSearchParams();

  data.append(
    RSVP_ENTRIES.attendance,
    form.querySelector('[name="rsvpAttendance"]:checked').value
  );

  data.append(
    RSVP_ENTRIES.name,
    document.getElementById("rsvpName").value.trim()
  );

  data.append(
    RSVP_ENTRIES.count,
    document.getElementById("rsvpCount").value
  );

  data.append(
    RSVP_ENTRIES.meal,
    document.getElementById("rsvpMeal").value
  );

  data.append(
    RSVP_ENTRIES.memo,
    document.getElementById("rsvpMemo").value.trim()
  );

  data.append("fvv", "1");
  data.append("draftResponse", "[]");
  data.append("pageHistory", "0");

  const isEn = currentLanguage === 'en';

  // 중복 클릭 방지
  submitButton.disabled = true;
  submitButton.textContent = isEn ? "Submitting..." : "전달 중...";

  try {
    // Google Forms에 제출
    await fetch(RSVP_FORM_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
      },
      body: data.toString()
    });

    // 완료 화면
    const rsvpDesc = document.querySelector(".rsvp-desc");
    if (rsvpDesc) rsvpDesc.style.display = "none";

    form.innerHTML = isEn
      ? `
      <div class="rsvp-success">
        <div style="font-size: 32px; margin-bottom: 16px;">
          ♡
        </div>
        <h3>Thank You!</h3>
        <p>
          Thank you for your thoughtful response.<br>
          We look forward to seeing you on our wedding day.
        </p>
      </div>
    `
      : `
      <div class="rsvp-success">
        <div style="font-size: 32px; margin-bottom: 16px;">
          ♡
        </div>
        <h3>Thank You!</h3>
        <p>
          소중한 응답을 보내주셔서 감사합니다.<br>
          결혼식 날 뵙겠습니다.
        </p>
      </div>
    `;

  } catch (error) {
    submitButton.disabled = false;
    submitButton.textContent = originalText;

    alert(isEn ? "Something went wrong while submitting. Please try again." : "전송 중 문제가 발생했습니다. 다시 시도해 주세요.");
  }
});