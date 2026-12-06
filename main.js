/**
 * 慢焙小室 Slow Bake Studio - 全站互動及 GTM dataLayer 追蹤腳本
 */
(function () {
  'use strict';

  // 確保 GTM dataLayer 已初始化
  window.dataLayer = window.dataLayer || [];

  // 1. 手機版選單開關
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // 點擊連結後自動收起選單
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. 產品頁分類篩選 (products.html)
  var filterButtons = document.querySelectorAll('.filter-btn');
  var productCards = document.querySelectorAll('.product-card[data-category]');

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-filter');

        filterButtons.forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        productCards.forEach(function (card) {
          var category = card.getAttribute('data-category');
          if (selected === 'all' || category === selected) {
            card.classList.remove('is-hidden');
          } else {
            card.classList.add('is-hidden');
          }
        });
      });
    });
  }

  // 3. WhatsApp 落單連結追蹤 (GTM -> GA4: whatsapp_click)
  var whatsappLinks = document.querySelectorAll('a[href*="wa.me"], [data-whatsapp]');

  whatsappLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      var cakeName = link.getAttribute('data-cake-name') || '一般查詢';
      var cakePrice = link.getAttribute('data-cake-price') || '';
      var clickLocation = link.getAttribute('data-whatsapp-location') || 'page_link';

      window.dataLayer.push({
        event: 'whatsapp_click',
        cake_name: cakeName,
        cake_price: cakePrice,
        click_location: clickLocation,
        page_path: window.location.pathname,
        page_title: document.title
      });
    });
  });
})();
