/* =====================================================================
   Raihan Chowdhury — Portfolio (Upgraded JS)
   ===================================================================== */

'use strict';

/* ── Translations ────────────────────────────────────────────── */
const LANG = {
  en: {
    nav_home:'Home', nav_suite:'Services', nav_work:'Work',
    nav_about:'About', nav_packages:'Packages', nav_resume:'Resume', nav_contact:'Contact',
    hero_badge:'Available for Projects',
    hero_eyebrow:'VIDEO · DESIGN · SOCIAL',
    hero_h1_1:'Hi, I\'m',
    hero_h1_2:'Raihan',
    hero_h1_3:'Chowdhury',
    role_static:'I am a',
    roles:['Video Editor','Graphic Designer','Social Media Expert','Content Creator'],
    lead:'Crafting cinematic stories, bold brand identities, and high-impact social content — based in Bangladesh, working worldwide.',
    cta_work:'View My Work',
    cta_cv:'Download CV',
    stat_y:'Years Exp.', stat_p:'Projects', stat_c:'Clients',
    scroll_hint:'scroll',
    about_ey:'About Me',
    about_h:'Crafting Digital Stories That Move People',
    about_p1:'I am <strong>Md. Raihan Chowdhury</strong>, a Bangladeshi multimedia creative with over 4+ years of professional experience in video editing, graphic design, and social-media management.',
    about_p2:'My work has reached millions of viewers across YouTube, Facebook, and television. I blend technical precision with artistic vision to deliver content that resonates.',
    suite_ey:'What I Do',
    suite_h:'Full-Spectrum Creative Suite',
    suite_p:'From raw footage to polished broadcast — I handle every stage of the creative pipeline.',
    skills_ey:'Skills',
    skills_h:'Tools & Expertise',
    work_ey:'Portfolio',
    work_h:'Selected Work',
    filter_all:'All',filter_design:'Design',filter_video:'Video',filter_photo:'Photo & Social',
    brands_ey:'Clients & Partners',
    brands_h:'Brands I\'ve Worked With',
    achv_ey:'Achievements',
    achv_h:'Recognition & Milestones',
    pkg_ey:'Packages',
    pkg_h:'Simple, Transparent Pricing',
    pkg_p:'All packages include revisions and source files.',
    resume_ey:'Resume',
    resume_h:'Experience & Education',
    contact_ey:'Contact',
    contact_h:'Let\'s Create Something Great',
    contact_p:'Have a project in mind? I\'d love to hear about it.',
    lbl_name:'Your Name', lbl_email:'Email Address', lbl_project:'Project Type',
    lbl_msg:'Message', lbl_send:'Send Message',
    ph_name:'Raihan Chowdhury', ph_email:'hello@example.com', ph_msg:'Tell me about your project...',
    proj_select:'Select project type',proj_video:'Video Editing',proj_design:'Graphic Design',proj_social:'Social Media',proj_other:'Other',
    err_name:'Please enter your name.',err_email:'Please enter a valid email.',err_msg:'Please write a message.',
    success_msg:'Message sent! I\'ll get back to you within 24 hours.',
    avail_title:'Currently Available',
    avail_sub:'Open to freelance & full-time opportunities.',
    foot_copy:'All rights reserved.',
    back_top_label:'Back to top',
  },
  bn: {
    nav_home:'হোম', nav_suite:'সেবা', nav_work:'কাজ',
    nav_about:'পরিচিতি', nav_packages:'প্যাকেজ', nav_resume:'রেজুমে', nav_contact:'যোগাযোগ',
    hero_badge:'প্রজেক্টের জন্য উপলব্ধ',
    hero_eyebrow:'ভিডিও · ডিজাইন · সোশ্যাল',
    hero_h1_1:'হ্যালো, আমি',
    hero_h1_2:'রায়হান',
    hero_h1_3:'চৌধুরী',
    role_static:'আমি একজন',
    roles:['ভিডিও এডিটর','গ্রাফিক ডিজাইনার','সোশ্যাল মিডিয়া বিশেষজ্ঞ','কন্টেন্ট ক্রিয়েটর'],
    lead:'বাংলাদেশে বসে বিশ্বজুড়ে সিনেমাটিক ভিডিও, ব্র্যান্ড আইডেন্টিটি ও সোশ্যাল কন্টেন্ট তৈরি করি।',
    cta_work:'আমার কাজ দেখুন',
    cta_cv:'CV ডাউনলোড',
    stat_y:'বছরের অভিজ্ঞতা', stat_p:'প্রজেক্ট', stat_c:'ক্লায়েন্ট',
    scroll_hint:'স্ক্রল',
    about_ey:'পরিচিতি',
    about_h:'মানুষের হৃদয় স্পর্শ করে এমন ডিজিটাল গল্প বলি',
    about_p1:'আমি <strong>মো. রায়হান চৌধুরী</strong>, বাংলাদেশী মাল্টিমিডিয়া ক্রিয়েটিভ। ভিডিও এডিটিং, গ্রাফিক ডিজাইন ও সোশ্যাল মিডিয়া ম্যানেজমেন্টে ৪+ বছরের অভিজ্ঞতা।',
    about_p2:'আমার কাজ YouTube, Facebook ও টেলিভিশনে কোটি কোটি দর্শকের কাছে পৌঁছেছে।',
    suite_ey:'আমার সেবা',
    suite_h:'সম্পূর্ণ ক্রিয়েটিভ সলিউশন',
    suite_p:'কাঁচা ফুটেজ থেকে পেশাদার ব্রডকাস্ট — সৃজনশীল পাইপলাইনের প্রতিটি ধাপ সামলাই।',
    skills_ey:'দক্ষতা',
    skills_h:'টুলস ও এক্সপার্টাইজ',
    work_ey:'পোর্টফোলিও',
    work_h:'নির্বাচিত কাজ',
    filter_all:'সব',filter_design:'ডিজাইন',filter_video:'ভিডিও',filter_photo:'ফটো ও সোশ্যাল',
    brands_ey:'ক্লায়েন্ট',
    brands_h:'যাদের সাথে কাজ করেছি',
    achv_ey:'অর্জন',
    achv_h:'স্বীকৃতি ও মাইলফলক',
    pkg_ey:'প্যাকেজ',
    pkg_h:'স্বচ্ছ মূল্য তালিকা',
    pkg_p:'সব প্যাকেজে রিভিশন ও সোর্স ফাইল অন্তর্ভুক্ত।',
    resume_ey:'রেজুমে',
    resume_h:'অভিজ্ঞতা ও শিক্ষা',
    contact_ey:'যোগাযোগ',
    contact_h:'একসাথে কিছু তৈরি করি',
    contact_p:'প্রজেক্ট আছে? আমাকে জানান।',
    lbl_name:'আপনার নাম', lbl_email:'ইমেইল', lbl_project:'প্রজেক্টের ধরন',
    lbl_msg:'বার্তা', lbl_send:'বার্তা পাঠান',
    ph_name:'রায়হান চৌধুরী', ph_email:'hello@example.com', ph_msg:'আপনার প্রজেক্ট সম্পর্কে লিখুন...',
    proj_select:'প্রজেক্টের ধরন বেছে নিন',proj_video:'ভিডিও এডিটিং',proj_design:'গ্রাফিক ডিজাইন',proj_social:'সোশ্যাল মিডিয়া',proj_other:'অন্যান্য',
    err_name:'নাম লিখুন।',err_email:'সঠিক ইমেইল লিখুন।',err_msg:'বার্তা লিখুন।',
    success_msg:'বার্তা পাঠানো হয়েছে! ২৪ ঘন্টার মধ্যে উত্তর দেব।',
    avail_title:'বর্তমানে উপলব্ধ',
    avail_sub:'ফ্রিল্যান্স ও ফুল-টাইম সুযোগের জন্য খোলা।',
    foot_copy:'সর্বস্বত্ব সংরক্ষিত।',
    back_top_label:'উপরে যান',
  }
};

