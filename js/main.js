/**
 * Think Tech Daily — Core UI, Empty States, Article Reader & Forms
 */
(function (global) {
  'use strict';

  function refreshIcons() {
    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      global.lucide.createIcons();
    }
  }

  function renderEmptyPanel(title, description, actionHtml) {
    return (
      '<div class="editorial-panel" style="grid-column: 1 / -1; text-align: center; padding: 44px 28px;">' +
        '<h3 style="font-size: 1.2rem; margin-bottom: 8px;">' + title + '</h3>' +
        '<p style="color: var(--color-text-secondary); max-width: 520px; margin: 0 auto;">' + description + '</p>' +
        (actionHtml ? '<div style="margin-top: 20px;">' + actionHtml + '</div>' : '') +
      '</div>'
    );
  }

  function initHeaderAndScroll() {
    var header = document.getElementById('site-header');
    var backToTop = document.getElementById('back-to-top');
    var menuBtn = document.getElementById('mobile-menu-btn');
    var mobileNav = document.getElementById('mobile-nav');
    var editionDate = document.getElementById('edition-date');

    if (editionDate) {
      try {
        editionDate.textContent = new Intl.DateTimeFormat('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric'
        }).format(new Date());
      } catch (err) {
        editionDate.textContent = new Date().toDateString();
      }
    }

    function handleScroll() {
      var y = global.scrollY || document.documentElement.scrollTop;
      if (header) {
        header.classList.toggle('is-scrolled', y > 10);
      }
      if (backToTop) {
        backToTop.classList.toggle('is-visible', y > 420);
      }
    }

    global.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        global.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', function () {
        var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', String(!expanded));
        mobileNav.classList.toggle('is-open', !expanded);
      });

      mobileNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          menuBtn.setAttribute('aria-expanded', 'false');
          mobileNav.classList.remove('is-open');
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
          menuBtn.setAttribute('aria-expanded', 'false');
          mobileNav.classList.remove('is-open');
        }
      });
    }
  }

  function initNewsletterForms() {
    var forms = document.querySelectorAll('[data-newsletter-form]');
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    forms.forEach(function (form) {
      var input = form.querySelector('input[type="email"]');
      var feedback = form.querySelector('[data-newsletter-feedback]');

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!input || !feedback) return;

        var email = input.value.trim();
        input.classList.remove('is-invalid');
        feedback.classList.remove('is-success', 'is-error');

        if (!email || !emailPattern.test(email)) {
          input.classList.add('is-invalid');
          feedback.textContent = 'Please enter a valid email address.';
          feedback.classList.add('is-error');
          input.focus();
          return;
        }

        try {
          global.localStorage.setItem('ttd_newsletter_email', email);
        } catch (err) {
          /* ignore storage restrictions */
        }

        feedback.textContent = 'Subscribed! ' + email + ' has been registered for the newsletter.';
        feedback.classList.add('is-success');
        input.value = '';
      });

      if (input) {
        input.addEventListener('input', function () {
          input.classList.remove('is-invalid');
          if (feedback && feedback.classList.contains('is-error')) {
            feedback.classList.remove('is-error');
            feedback.textContent = '';
          }
        });
      }
    });
  }

  function renderHomePage() {
    var heroContainer = document.getElementById('hero-grid');
    if (!heroContainer || !global.THINK_TECH_DATA) return;

    var data = global.THINK_TECH_DATA;
    var articles = data.articles;
    var categories = data.categories;
    var helpers = data.helpers;

    // 1. Hero Section
    if (!articles.length) {
      heroContainer.innerHTML = renderEmptyPanel(
        'No Featured Articles Yet',
        'Publish articles in js/articles.js or connect your content feed to populate the hero edition.',
        '<a class="btn btn--secondary" href="category.html">Browse Categories</a>'
      );
    } else {
      var mainArticle = articles.find(function (a) { return a.heroRole === 'main'; }) || articles[0];
      var secondaryArticles = articles
        .filter(function (a) { return a.slug !== mainArticle.slug; })
        .slice(0, 2);

      var secondaryHtml = secondaryArticles.length
        ? '<div class="hero-secondary">' +
            secondaryArticles.map(function (item) {
              var authorName = (item.author && item.author.name) || 'Editorial Desk';
              return (
                '<article class="hero-subcard">' +
                  '<a class="hero-subcard__media" href="' + helpers.articleUrl(item.slug) + '">' +
                    '<img src="' + helpers.escapeHtml(item.image) + '" alt="' + helpers.escapeHtml(item.imageAlt || item.title) + '" referrerpolicy="no-referrer">' +
                  '</a>' +
                  '<div class="hero-subcard__body">' +
                    '<div class="hero-subcard__top">' +
                      '<a class="badge" href="' + helpers.categoryUrl(item.category) + '">' + helpers.escapeHtml(item.categoryLabel) + '</a>' +
                      '<span class="reading-time"><i data-lucide="clock" aria-hidden="true"></i>' + helpers.escapeHtml(item.readingTime) + '</span>' +
                    '</div>' +
                    '<h2 class="hero-subcard__title">' +
                      '<a href="' + helpers.articleUrl(item.slug) + '">' + helpers.escapeHtml(item.title) + '</a>' +
                    '</h2>' +
                    '<p class="hero-subcard__desc">' + helpers.escapeHtml(item.excerpt) + '</p>' +
                    '<div class="hero-subcard__footer">' +
                      '<span>By <strong>' + helpers.escapeHtml(authorName) + '</strong></span>' +
                      '<span>' + helpers.escapeHtml(item.displayDate) + '</span>' +
                    '</div>' +
                  '</div>' +
                '</article>'
              );
            }).join('') +
          '</div>'
        : '';

      var mainAuthor = (mainArticle.author && mainArticle.author.name) || 'Editorial Desk';
      heroContainer.innerHTML =
        '<article class="hero-featured">' +
          '<a class="hero-featured__media" href="' + helpers.articleUrl(mainArticle.slug) + '">' +
            '<img src="' + helpers.escapeHtml(mainArticle.image) + '" alt="' + helpers.escapeHtml(mainArticle.imageAlt || mainArticle.title) + '" referrerpolicy="no-referrer">' +
          '</a>' +
          '<div class="hero-featured__body">' +
            '<div class="hero-featured__meta-top">' +
              '<a class="badge" href="' + helpers.categoryUrl(mainArticle.category) + '">' + helpers.escapeHtml(mainArticle.categoryLabel) + '</a>' +
              '<span class="reading-time"><i data-lucide="clock" aria-hidden="true"></i>' + helpers.escapeHtml(mainArticle.readingTime) + '</span>' +
            '</div>' +
            '<h2 class="hero-featured__title">' +
              '<a href="' + helpers.articleUrl(mainArticle.slug) + '">' + helpers.escapeHtml(mainArticle.title) + '</a>' +
            '</h2>' +
            '<p class="hero-featured__desc">' + helpers.escapeHtml(mainArticle.subtitle || mainArticle.excerpt) + '</p>' +
            '<div class="hero-featured__footer">' +
              '<div class="author-inline">' +
                '<span class="author-avatar" aria-hidden="true">' + helpers.escapeHtml(helpers.getInitials(mainAuthor)) + '</span>' +
                '<div class="author-meta">' +
                  '<span class="author-name">' + helpers.escapeHtml(mainAuthor) + '</span>' +
                  '<span class="publish-date">' + helpers.escapeHtml(mainArticle.displayDate) + '</span>' +
                '</div>' +
              '</div>' +
              '<a class="btn btn--primary" href="' + helpers.articleUrl(mainArticle.slug) + '">Read Article <i data-lucide="arrow-right" aria-hidden="true"></i></a>' +
            '</div>' +
          '</div>' +
        '</article>' +
        secondaryHtml;
    }

    // 2. Trending Articles
    var trendingGrid = document.getElementById('trending-grid');
    if (trendingGrid) {
      var trendingArticles = articles
        .filter(function (a) { return typeof a.trendingRank === 'number'; })
        .sort(function (a, b) { return a.trendingRank - b.trendingRank; })
        .slice(0, 4);

      if (!trendingArticles.length) {
        trendingGrid.innerHTML = renderEmptyPanel(
          'No Trending Articles Yet',
          'Trending stories will appear here once articles are published.'
        );
      } else {
        trendingGrid.innerHTML = trendingArticles.map(function (item, idx) {
          return (
            '<article class="trending-card">' +
              '<a class="trending-card__media" href="' + helpers.articleUrl(item.slug) + '">' +
                '<img src="' + helpers.escapeHtml(item.image) + '" alt="' + helpers.escapeHtml(item.imageAlt || item.title) + '" loading="lazy" referrerpolicy="no-referrer">' +
                '<span class="trending-card__rank"><i data-lucide="trending-up" aria-hidden="true"></i> #' + (idx + 1) + '</span>' +
              '</a>' +
              '<div class="trending-card__body">' +
                '<div class="trending-card__meta-top">' +
                  '<span class="badge badge--trending">Trending</span>' +
                  '<a class="badge" href="' + helpers.categoryUrl(item.category) + '">' + helpers.escapeHtml(item.categoryLabel) + '</a>' +
                '</div>' +
                '<h3 class="trending-card__title">' +
                  '<a href="' + helpers.articleUrl(item.slug) + '">' + helpers.escapeHtml(item.title) + '</a>' +
                '</h3>' +
                '<div class="trending-card__footer">' +
                  '<span class="reading-time"><i data-lucide="clock" aria-hidden="true"></i>' + helpers.escapeHtml(item.readingTime) + '</span>' +
                  '<span>' + helpers.escapeHtml(item.displayDate) + '</span>' +
                '</div>' +
              '</div>' +
            '</article>'
          );
        }).join('');
      }
    }

    // 3. Latest Articles + Category Filter + Load More
    var latestGrid = document.getElementById('latest-articles-grid');
    var filterBar = document.getElementById('latest-filter-bar');
    var loadMoreBtn = document.getElementById('load-more-btn');
    var loadMoreStatus = document.getElementById('load-more-status');
    var activeFilter = 'all';
    var visibleCount = 6;

    function getFilteredLatest() {
      if (activeFilter === 'all') return articles;
      return articles.filter(function (a) { return a.category === activeFilter; });
    }

    function updateLatestGrid() {
      if (!latestGrid) return;
      var filtered = getFilteredLatest();
      var slice = filtered.slice(0, visibleCount);

      if (!slice.length) {
        latestGrid.innerHTML = renderEmptyPanel(
          'No Articles Published Yet',
          'Stories added for this topic will appear here automatically.'
        );
      } else {
        latestGrid.innerHTML = slice.map(helpers.renderArticleCard).join('');
      }

      if (loadMoreBtn && loadMoreStatus) {
        var remaining = Math.max(0, filtered.length - slice.length);
        loadMoreStatus.textContent = filtered.length
          ? 'Showing ' + slice.length + ' of ' + filtered.length + ' articles'
          : '0 articles available';
        if (remaining === 0) {
          loadMoreBtn.style.display = 'none';
        } else {
          loadMoreBtn.style.display = 'inline-flex';
          loadMoreBtn.innerHTML = 'Load More Articles (' + remaining + ' remaining) <i data-lucide="chevron-down" aria-hidden="true"></i>';
        }
      }
      refreshIcons();
    }

    if (filterBar) {
      filterBar.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-filter-cat]');
        if (!btn) return;
        activeFilter = btn.getAttribute('data-filter-cat');
        visibleCount = 6;
        filterBar.querySelectorAll('.filter-pill').forEach(function (pill) {
          pill.classList.toggle('is-active', pill === btn);
        });
        updateLatestGrid();
      });
    }

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', function () {
        visibleCount += 3;
        updateLatestGrid();
      });
    }

    updateLatestGrid();

    // 4. Explore Categories
    var categoriesGrid = document.getElementById('explore-categories-grid');
    if (categoriesGrid) {
      var exploreIds = [
        'artificial-intelligence',
        'software',
        'gadgets',
        'cybersecurity',
        'web-development',
        'future-technology'
      ];
      var exploreCats = exploreIds
        .map(function (id) { return categories.find(function (c) { return c.id === id; }); })
        .filter(Boolean);

      categoriesGrid.innerHTML = exploreCats.map(function (cat) {
        var count = helpers.getCategoryCount(cat.id);
        return (
          '<a class="category-card" href="' + helpers.categoryUrl(cat.id) + '">' +
            '<div class="category-card__top">' +
              '<span class="category-card__icon"><i data-lucide="' + helpers.escapeHtml(cat.icon) + '" aria-hidden="true"></i></span>' +
              '<span class="category-card__count">' + count + ' article' + (count === 1 ? '' : 's') + '</span>' +
            '</div>' +
            '<h3 class="category-card__title">' + helpers.escapeHtml(cat.name) + '</h3>' +
            '<p class="category-card__desc">' + helpers.escapeHtml(cat.description) + '</p>' +
            '<span class="category-card__cta">Explore topic <i data-lucide="arrow-right" aria-hidden="true"></i></span>' +
          '</a>'
        );
      }).join('');
    }

    // 5. Popular Articles
    var popularLayout = document.getElementById('popular-layout');
    if (popularLayout) {
      var popularArticles = articles
        .filter(function (a) { return typeof a.popularRank === 'number'; })
        .sort(function (a, b) { return a.popularRank - b.popularRank; })
        .slice(0, 5);

      if (!popularArticles.length) {
        popularLayout.innerHTML = renderEmptyPanel(
          'No Popular Articles Yet',
          'Most-read articles will be ranked here once content is published.'
        );
      } else {
        var lead = popularArticles[0];
        var leadAuthor = (lead.author && lead.author.name) || 'Editorial Desk';
        var rest = popularArticles.slice(1);

        popularLayout.innerHTML =
          '<article class="popular-lead">' +
            '<a class="popular-lead__media" href="' + helpers.articleUrl(lead.slug) + '">' +
              '<img src="' + helpers.escapeHtml(lead.image) + '" alt="' + helpers.escapeHtml(lead.imageAlt || lead.title) + '" loading="lazy">' +
              '<span class="popular-lead__rank">#1 Most Read</span>' +
            '</a>' +
            '<div class="popular-lead__body">' +
              '<a class="badge" href="' + helpers.categoryUrl(lead.category) + '">' + helpers.escapeHtml(lead.categoryLabel) + '</a>' +
              '<h3 class="popular-lead__title"><a href="' + helpers.articleUrl(lead.slug) + '">' + helpers.escapeHtml(lead.title) + '</a></h3>' +
              '<p class="popular-lead__desc">' + helpers.escapeHtml(lead.subtitle || lead.excerpt) + '</p>' +
              '<div class="popular-lead__footer">' +
                '<div class="author-inline">' +
                  '<span class="author-avatar author-avatar--sm" aria-hidden="true">' + helpers.escapeHtml(helpers.getInitials(leadAuthor)) + '</span>' +
                  '<div class="author-meta">' +
                    '<span class="author-name">' + helpers.escapeHtml(leadAuthor) + '</span>' +
                    '<span class="publish-date">' + helpers.escapeHtml(lead.displayDate) + '</span>' +
                  '</div>' +
                '</div>' +
                '<span class="reading-time"><i data-lucide="clock" aria-hidden="true"></i>' + helpers.escapeHtml(lead.readingTime) + '</span>' +
              '</div>' +
            '</div>' +
          '</article>' +
          (rest.length
            ? '<div class="popular-list">' +
                rest.map(function (item, idx) {
                  var num = '0' + (idx + 2);
                  return (
                    '<article class="popular-item">' +
                      '<span class="popular-item__num" aria-hidden="true">' + num + '</span>' +
                      '<div class="popular-item__content">' +
                        '<div class="popular-item__meta">' +
                          '<a class="popular-item__cat" href="' + helpers.categoryUrl(item.category) + '">' + helpers.escapeHtml(item.categoryLabel) + '</a>' +
                          '<span>•</span>' +
                          '<span>' + helpers.escapeHtml(item.readingTime) + '</span>' +
                        '</div>' +
                        '<h3 class="popular-item__title"><a href="' + helpers.articleUrl(item.slug) + '">' + helpers.escapeHtml(item.title) + '</a></h3>' +
                      '</div>' +
                      '<a class="popular-item__thumb" href="' + helpers.articleUrl(item.slug) + '" tabindex="-1">' +
                        '<img src="' + helpers.escapeHtml(item.image) + '" alt="' + helpers.escapeHtml(item.imageAlt || item.title) + '" loading="lazy" referrerpolicy="no-referrer">' +
                      '</a>' +
                    '</article>'
                  );
                }).join('') +
              '</div>'
            : '');
      }
    }

    refreshIcons();
  }

  function renderArticlePage() {
    function attachCopyButtons() {
      document.querySelectorAll('.code-block__copy').forEach(function (btn) {
        if (btn.dataset.bound === 'true') return;
        btn.dataset.bound = 'true';
        btn.addEventListener('click', function () {
          var block = btn.closest('.code-block');
          var codeEl = block ? block.querySelector('pre code') : null;
          if (!codeEl) return;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(codeEl.textContent).then(function () {
              var orig = btn.textContent;
              btn.textContent = 'Copied';
              setTimeout(function () { btn.textContent = orig; }, 1800);
            });
          }
        });
      });
    }

    function attachArticleInteractiveBehaviors(tocItems) {
      var shareStatus = document.getElementById('share-copy-status');
      var copyLinkBtn = document.getElementById('share-copy-link');
      if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', function () {
          var textToCopy = global.location.href;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(textToCopy).then(function () {
              if (shareStatus) {
                shareStatus.textContent = 'Link copied!';
                setTimeout(function () { shareStatus.textContent = ''; }, 2400);
              }
            });
          } else if (shareStatus) {
            shareStatus.textContent = 'Copy URL from address bar.';
          }
        });
      }

      var progressBar = document.getElementById('reading-progress-bar');
      var articleContainer = document.getElementById('article-reading-area');

      function updateReadingProgress() {
        if (progressBar && articleContainer) {
          var rect = articleContainer.getBoundingClientRect();
          var total = articleContainer.offsetHeight - global.innerHeight * 0.55;
          var scrolled = -rect.top + global.innerHeight * 0.25;
          var pct = total > 0 ? Math.min(100, Math.max(0, (scrolled / total) * 100)) : 0;
          progressBar.style.width = pct.toFixed(1) + '%';
        }

        if (tocItems.length) {
          var activeId = tocItems[0].id;
          tocItems.forEach(function (item) {
            var el = document.getElementById(item.id);
            if (el && el.getBoundingClientRect().top <= 140) {
              activeId = item.id;
            }
          });
          document.querySelectorAll('[data-toc-link]').forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('data-toc-link') === activeId);
          });
        }
      }

      global.addEventListener('scroll', updateReadingProgress, { passive: true });
      updateReadingProgress();
      attachCopyButtons();
    }

    if (document.body.dataset.staticArticle === 'true') {
      var staticTocItems = [];
      document.querySelectorAll('[data-toc-link]').forEach(function (link) {
        staticTocItems.push({ id: link.getAttribute('data-toc-link') });
      });
      attachArticleInteractiveBehaviors(staticTocItems);
      refreshIcons();
      return;
    }

    var articleRoot = document.getElementById('article-page-root');
    if (!articleRoot || !global.THINK_TECH_DATA) return;

    var data = global.THINK_TECH_DATA;
    var helpers = data.helpers;
    var articles = data.articles;
    var params = new URLSearchParams(global.location.search);
    var slug = params.get('slug');
    var article = helpers.getArticleBySlug(slug);

    if (!article) {
      document.title = 'Article Not Available — Think Tech Daily';
      var readingArea = document.getElementById('article-reading-area');
      var relatedSection = document.getElementById('related-articles-section');
      if (relatedSection) relatedSection.style.display = 'none';
      if (readingArea) {
        readingArea.innerHTML =
          '<section class="section">' +
            '<div class="container">' +
              renderEmptyPanel(
                'No Article Available',
                'No published article matches this URL yet. Return to the homepage or browse categories.',
                '<a class="btn btn--primary" href="index.html">Back to Home</a>'
              ) +
            '</div>' +
          '</section>';
      }
      refreshIcons();
      return;
    }

    var currentIndex = articles.findIndex(function (a) { return a.slug === article.slug; });

    document.title = article.title + ' — Think Tech Daily';
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', article.subtitle || article.excerpt || '');

    var breadcrumbCat = document.getElementById('article-breadcrumb-cat');
    var breadcrumbTitle = document.getElementById('article-breadcrumb-title');
    if (breadcrumbCat) {
      breadcrumbCat.textContent = article.categoryLabel;
      breadcrumbCat.href = helpers.categoryUrl(article.category);
    }
    if (breadcrumbTitle) breadcrumbTitle.textContent = article.title;

    var catBadge = document.getElementById('article-category-badge');
    if (catBadge) {
      catBadge.textContent = article.categoryLabel;
      catBadge.href = helpers.categoryUrl(article.category);
    }

    var headlineEl = document.getElementById('article-headline');
    var subtitleEl = document.getElementById('article-subtitle');
    if (headlineEl) headlineEl.textContent = article.title;
    if (subtitleEl) subtitleEl.textContent = article.subtitle || '';

    var authorNameVal = (article.author && article.author.name) || 'Editorial Desk';
    var authorRoleVal = (article.author && article.author.role) || 'Contributor';
    var authorBioVal = (article.author && article.author.bio) || '';

    var authorAvatar = document.getElementById('article-author-avatar');
    var authorName = document.getElementById('article-author-name');
    var authorRole = document.getElementById('article-author-role');
    var pubDateEl = document.getElementById('article-publish-date');
    var updSepEl = document.getElementById('article-updated-sep');
    var updDateEl = document.getElementById('article-updated-date');
    var readTimeEl = document.getElementById('article-reading-time');
    if (authorAvatar) authorAvatar.textContent = helpers.getInitials(authorNameVal);
    if (authorName) authorName.textContent = authorNameVal;
    if (authorRole) authorRole.textContent = authorRoleVal;
    if (pubDateEl) {
      pubDateEl.textContent = article.displayUpdatedDate
        ? 'Published ' + article.displayDate
        : article.displayDate;
    }
    if (updDateEl && updSepEl) {
      if (article.displayUpdatedDate) {
        updDateEl.textContent = 'Updated ' + article.displayUpdatedDate;
        updDateEl.style.display = '';
        updSepEl.style.display = '';
      } else {
        updDateEl.style.display = 'none';
        updSepEl.style.display = 'none';
      }
    }
    if (readTimeEl) readTimeEl.textContent = article.readingTime;

    var heroFigure = document.getElementById('article-hero-figure');
    var heroImg = document.getElementById('article-featured-image');
    var heroCaption = document.getElementById('article-featured-caption');
    if (article.image && heroImg) {
      heroImg.setAttribute('referrerpolicy', 'no-referrer');
      heroImg.src = article.image;
      heroImg.alt = article.imageAlt || article.title;
      if (heroCaption) heroCaption.textContent = article.imageAlt || '';
      if (heroFigure) heroFigure.style.display = '';
    } else if (heroFigure) {
      heroFigure.style.display = 'none';
    }

    // Build Table of Contents & Article Body
    var tocList = document.getElementById('article-toc-list');
    var contentEl = document.getElementById('article-prose');
    var tocItems = article.toc ? article.toc.slice() : [];
    var bodyHtml = '';

    if (article.contentHtml) {
      bodyHtml = article.contentHtml.replace(/\{\{BASE\}\}/g, '');
    } else {
      bodyHtml = article.excerpt
        ? '<p class="article-lead">' + helpers.escapeHtml(article.excerpt) + '</p>'
        : '';

      (article.sections || []).forEach(function (sec) {
        tocItems.push({ id: sec.id, title: sec.heading, level: 2 });
        bodyHtml += '<h2 id="' + helpers.escapeHtml(sec.id) + '">' + helpers.escapeHtml(sec.heading) + '</h2>';
        (sec.paragraphs || []).forEach(function (p) {
          bodyHtml += '<p>' + helpers.escapeHtml(p) + '</p>';
        });

        if (sec.subSections && sec.subSections.length) {
          sec.subSections.forEach(function (sub) {
            tocItems.push({ id: sub.id, title: sub.heading, level: 3 });
            bodyHtml += '<h3 id="' + helpers.escapeHtml(sub.id) + '">' + helpers.escapeHtml(sub.heading) + '</h3>';
            (sub.paragraphs || []).forEach(function (p) {
              bodyHtml += '<p>' + helpers.escapeHtml(p) + '</p>';
            });
          });
        }
      });
    }

    if (article.tags && article.tags.length) {
      bodyHtml += '<div class="article-tags">' +
        article.tags.map(function (t) {
          return '<span class="badge badge--navy">' + helpers.escapeHtml(t) + '</span>';
        }).join('') +
      '</div>';
    }

    if (contentEl) contentEl.innerHTML = bodyHtml;

    if (tocList) {
      tocList.innerHTML = tocItems.map(function (item) {
        return (
          '<li class="toc-item toc-item--h' + item.level + '">' +
            '<a href="#' + helpers.escapeHtml(item.id) + '" data-toc-link="' + helpers.escapeHtml(item.id) + '">' +
              helpers.escapeHtml(item.title) +
            '</a>' +
          '</li>'
        );
      }).join('');
    }

    var bioAvatar = document.getElementById('author-box-avatar');
    var bioName = document.getElementById('author-box-name');
    var bioRole = document.getElementById('author-box-role');
    var bioText = document.getElementById('author-box-bio');
    if (bioAvatar) bioAvatar.textContent = helpers.getInitials(authorNameVal);
    if (bioName) bioName.textContent = authorNameVal;
    if (bioRole) bioRole.textContent = authorRoleVal;
    if (bioText) bioText.textContent = authorBioVal;

    var prevNextEl = document.getElementById('article-prev-next');
    if (prevNextEl && articles.length > 1) {
      var prevArticle = articles[(currentIndex - 1 + articles.length) % articles.length];
      var nextArticle = articles[(currentIndex + 1) % articles.length];
      prevNextEl.innerHTML =
        '<a class="prev-next-card" href="' + helpers.articleUrl(prevArticle.slug) + '">' +
          '<span class="prev-next-card__label"><i data-lucide="arrow-left" aria-hidden="true"></i> Previous Article</span>' +
          '<span class="prev-next-card__title">' + helpers.escapeHtml(prevArticle.title) + '</span>' +
        '</a>' +
        '<a class="prev-next-card prev-next-card--next" href="' + helpers.articleUrl(nextArticle.slug) + '">' +
          '<span class="prev-next-card__label">Next Article <i data-lucide="arrow-right" aria-hidden="true"></i></span>' +
          '<span class="prev-next-card__title">' + helpers.escapeHtml(nextArticle.title) + '</span>' +
        '</a>';
    }

    var relatedGrid = document.getElementById('related-articles-grid');
    if (relatedGrid) {
      var heroSlugs = [
        'immich-setup-guide-photos-backup-remote-access',
        'how-to-set-up-jellyfin-home-server',
        'paperless-ngx-consumer-not-picking-up-files',
        'install-coolify-hostinger-vps',
        'vaultwarden-vs-bitwarden-password-manager-guide',
        'how-to-install-nextcloud-safely-docker'
      ];
      var related = [];
      heroSlugs.forEach(function (slug) {
        if (related.length >= 2 || slug === article.slug) return;
        var hero = helpers.getArticleBySlug(slug);
        if (hero && related.indexOf(hero) === -1) related.push(hero);
      });
      articles.forEach(function (a) {
        if (related.length >= 3) return;
        if (a.slug !== article.slug && a.category === article.category && related.indexOf(a) === -1) {
          related.push(a);
        }
      });
      if (related.length < 3) {
        articles.forEach(function (a) {
          if (a.slug !== article.slug && related.indexOf(a) === -1 && related.length < 3) {
            related.push(a);
          }
        });
      }
      relatedGrid.innerHTML = related.length
        ? related.slice(0, 3).map(helpers.renderArticleCard).join('')
        : renderEmptyPanel('No Related Articles Yet', 'Additional articles will appear here as they are published.');
    }

    var shareUrl = encodeURIComponent(global.location.href);
    var shareTitle = encodeURIComponent(article.title);
    var shareX = document.getElementById('share-x');
    var shareLinkedin = document.getElementById('share-linkedin');

    if (shareX) {
      shareX.href = 'https://twitter.com/intent/tweet?text=' + shareTitle + '&url=' + shareUrl;
    }
    if (shareLinkedin) {
      shareLinkedin.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + shareUrl;
    }

    attachArticleInteractiveBehaviors(tocItems);
    refreshIcons();
  }

  function renderCategoryPage() {
    var grid = document.getElementById('category-articles-grid');
    if (!grid || !global.THINK_TECH_DATA) return;

    var data = global.THINK_TECH_DATA;
    var helpers = data.helpers;
    var articles = data.articles;
    var categories = data.categories;
    var PAGE_SIZE = 24;

    var params = new URLSearchParams(global.location.search);
    var activeCat = params.get('cat') || 'all';
    var currentPage = parseInt(params.get('page'), 10);
    if (!currentPage || currentPage < 1) currentPage = 1;
    var inlineSearchInput = document.getElementById('category-inline-search');
    var pillsWrap = document.getElementById('category-filter-pills');
    var titleEl = document.getElementById('category-page-title');
    var descEl = document.getElementById('category-page-desc');
    var crumbEl = document.getElementById('category-breadcrumb-current');
    var countEl = document.getElementById('category-results-count');
    var paginationEl = document.getElementById('category-pagination');

    function isValidCat() {
      return activeCat === 'all' || !!helpers.getCategoryById(activeCat);
    }

    function setMeta(name, content) {
      var el = document.querySelector('meta[name="' + name + '"]');
      if (el) el.setAttribute('content', content);
    }

    function syncHeaderMeta() {
      if (!isValidCat()) {
        if (titleEl) titleEl.textContent = 'Category Not Found';
        if (descEl) descEl.textContent = 'That category does not exist. Browse all articles or pick a category below.';
        if (crumbEl) crumbEl.textContent = 'Not Found';
        document.title = 'Category Not Found — Think Tech Daily';
        setMeta('robots', 'noindex, follow');
        setMeta('description', 'That category does not exist on Think Tech Daily. Browse all articles and guides.');
      } else if (activeCat === 'all') {
        if (titleEl) titleEl.textContent = 'All Technology Coverage';
        if (descEl) descEl.textContent = 'Browse articles, analysis, hardware reviews, and briefings published on Think Tech Daily.';
        if (crumbEl) crumbEl.textContent = 'All Categories';
        document.title = 'All Categories — Think Tech Daily';
        setMeta('robots', 'index, follow');
        setMeta('description', 'Browse Think Tech Daily guides by category: Software, Web Development, Cybersecurity, AI, Gadgets, and Future Tech.');
      } else {
        var catObj = helpers.getCategoryById(activeCat);
        if (titleEl) titleEl.textContent = catObj.name;
        if (descEl) descEl.textContent = catObj.description;
        if (crumbEl) crumbEl.textContent = catObj.name;
        document.title = catObj.name + ' — Think Tech Daily';
        setMeta('robots', 'index, follow');
        setMeta('description', catObj.description + ' Browse ' + catObj.name + ' guides on Think Tech Daily.');
      }
      var canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.setAttribute('href', 'https://www.thinktechdaily.com/category.html' +
          (activeCat === 'all' ? '' : '?cat=' + encodeURIComponent(activeCat)));
      }
      document.querySelectorAll('.main-nav .nav-link').forEach(function (link) {
        var href = link.getAttribute('href') || '';
        link.classList.toggle('is-active', activeCat !== 'all' && href.indexOf('cat=' + activeCat) !== -1);
      });
    }

    function pageUrl(page) {
      var base = activeCat === 'all' ? 'category.html' : helpers.categoryUrl(activeCat);
      if (page <= 1) return base;
      return base + (base.indexOf('?') === -1 ? '?' : '&') + 'page=' + page;
    }

    function updateUrl() {
      if (global.history && global.history.replaceState) {
        global.history.replaceState(null, '', pageUrl(currentPage));
      }
    }

    function renderPills() {
      if (!pillsWrap) return;
      var html = '<button type="button" class="filter-pill' + (activeCat === 'all' ? ' is-active' : '') + '" data-cat-id="all">All Topics (' + articles.length + ')</button>';
      html += categories.map(function (cat) {
        var count = helpers.getCategoryCount(cat.id);
        return (
          '<button type="button" class="filter-pill' + (activeCat === cat.id ? ' is-active' : '') + '" data-cat-id="' + helpers.escapeHtml(cat.id) + '">' +
            helpers.escapeHtml(cat.shortName) + ' (' + count + ')' +
          '</button>'
        );
      }).join('');
      pillsWrap.innerHTML = html;
    }

    function renderPagination(totalPages) {
      if (!paginationEl) return;
      if (totalPages <= 1) { paginationEl.innerHTML = ''; return; }
      var html = '';
      if (currentPage > 1) {
        html += '<a class="btn btn--secondary" href="' + pageUrl(currentPage - 1) + '" data-page="' + (currentPage - 1) + '">Previous</a>';
      }
      var start = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
      var end = Math.min(totalPages, start + 4);
      for (var p = start; p <= end; p++) {
        html += '<a class="btn ' + (p === currentPage ? 'btn--primary' : 'btn--secondary') + '" href="' + pageUrl(p) + '" data-page="' + p + '"' +
          (p === currentPage ? ' aria-current="page"' : '') + '>' + p + '</a>';
      }
      if (currentPage < totalPages) {
        html += '<a class="btn btn--secondary" href="' + pageUrl(currentPage + 1) + '" data-page="' + (currentPage + 1) + '">Next</a>';
      }
      paginationEl.innerHTML = html;
    }

    function renderGrid() {
      if (!isValidCat()) {
        if (countEl) countEl.textContent = 'Category not found';
        grid.innerHTML = renderEmptyPanel(
          'Category Not Found',
          'That category does not exist. Browse all articles or choose a category above.',
          '<a class="btn btn--primary" href="category.html">Browse All Articles</a> ' +
          '<a class="btn btn--secondary" href="index.html">Back to Home</a>'
        );
        renderPagination(0);
        refreshIcons();
        return;
      }
      var query = inlineSearchInput ? inlineSearchInput.value.trim().toLowerCase() : '';
      var filtered = articles.filter(function (a) {
        var catMatch = activeCat === 'all' || a.category === activeCat;
        if (!catMatch) return false;
        if (!query) return true;
        var authorName = (a.author && a.author.name) || '';
        return (a.title + ' ' + a.excerpt + ' ' + authorName + ' ' + (a.tags || []).join(' ')).toLowerCase().indexOf(query) !== -1;
      });

      var totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
      if (currentPage > totalPages) currentPage = totalPages;
      var pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

      if (countEl) {
        countEl.textContent = filtered.length
          ? 'Showing ' + pageItems.length + ' of ' + filtered.length + ' article' + (filtered.length === 1 ? '' : 's') +
            (totalPages > 1 ? ' — page ' + currentPage + ' of ' + totalPages : '')
          : 'Showing 0 articles';
      }

      if (filtered.length === 0) {
        grid.innerHTML = renderEmptyPanel(
          'No Articles Found',
          articles.length
            ? 'Try clearing your keyword filter or switching to All Topics.'
            : 'No articles have been published in this category yet.'
        );
      } else {
        grid.innerHTML = pageItems.map(helpers.renderArticleCard).join('');
      }
      renderPagination(totalPages);
      refreshIcons();
    }

    if (pillsWrap) {
      pillsWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-cat-id]');
        if (!btn) return;
        activeCat = btn.getAttribute('data-cat-id');
        currentPage = 1;
        updateUrl();
        syncHeaderMeta();
        renderPills();
        renderGrid();
      });
    }

    if (paginationEl) {
      paginationEl.addEventListener('click', function (e) {
        var link = e.target.closest('[data-page]');
        if (!link) return;
        e.preventDefault();
        currentPage = parseInt(link.getAttribute('data-page'), 10) || 1;
        updateUrl();
        renderGrid();
        var gridTop = grid.getBoundingClientRect().top + global.scrollY - 90;
        global.scrollTo({ top: gridTop, behavior: 'smooth' });
      });
    }

    if (inlineSearchInput) {
      inlineSearchInput.addEventListener('input', function () {
        currentPage = 1;
        renderGrid();
      });
    }

    syncHeaderMeta();
    renderPills();
    renderGrid();
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var feedback = document.getElementById('contact-form-feedback');
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#contact-name').value.trim();
      var email = form.querySelector('#contact-email').value.trim();
      var topic = form.querySelector('#contact-topic').value;
      var message = form.querySelector('#contact-message').value.trim();

      feedback.classList.remove('is-success', 'is-error');

      if (!name || !emailPattern.test(email) || !message || message.length < 12) {
        feedback.textContent = 'Please complete your name, a valid email address, and a message of at least 12 characters.';
        feedback.classList.add('is-error');
        return;
      }

      feedback.textContent = 'Thank you, ' + name + '. Your ' + topic.toLowerCase() + ' inquiry has been received.';
      feedback.classList.add('is-success');
      form.reset();
    });
  }

  function initImageFallbacks() {
    var fallbackSvg = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#0F172A"/><stop offset="100%" stop-color="#1E3A5F"/></linearGradient></defs>' +
      '<rect width="1200" height="675" fill="url(#g)"/>' +
      '<text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="44" font-weight="700">Think Tech Daily</text>' +
      '<text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#94A3B8" font-family="system-ui,sans-serif" font-size="22">Image preview unavailable</text>' +
      '</svg>'
    );

    function applyFallback(img) {
      if (!img || img.dataset.fallbackApplied === '1') return;
      img.dataset.fallbackApplied = '1';
      img.src = fallbackSvg;
    }

    document.addEventListener('error', function (e) {
      var target = e.target;
      if (target && target.tagName === 'IMG') {
        if (target.closest('.article-hero-figure, .article-inline-figure, .article-card__media, .hero-featured__media, .hero-subcard__media, .trending-card__media')) {
          applyFallback(target);
        }
      }
    }, true);

    document.querySelectorAll('.article-hero-figure img, .article-inline-figure img, .article-card__media img').forEach(function (img) {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) {
        applyFallback(img);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderAndScroll();
    initImageFallbacks();
    initNewsletterForms();
    renderHomePage();
    renderArticlePage();
    renderCategoryPage();
    initContactForm();
    refreshIcons();
  });
})(window);
