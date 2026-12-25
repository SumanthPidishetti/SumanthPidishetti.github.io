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
    'retail-bi-medallion': {
      year: '2026',
      categories: ['Data Engineering', 'Data Analytics'],
      title: 'Retail BI Medallion ELT Pipeline',
      repoUrl: 'https://github.com/SumanthPidishetti/retail-bi-medallion-portfolio',
      demoUrl: '',
      summary:
        'End-to-end ELT and Business Intelligence pipeline built on the UCI Online Retail II dataset (1,067,371 raw rows), transforming messy retail spreadsheets into an audited Gold Star Schema stored in AWS S3 and visualized in Power BI.',
      pipeline: [
        'Raw ingestion & Bronze layer: Automated HTTPS download of online_retail_II.xlsx paired with country_region_lookup.csv; loaded all 1,067,371 raw rows untouched into DuckDB (bronze_sales) with source_sheet lineage.',
        'Quarantine & Silver layers: Isolated 22,956 cancelled (C%) and invalid rows with explicit quarantine_reason labels, cast data types, computed line_total, and removed 33,883 exact duplicates via ROW_NUMBER().',
        'Gold Star Schema & AWS S3: Modeled 1,010,532 clean transactions into fact_sales (partitioned by year and month) joined to dim_date (604 days), dim_product (6,663 SKUs), and dim_region (43 countries), syncing ZSTD-compressed Parquet layers to AWS S3 via boto3.',
        'Power BI reporting: Connected online_retail_dashboard.pbix via 1-to-many relationships and DAX measures tracking 20.48M Net Revenue, 42K Total Orders, 11M Units Sold, and 488.24 AOV.'
      ],
      sources:
        'UCI Machine Learning Repository Online Retail II workbook (1,067,371 rows) + 43-country region mapping CSV processed via DuckDB & modular SQL (sql/01–05).',
      outcomes:
        'Achieved 100% row reconciliation across Medallion layers (1,067,371 Bronze = 22,956 Quarantine + 33,883 Duplicates + 1,010,532 Gold Fact) and delivered an executive Power BI dashboard.',
      tech: ['Python', 'DuckDB', 'SQL', 'AWS S3 (boto3)', 'ZSTD Parquet', 'Star Schema', 'Power BI', 'DAX']
    },
    'doc-qa-assistant': {
      year: '2026',
      categories: ['AI & LLM', 'Backend'],
      title: 'Hybrid RAG Document Q&A Assistant',
      repoUrl: 'https://github.com/SumanthPidishetti/doc-qa-assistant',
      demoUrl: '',
      summary:
        'Retrieval-Augmented Generation web application that lets users upload multi-format documents and ask natural-language questions, receiving grounded, source-cited answers with expandable retrieved snippets.',
      pipeline: [
        'Multi-format ingestion: Parses .pdf (with page tracking via pypdf), .docx (python-docx), .txt, .md, and .csv files into indexed text chunks.',
        'Hybrid retrieval: Combines Google Gemini semantic embeddings (gemini-embedding-001) and NumPy vector similarity with BM25 keyword search (rank_bm25) for accurate context ranking.',
        'Document filtering & persistence: Supports drag-and-drop multi-file upload, per-document Q&A filtering, deletion, thread-safe atomic store writes, and browser-persisted chat history.',
        'Production web delivery: Served via Flask + Gunicorn with a /health endpoint, light/dark Markdown UI, Procfile, render.yaml, and unit/integration test suites.'
      ],
      sources:
        'User-uploaded .pdf, .docx, .txt, .md, and .csv documents stored atomically; embeddings and grounded synthesis powered by the Google Gemini API (google-genai).',
      outcomes:
        'Delivered a production-ready hybrid RAG assistant with source-cited snippets, automated unit/API tests, and Render deployment configuration.',
      tech: ['Python', 'Flask', 'Gunicorn', 'Google Gemini API', 'BM25 (rank_bm25)', 'NumPy', 'pypdf', 'python-docx', 'Render']
    },
    'data-toolkit': {
      year: '2026',
      categories: ['Data Analytics'],
      title: 'Interactive Data Analysis Toolkit',
      repoUrl: 'https://github.com/SumanthPidishetti/DataToolkit',
      demoUrl: 'https://data-analysis-toolkit.vercel.app/',
      summary:
        'Interactive browser-based data analytics and statistics workspace built with React, TypeScript, and Vite for uploading CSV/XLSX datasets and running exploratory, inferential, and simulation workflows.',
      pipeline: [
        'Client-side ingestion & profiling: Parses CSV and Excel files in-browser via PapaParse and SheetJS (xlsx) into a Zustand dataset store with automated numeric/categorical column profiling.',
        'Statistical engine (StatsEngine): Executes descriptive statistics, normality checks, hypothesis tests, one-way & two-way ANOVA, correlation, and regression using simple-statistics.',
        'Visual analytics (AnalyticsCenter): Provides interactive bar, line, scatter, box, and pie charts via Recharts alongside clustering (K-Means, DBSCAN, hierarchical), PCA, and PDF/CDF views.',
        'Math simulator (MathSimulators): Demonstrates the Central Limit Theorem interactively by sampling exponential distributions across configurable sample sizes.'
      ],
      sources:
        'User-uploaded CSV and XLSX datasets processed entirely client-side with zero backend dependencies, deployed on Vercel.',
      outcomes:
        'Shipped a live, interactive analytics toolkit (data-analysis-toolkit.vercel.app) unifying dataset profiling, inferential statistics, ML visualizations, and CLT simulations.',
      tech: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Recharts', 'simple-statistics', 'PapaParse', 'SheetJS (xlsx)', 'Zustand', 'Vercel']
    },
    'hrms-hibernate': {
      year: '2025–2026',
      categories: ['Backend'],
      title: 'HRMS — Hibernate Employee Management System',
      repoUrl: 'https://github.com/SumanthPidishetti/HRMSusingHIBERNATE',
      demoUrl: 'https://sumanthpidishetti.github.io/HRMSusingHIBERNATE/',
      summary:
        'Full-stack Human Resource Management System built with Java Hibernate ORM and MySQL, upgraded with hardened authentication, a zero-dependency JDK HttpServer REST API, and a modern React + Tailwind CSS frontend.',
      pipeline: [
        'Hibernate & security hardening: Engineered a singleton SessionFactory (HibernateUtil), salted PBKDF2WithHmacSHA256 password hashing (PasswordUtil), environment-variable DB config, and clean MySQL schema (schema.sql).',
        'Zero-dependency REST API (HrmsServer): Exposed /api/health, /api/auth/login, /api/auth/register, /api/employees, and /api/stats using JDK HttpServer and JsonUtil with CORS and static serving.',
        'React HR & self-service UI: Built HR Analytics Dashboard (KPIs & department headcount chart), Employee Directory (search, filters, CSV export, masked Aadhaar/PAN reveal, CRUD modals), and Employee Self-Service Portal.',
        'Dual-mode deployment: Automatically connects to the live Java HrmsServer API when running locally on port 8081, or runs seamlessly in localStorage Demo Mode on GitHub Pages.'
      ],
      sources:
        'MySQL relational database (EmployeeInfo) via Hibernate ORM in live mode, with automatic localStorage Demo Mode fallback for static hosting.',
      outcomes:
        'Modernized legacy Java Hibernate workflows into a secure full-stack system with REST endpoints, automated GitHub Pages deployment, and an interactive live demo.',
      tech: ['Java', 'Hibernate ORM', 'MySQL', 'PBKDF2 Auth', 'JDK HttpServer', 'REST API', 'React', 'Vite', 'Tailwind CSS']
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
  const modalLinks = document.getElementById('modal-links');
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

    if (modalLinks) {
      modalLinks.innerHTML = '';
      if (data.demoUrl) {
        const demoLink = document.createElement('a');
        demoLink.href = data.demoUrl;
        demoLink.target = '_blank';
        demoLink.rel = 'noopener noreferrer';
        demoLink.className =
          'inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-500 transition-colors';
        demoLink.textContent = 'Open Live Demo';
        modalLinks.appendChild(demoLink);
      }
      if (data.repoUrl) {
        const repoLink = document.createElement('a');
        repoLink.href = data.repoUrl;
        repoLink.target = '_blank';
        repoLink.rel = 'noopener noreferrer';
        repoLink.className =
          'inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-zinc-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-zinc-200 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-300 transition-colors';
        repoLink.textContent = 'View Source on GitHub';
        modalLinks.appendChild(repoLink);
      }
    }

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