let currentLang = 'en';

function applyLang(l) {
  currentLang = l;
  const t = LANG[l];
  document.documentElement.lang = l;
  document.body.classList.toggle('lang-bn', l === 'bn');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = t[key];
      else el.innerHTML = t[key];
    }
  });
  document.querySelectorAll('[data-i18n-opt]').forEach(el => {
    el.textContent = t[el.dataset.i18nOpt] || el.textContent;
  });
  document.querySelectorAll('.lang-toggle button').forEach(b => b.classList.toggle('active', b.dataset.lang === l));
  restartRoleRotator();
}

/* ── Preloader ────────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => document.querySelector('.preloader')?.classList.add('done'), 1600);
});

/* ── Scroll progress ─────────────────────────────────────── */
const progressBar = document.querySelector('.scroll-progress');
window.addEventListener('scroll', () => {
  if (!progressBar) return;
  const max = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

/* ── Topbar shadow on scroll ─────────────────────────────── */
const topbar = document.querySelector('.topbar');
window.addEventListener('scroll', () => topbar?.classList.toggle('scrolled', scrollY > 20), { passive: true });

/* ── Mobile nav ──────────────────────────────────────────── */
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');
navToggle?.addEventListener('click', () => {
  const open = navToggle.classList.toggle('open');
  navLinks?.classList.toggle('open', open);
});
document.addEventListener('click', e => {
  if (!navToggle?.contains(e.target) && !navLinks?.contains(e.target)) {
    navToggle?.classList.remove('open');
    navLinks?.classList.remove('open');
  }
});

/* ── Active nav link ─────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a[href^="#"]');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAs.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-40% 0px -40% 0px' });
sections.forEach(s => io.observe(s));

/* ── Language toggle ─────────────────────────────────────── */
document.querySelectorAll('.lang-toggle button').forEach(b =>
  b.addEventListener('click', () => applyLang(b.dataset.lang))
);

/* ── Role rotator ────────────────────────────────────────── */
let rotTimer = null;
function restartRoleRotator() {
  clearInterval(rotTimer);
  const el = document.querySelector('.role-rotator');
  if (!el) return;
  const roles = LANG[currentLang].roles;
  let i = 0;
  el.textContent = roles[0];
  rotTimer = setInterval(() => {
    el.style.opacity = '0';
    setTimeout(() => {
      i = (i + 1) % roles.length;
      el.textContent = roles[i];
      el.style.opacity = '1';
    }, 300);
  }, 2800);
}
restartRoleRotator();

/* ── Stats counter ───────────────────────────────────────── */
const statsEls = document.querySelectorAll('.stats li b[data-target]');
const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    statsObs.unobserve(e.target);
    const target = +e.target.dataset.target;
    const suffix = e.target.dataset.suffix || '';
    let current = 0;
    const step = Math.ceil(target / 60);
    const id = setInterval(() => {
      current = Math.min(current + step, target);
      e.target.textContent = current + suffix;
      if (current >= target) clearInterval(id);
    }, 28);
  });
}, { threshold: 0.5 });
statsEls.forEach(el => statsObs.observe(el));

