/**
 * Portfolio interactivity:
 * - Dark / Light theme toggle with localStorage persistence
 * - Mobile navigation drawer
 * - One-click email copy with toast & button feedback
 * - Project category filtering
 * - Accessible project architecture modal
 */

(function () {
  'use strict';

  const PROJECT_DETAILS = {
    'rag-assistant': {
      year: '2026',
      categories: ['AI & LLM', 'Backend'],
      title: 'Document Q&A Assistant (RAG)',
      summary:
        'Retrieval-Augmented Generation web application that lets users upload documents and query them using natural-language questions, backed by a Flask service and Google Gemini API.',
      pipeline: [
        'Document ingestion: Users upload source documents through the web interface.',
        'Text chunking & retrieval: Uploaded content is processed into searchable segments to retrieve relevant context for each user query.',
        'Prompt augmentation & LLM synthesis: Retrieved context is paired with the user question and sent to the Google Gemini API.',
        'Web delivery: Flask backend serves grounded responses to the browser, hosted live on PythonAnywhere.'
      ],
      sources:
        'User-uploaded documents processed at runtime via Flask; response generation powered by the Google Gemini API.',
      outcomes:
        'Delivered an end-to-end, publicly hosted RAG assistant enabling natural-language Q&A over custom documents without requiring manual search.',
      tech: ['Python', 'Flask', 'Google Gemini API', 'RAG', 'HTML/CSS', 'PythonAnywhere']
    },
    'cricket-weather': {
      year: '2026',
      categories: ['Data Analytics'],
      title: 'Cricket Match Outcomes vs. Weather Conditions',
      summary:
        'Analytical pipeline combining historical One Day International (ODI) cricket match records with historical meteorological observations to investigate how weather correlates with team scoring and match results.',
      pipeline: [
        'Match data extraction: Parsed historical ODI match metadata, dates, venues, and team scores from Cricsheet.',
        'Weather API enrichment: Queried the Open-Meteo API by match venue coordinates and dates to fetch corresponding weather variables.',
        'Dataset integration: Joined match records with meteorological records into a unified multi-match analysis dataset.',
        'EDA & statistics: Performed exploratory data analysis and statistical comparisons in Python to evaluate weather impact on team scores.'
      ],
      sources:
        'Cricsheet historical ODI cricket match dataset joined with historical weather data from the Open-Meteo API.',
      outcomes:
        'Produced a clean, multi-source analytical dataset and Python EDA workflow quantifying scoring patterns across varying weather conditions.',
      tech: ['Python', 'Cricsheet Data', 'Open-Meteo API', 'Data Integration', 'EDA', 'Statistics']
    },
    'life-expectancy': {
      year: '2026',
      categories: ['Data Analytics'],
      title: 'Life Expectancy Analysis: Germany vs. India',
      summary:
        'SRH University Leipzig group project comparing long-term life expectancy trends between Germany and India using a reusable statistical analysis toolkit built in Python.',
      pipeline: [
        'Data preparation: Loaded and cleaned 1990–2022 World Bank World Development Indicators (WDI) data for Germany and India.',
        'Reusable statistical toolkit: Structured modular Python functions for descriptive statistics and distributional checks.',
        'Normality & CLT verification: Implemented normality testing and Central Limit Theorem demonstrations across sample distributions.',
        'Hypothesis testing: Executed formal statistical hypothesis tests in Google Colab / Jupyter to compare cross-country life expectancy trajectories.'
      ],
      sources:
        'World Bank World Development Indicators (WDI) covering 1990–2022 for Germany and India.',
      outcomes:
        'Delivered a reusable Python statistical toolkit and reproducible Colab/Jupyter notebook demonstrating CLT behavior, normality diagnostics, and comparative hypothesis testing.',
      tech: ['Python', 'Descriptive Statistics', 'Normality Testing', 'Central Limit Theorem', 'Hypothesis Testing', 'World Bank WDI', 'Google Colab / Jupyter']
    },
    'skyde-backend': {
      year: '2025–2026',
      categories: ['Backend'],
      title: 'Enterprise MVC Backend & Auth Modules (Skyde Solutions)',
      summary:
        'Production Java backend modules engineered at Skyde Solutions using Servlets, JDBC, and Hibernate ORM under a structured Model-View-Controller architecture.',
      pipeline: [
        'Controller & routing layer: Handled HTTP requests and session workflows through Java Servlets following MVC separation of concerns.',
        'Validation & authentication: Enforced server-side form validations and secure authentication checks before processing business operations.',
        'Persistence layer: Implemented relational CRUD operations using Hibernate ORM and JDBC for reliable database transactions.',
        'Quality assurance: Performed unit and application-level testing alongside Git/GitHub version control.'
      ],
      sources:
        'Relational database schemas accessed via Hibernate ORM and JDBC within enterprise web workflows.',
      outcomes:
        'Boosted application performance by 30%, delivered secure authentication and CRUD workflows, and reduced post-release defects through structured testing.',
      tech: ['Java', 'Servlets', 'Hibernate ORM', 'JDBC', 'JSP', 'SQL', 'MVC Architecture', 'Git / GitHub']
    }
  };

  // --- Theme Toggle ---
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = root.classList.toggle('dark');
      try {
        localStorage.setItem('sp-theme', isDark ? 'dark' : 'light');
      } catch (e) {
        // Ignore storage restrictions
      }
    });
  }

  // --- Mobile Navigation Drawer ---
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      mobileMenuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.classList.toggle('hidden');
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Copy Email + Toast ---
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  const toast = document.getElementById('toast');
  let toastTimeout = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || 'pidishettisumanth2001@gmail.com';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
        copyLabel.textContent = 'Copied!';
        showToast('Email copied: ' + email);
        setTimeout(() => {
          copyLabel.textContent = 'Copy Email';
        }, 2000);
      } catch (err) {
        showToast('Email: ' + email);
      }
    });
  }

  // --- Project Category Filter ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter');

      filterButtons.forEach((item) => {
        const isActive = item === btn;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-pressed', String(isActive));
      });

      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-categories') || '').split(' ');
        const shouldShow = selected === 'all' || categories.includes(selected);
        card.classList.toggle('hidden', !shouldShow);
      });
    });
  });

  // --- Project Architecture Modal ---
  const modal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBadges = document.getElementById('modal-badges');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalPipeline = document.getElementById('modal-pipeline');
  const modalSources = document.getElementById('modal-sources');
  const modalOutcomes = document.getElementById('modal-outcomes');
  const modalTech = document.getElementById('modal-tech');
  let lastFocusedTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const data = PROJECT_DETAILS[projectId];
    if (!data || !modal) return;

    lastFocusedTrigger = triggerEl || null;

    modalBadges.innerHTML = '';
    const yearEl = document.createElement('span');
    yearEl.className = 'font-mono text-xs font-medium text-slate-500 dark:text-zinc-400';
    yearEl.textContent = data.year;
    modalBadges.appendChild(yearEl);

    data.categories.forEach((cat) => {
      const catEl = document.createElement('span');
      catEl.className = 'rounded-md bg-brand-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-brand-600 dark:text-brand-300';
      catEl.textContent = cat;
      modalBadges.appendChild(catEl);
    });

    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalSources.textContent = data.sources;
    modalOutcomes.textContent = data.outcomes;

    modalPipeline.innerHTML = '';
    data.pipeline.forEach((step, idx) => {
      const li = document.createElement('li');
      li.className = 'flex items-start gap-2.5';
      const num = document.createElement('span');
      num.className = 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/15 font-mono text-[11px] font-semibold text-brand-600 dark:text-brand-300';
      num.textContent = String(idx + 1);
      const text = document.createElement('span');
      text.textContent = step;
      li.appendChild(num);
      li.appendChild(text);
      modalPipeline.appendChild(li);
    });

    modalTech.innerHTML = '';
    data.tech.forEach((techName) => {
      const tag = document.createElement('span');
      tag.className = 'tech-tag';
      tag.textContent = techName;
      modalTech.appendChild(tag);
    });

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project');
      openProjectModal(projectId, btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeProjectModal();
    }
  });

  // --- Footer Year ---
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
