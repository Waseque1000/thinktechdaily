/**
 * Think Tech Daily — Search Overlay & Live Article Filtering
 */
(function (global) {
  'use strict';

  function initSearchModal() {
    var modal = document.getElementById('search-modal');
    if (!modal || !global.THINK_TECH_DATA) return;

    var openButtons = document.querySelectorAll('[data-search-open]');
    var closeButtons = modal.querySelectorAll('[data-search-close]');
    var input = document.getElementById('search-modal-input');
    var resultsEl = document.getElementById('search-results-list');
    var statusEl = document.getElementById('search-results-status');
    var articles = global.THINK_TECH_DATA.articles;
    var helpers = global.THINK_TECH_DATA.helpers;

    function renderResults(query) {
      if (!articles.length) {
        statusEl.textContent = '0 articles available';
        resultsEl.innerHTML =
          '<div class="search-empty">' +
            '<p>No articles have been published yet.</p>' +
          '</div>';
        return;
      }

      var trimmed = String(query || '').trim().toLowerCase();
      var matches = articles.filter(function (article) {
        if (!trimmed) return true;
        var authorName = (article.author && article.author.name) || '';
        var haystack = [
          article.title,
          article.subtitle,
          article.excerpt,
          article.categoryLabel,
          authorName,
          (article.tags || []).join(' ')
        ].join(' ').toLowerCase();
        return haystack.indexOf(trimmed) !== -1;
      });

      if (!trimmed) {
        statusEl.textContent = 'Recent Articles (' + matches.slice(0, 6).length + ' shown)';
      } else {
        statusEl.textContent = matches.length + ' result' + (matches.length === 1 ? '' : 's') + ' for “' + query.trim() + '”';
      }

      if (matches.length === 0) {
        resultsEl.innerHTML =
          '<div class="search-empty">' +
            '<p>No articles matched your search query.</p>' +
          '</div>';
        return;
      }

      resultsEl.innerHTML = matches.slice(0, 8).map(function (article) {
        return (
          '<a class="search-result-item" href="' + helpers.articleUrl(article.slug) + '">' +
            '<img src="' + helpers.escapeHtml(helpers.imageUrl(article.image)) + '" alt="' + helpers.escapeHtml(article.imageAlt || article.title) + '">' +
            '<div>' +
              '<div class="search-result-item__meta">' +
                '<span class="search-result-item__cat">' + helpers.escapeHtml(article.categoryLabel) + '</span>' +
                '<span>•</span>' +
                '<span>' + helpers.escapeHtml(article.readingTime) + '</span>' +
                '<span>•</span>' +
                '<span>' + helpers.escapeHtml(article.displayDate) + '</span>' +
              '</div>' +
              '<div class="search-result-item__title">' + helpers.escapeHtml(article.title) + '</div>' +
            '</div>' +
          '</a>'
        );
      }).join('');
    }

    function openModal() {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      renderResults(input ? input.value : '');
      if (input) {
        setTimeout(function () {
          input.focus();
          input.select();
        }, 20);
      }
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    openButtons.forEach(function (btn) {
      btn.addEventListener('click', openModal);
    });

    closeButtons.forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    if (input) {
      input.addEventListener('input', function () {
        renderResults(input.value);
      });
    }

    document.addEventListener('keydown', function (e) {
      var isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
      var isSlash = e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);

      if (isCmdK || isSlash) {
        e.preventDefault();
        openModal();
      } else if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initSearchModal);
})(window);