/* ── 3-D hero tilt ───────────────────────────────────────── */
const stage = document.querySelector('.hero-stage');
if (stage) {
  document.addEventListener('mousemove', e => {
    const { left, top, width, height } = stage.getBoundingClientRect();
    const cx = left + width / 2, cy = top + height / 2;
    const rx = (e.clientY - cy) / height * 14;
    const ry = (e.clientX - cx) / width * -14;
    stage.style.setProperty('--ry', ry + 'deg');
    stage.style.setProperty('--rx', rx + 'deg');
  });
  document.addEventListener('mouseleave', () => {
    stage.style.setProperty('--ry', '0deg');
    stage.style.setProperty('--rx', '0deg');
  });
}

/* ── Reveal on scroll ────────────────────────────────────── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      e.target.style.transitionDelay = (i * 60) + 'ms';
      e.target.classList.add('in');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ── Skills bars ─────────────────────────────────────────── */
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    skillObs.unobserve(e.target);
    e.target.querySelectorAll('.skill-bar-fill[data-pct]').forEach(bar => {
      setTimeout(() => bar.style.width = bar.dataset.pct + '%', 100);
    });
  });
}, { threshold: 0.15 });
document.querySelectorAll('.skill-bars').forEach(el => skillObs.observe(el));

/* ── Work gallery filter ─────────────────────────────────── */
document.querySelectorAll('.chip[data-cat]').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip[data-cat]').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const cat = chip.dataset.cat;
    document.querySelectorAll('.work-item[data-cat]').forEach(item => {
      const show = cat === 'all' || item.dataset.cat === cat;
      item.style.opacity = show ? '' : '0';
      item.style.pointerEvents = show ? '' : 'none';
      item.style.position = show ? '' : 'absolute';
      item.style.visibility = show ? '' : 'hidden';
      item.style.display = show ? '' : 'none';
    });
  });
});

/* ── Achievement slider ─────────────────────────────────── */
(function initSlider() {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dots button');
  const captions = document.querySelectorAll('.slide-caption');
  if (!slides.length) return;
  let cur = 0, timer = null;
  function goTo(n) {
    slides[cur].classList.remove('current');
    dots[cur]?.classList.remove('active');
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add('current');
    dots[cur]?.classList.add('active');
    const cap = document.querySelector('.caption-ticker span');
    if (cap && slides[cur].dataset.caption) cap.textContent = slides[cur].dataset.caption;
  }
  function restart() { clearInterval(timer); timer = setInterval(() => goTo(cur + 1), 4000); }
  document.querySelector('.slide-btn.next')?.addEventListener('click', () => { goTo(cur + 1); restart(); });
  document.querySelector('.slide-btn.prev')?.addEventListener('click', () => { goTo(cur - 1); restart(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); restart(); }));
  restart();
})();

/* ── Tilt cards ──────────────────────────────────────────── */
document.querySelectorAll('.tilt').forEach(card => {
  card.addEventListener('mousemove', e => {
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left) / width - .5;
    const y = (e.clientY - top) / height - .5;
    card.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(8px)`;
  });
  card.addEventListener('mouseleave', () => card.style.transform = '');
});

/* ── Contact form ────────────────────────────────────────── */
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const t = LANG[currentLang];
    let valid = true;
    const nameEl = form.querySelector('[name=name]');
    const emailEl = form.querySelector('[name=email]');
    const msgEl  = form.querySelector('[name=message]');

    function setErr(el, msg) {
      el.classList.add('error');
      const err = el.parentElement.querySelector('.field-error');
      if (err) err.textContent = msg;
      valid = false;
    }
    function clearErr(el) {
      el.classList.remove('error');
      const err = el.parentElement.querySelector('.field-error');
      if (err) err.textContent = '';
    }

    clearErr(nameEl); clearErr(emailEl); clearErr(msgEl);
    if (!nameEl.value.trim()) setErr(nameEl, t.err_name);
    if (!emailEl.value.match(/^[^@]+@[^@]+\.[^@]+$/)) setErr(emailEl, t.err_email);
    if (!msgEl.value.trim()) setErr(msgEl, t.err_msg);

    if (!valid) return;

    const btn = form.querySelector('[type=submit]');
    btn.disabled = true;
    btn.textContent = '...';

    // Simulate async send
    setTimeout(() => {
      form.reset();
      btn.disabled = false;
      btn.innerHTML = t.lbl_send;
      const succ = form.querySelector('.form-success');
      if (succ) { succ.querySelector('span').textContent = t.success_msg; succ.style.display = 'flex'; }
    }, 1400);
  });
}

/* ── Back to top ─────────────────────────────────────────── */
const backTop = document.querySelector('.back-top');
window.addEventListener('scroll', () => backTop?.classList.toggle('visible', scrollY > 400), { passive: true });
backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── Init language ───────────────────────────────────────── */
applyLang('en');
