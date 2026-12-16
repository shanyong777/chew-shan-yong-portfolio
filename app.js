/* ============================================================
   Chew Shan Yong — Portfolio Interactions, Filters & i18n
   ============================================================ */

const HOTSPOTS = [
  {
    href: '#work',
    en: {
      tag: '01 · WEB ENGINEERING',
      title: 'Web Application Engineering',
      sub: 'React, Vite, Tailwind CSS, Firebase & Commercial Portals',
    },
    zh: {
      tag: '01 · 商业网页开发',
      title: '现代网页应用工程',
      sub: 'React、Vite、Tailwind CSS、Firebase 与企业门户网站',
    },
    bm: {
      tag: '01 · WEB PRODUKSI',
      title: 'Kejuruteraan Aplikasi Web',
      sub: 'React, Vite, Tailwind CSS, Firebase & Portal Komersial',
    },
  },
  {
    href: '#skills',
    en: {
      tag: '02 · INFRASTRUCTURE',
      title: 'Bare-Metal & Endpoint Systems',
      sub: 'Active Directory (OU/GPO), Synology NAS, OS & Network Cloning',
    },
    zh: {
      tag: '02 · 基础设施与硬件',
      title: '企业终端与底层系统架构',
      sub: 'Active Directory、Synology NAS 权限、系统镜像与网络克隆',
    },
    bm: {
      tag: '02 · INFRASTRUKTUR',
      title: 'Sistem Perkakasan & Endpoint',
      sub: 'Active Directory (OU/GPO), Synology NAS & Pengklonan OS',
    },
  },
  {
    href: '#experience',
    en: {
      tag: '03 · NEC MALAYSIA',
      title: 'Enterprise IT Support & MIS',
      sub: 'Microsoft 365, VPN/Network Triage, SAP Procurement & ITAM',
    },
    zh: {
      tag: '03 · NEC 马来西亚',
      title: '企业 IT 支持与 MIS 运维',
      sub: 'Microsoft 365、VPN/网络排错、SAP 采购申请与 IT 资产管理',
    },
    bm: {
      tag: '03 · NEC MALAYSIA',
      title: 'Sokongan IT & Operasi MIS',
      sub: 'Microsoft 365, Rangkaian/VPN, Perolehan SAP & ITAM',
    },
  },
];

const TRANSLATIONS = {
  en: {
    nav_work: 'Work',
    nav_experience: 'Experience',
    nav_skills: 'Skills',
    nav_about: 'About',
    nav_contact: 'Contact',
    cta_resume: 'Resume CV',
    hero_coord_left: 'ISDT Intern · NEC Corporation of Malaysia',
    hero_coord_right: 'UTAR BIS (JAN 2027)',
    hero_h1_line1: 'IT Systems &',
    hero_h1_line2: 'Web Engineering.',
    hero_sub:
      'Corporate IT support, Active Directory, and SAP procurement at NEC Malaysia, paired with production web development in React and Tailwind CSS.',
    hero_cta_work: 'Selected Work',
    canvas_hint: 'Select any + node to inspect stack',
    trust_label: 'Experience With',
    work_eyebrow: '03 · Selected Work',
    work_heading: 'Projects & Delivery',
    tab_all: 'All',
    tab_web: 'Web Engineering',
    tab_enterprise: 'Enterprise IT',
    cat_web: 'Web Engineering',
    cat_enterprise: 'Enterprise IT',
    proj1_title: 'Topper Six Furniture Platform',
    proj1_desc:
      'Mobile-first catalog with interactive hotspots, 0% installment calculator (6/12/24 mo), trilingual switching (EN/BM/中文), and WhatsApp inquiry links.',
    proj2_title: 'UIXUPro AI Web Builder',
    proj2_desc:
      'Final Year Project built with React, Vite, Tailwind CSS, and Firebase, integrating Google Gemini and Ollama APIs for real-time prompt-to-layout generation.',
    proj3_title: 'Enterprise Rollout & MIS Ops',
    proj3_desc:
      'Standardized corporate laptop provisioning, Active Directory policy setup, Synology NAS folder governance, and SAP Purchase Requisitions at NEC Malaysia.',
    view_details: 'Details',
    launch_app: 'Live App',
    exp_eyebrow: '02 · Work Experience',
    exp_heading: 'Career Timeline',
    btn_expand_all: 'Expand All',
    btn_collapse_all: 'Collapse All',
    exp1_role: 'ISDT Intern (IT Support & MIS)',
    exp1_c1: 'Endpoint Rollout',
    exp1_b1:
      'Executed standardized laptop rollouts via master OS image & network cloning, configuring Windows 10/11, Active Directory (OU/GPO), Microsoft 365, and SAP.',
    exp1_c2: 'Helpdesk & Synology NAS',
    exp1_b2:
      'Resolved VPN, Wi-Fi/network, software, and email delivery issues (escalating to APAC IT), and managed Synology NAS shared folder read/modify permissions.',
    exp1_c3: 'SAP IT Procurement',
    exp1_b3:
      'Requested supplier quotations, coordinated hardware warranty replacements, and prepared Purchase Requisitions (PR) in SAP.',
    exp1_c4: 'ITAM & Secure Wipe',
    exp1_b4:
      'Maintained IT asset inventory records (specs, serial numbers, assignees) and performed secure data wiping prior to laptop redeployment.',
    exp2_role: 'Web Developer (Part-time)',
    exp2_c1: 'Production Web App',
    exp2_b1:
      'Built, launched, and maintained the responsive company web application (toppersix.com.my) using React, Vite, Tailwind CSS, and JavaScript.',
    exp2_c2: 'Catalog & Trilingual UX',
    exp2_b2:
      'Engineered interactive product catalog pages, trilingual content switching (EN / BM / 中文), and ongoing feature updates and bug fixes.',
    exp3_role: 'IT Support & Hardware Technician',
    exp3_c1: 'Bare-Metal Diagnostics',
    exp3_b1:
      'Assembled, upgraded, and repaired 100+ custom desktop PCs, diagnosing POST/BSOD hardware faults, thermal bottlenecks, and driver conflicts.',
    exp3_c2: 'OS, LAN & Remote Support',
    exp3_b2:
      'Delivered Windows 10/11 & Linux installations, data backup/recovery, SOHO router/LAN setup, and remote assistance via AnyDesk and TeamViewer.',
    cap_eyebrow: '04 · Technical Stack',
    cap_heading: 'Skills by Domain',
    cap1_title: 'IT Support & Infrastructure',
    cap2_title: 'Enterprise Systems & Ops',
    cap3_title: 'Web Development & Scripting',
    prof_eyebrow: '01 · Profile & About Me',
    prof_heading: 'Background & Education',
    prof_bio:
      'Combining corporate IT Support & MIS operations at NEC Corporation of Malaysia with commercial React web development, SQL/ERP automation (Inistate), and hands-on hardware diagnostics.',
    lang_heading: 'Languages',
    footer_tagline: 'Open to IT Support, Enterprise Systems, MIS, and Web Developer roles across Malaysia.',
    footer_details: 'Direct Details',
    footer_reach: 'Get In Touch',
  },
  zh: {
    nav_work: '精选项目',
    nav_experience: '工作经历',
    nav_skills: '技术分类',
    nav_about: '教育背景',
    nav_contact: '联系我',
    cta_resume: '查看简历',
    hero_coord_left: 'ISDT 实习生 · NEC 马来西亚有限公司',
    hero_coord_right: 'UTAR 信息系统（2027年1月毕业）',
    hero_h1_line1: '企业 IT 架构与',
    hero_h1_line2: '现代网页工程。',
    hero_sub:
      '于 NEC 马来西亚积累 Active Directory、Microsoft 365、Synology NAS 与 SAP 采购运维经验，并具备 React 与 Tailwind CSS 商业网页交付能力。',
    hero_cta_work: '查看项目',
    canvas_hint: '点击画面中的 + 节点查看技术栈',
    trust_label: '合作与任职机构',
    work_eyebrow: '03 · 精选项目',
    work_heading: '分类项目与交付',
    tab_all: '全部',
    tab_web: '网页工程',
    tab_enterprise: '企业 IT',
    cat_web: '网页工程',
    cat_enterprise: '企业 IT',
    proj1_title: 'Topper Six 家具商业平台',
    proj1_desc: '移动端优先的产品目录网站，含交互热点、0% 分期计算器（6/12/24个月）、三语切换与 WhatsApp 询盘。',
    proj2_title: 'UIXUPro AI 网页生成器',
    proj2_desc: '基于 React、Vite、Tailwind CSS 与 Firebase 的毕业设计，接入 Google Gemini 与 Ollama API 实时生成网页布局。',
    proj3_title: '企业终端部署与 MIS 运维',
    proj3_desc: '负责 NEC 马来西亚标准化笔记本镜像克隆、AD 域策略、Synology NAS 权限管控与 SAP 采购申请流程。',
    view_details: '查看详情',
    launch_app: '打开应用',
    exp_eyebrow: '02 · 工作经历',
    exp_heading: '职业履历',
    btn_expand_all: '全部展开',
    btn_collapse_all: '全部收起',
    exp1_role: 'ISDT 实习生（IT 支持与 MIS）',
    exp1_c1: '终端批量部署',
    exp1_b1: '通过母盘镜像与网络克隆部署 Windows 10/11，批量配置 Active Directory（OU/GPO）、Microsoft 365 与 SAP。',
    exp1_c2: '服务台与 Synology NAS',
    exp1_b2: '处理 VPN、Wi-Fi、软件与邮件投递故障（必要时升级至 APAC IT），并维护 Synology NAS 共享文件夹读写权限。',
    exp1_c3: 'SAP 采购与供应商',
    exp1_b3: '向供应商询价、跟进硬件保修更换，并在 SAP 系统中起草采购申请单（PR）。',
    exp1_c4: 'IT 资产与安全擦除',
    exp1_b4: '维护设备规格、序列号与归属台账，并在笔记本重新分配前执行安全数据清除。',
    exp2_role: '网页开发工程师（兼职）',
    exp2_c1: '商业官网开发',
    exp2_b1: '使用 React、Vite、Tailwind CSS 与 JavaScript 开发并维护企业官网（toppersix.com.my）。',
    exp2_c2: '产品目录与三语体验',
    exp2_b2: '开发交互式产品展示页、英/马/中三语切换功能，并持续进行功能更新与缺陷修复。',
    exp3_role: '独立 IT 支持与硬件技术员',
    exp3_c1: '底层硬件诊断',
    exp3_b1: '组装、升级及维修 100+ 台定制台式机，排查 POST 启动故障、蓝屏崩溃、散热瓶颈与驱动冲突。',
    exp3_c2: '系统、局域网与远程支持',
    exp3_b2: '提供 Windows 10/11 与 Linux 安装、数据备份恢复、小型办公网络配置及 AnyDesk/TeamViewer 远程协助。',
    cap_eyebrow: '04 · 技术栈',
    cap_heading: '分领域核心能力',
    cap1_title: 'IT 支持与基础设施',
    cap2_title: '企业系统与运维',
    cap3_title: '网页开发与脚本',
    prof_eyebrow: '01 · 个人简介与背景',
    prof_heading: '关于我与教育背景',
    prof_bio:
      '融合 NEC 马来西亚企业 IT/MIS 实战经验、React 商业网页开发、SQL/Inistate ERP 流程自动化及底层硬件排错能力。',
    lang_heading: '语言能力',
    footer_tagline: '开放洽谈马来西亚全境 IT Support、企业系统、MIS 与网页开发岗位。',
    footer_details: '联系信息',
    footer_reach: '直接沟通',
  },
  bm: {
    nav_work: 'Projek',
    nav_experience: 'Pengalaman',
    nav_skills: 'Kemahiran',
    nav_about: 'Profil',
    nav_contact: 'Hubungi',
    cta_resume: 'Resume CV',
    hero_coord_left: 'Pelatih ISDT · NEC Corporation of Malaysia',
    hero_coord_right: 'UTAR BIS (JAN 2027)',
    hero_h1_line1: 'Sistem IT &',
    hero_h1_line2: 'Kejuruteraan Web.',
    hero_sub:
      'Sokongan IT korporat, Active Directory, dan perolehan SAP di NEC Malaysia bersama pembangunan web komersial menggunakan React dan Tailwind CSS.',
    hero_cta_work: 'Projek Terpilih',
    canvas_hint: 'Pilih mana-mana titik + untuk semak teknologi',
    trust_label: 'Pengalaman Bersama',
    work_eyebrow: '03 · Projek Terpilih',
    work_heading: 'Projek & Penyampaian',
    tab_all: 'Semua',
    tab_web: 'Kejuruteraan Web',
    tab_enterprise: 'IT Perusahaan',
    cat_web: 'Kejuruteraan Web',
    cat_enterprise: 'IT Perusahaan',
    proj1_title: 'Platform Perabot Topper Six',
    proj1_desc:
      'Katalog mudah alih dengan titik panas interaktif, kalkulator ansuran 0% (6/12/24 bln), penukaran 3 bahasa, dan pautan WhatsApp.',
    proj2_title: 'Pembangun Web AI UIXUPro',
    proj2_desc:
      'Projek Tahun Akhir dengan React, Vite, Tailwind CSS & Firebase, mengintegrasikan API Google Gemini dan Ollama.',
    proj3_title: 'Operasi Peranti & MIS Korporat',
    proj3_desc:
      'Pelancaran komputer riba piawai, konfigurasi Active Directory, kawalan Synology NAS, dan perolehan SAP di NEC Malaysia.',
    view_details: 'Butiran',
    launch_app: 'Buka Aplikasi',
    exp_eyebrow: '02 · Pengalaman Kerja',
    exp_heading: 'Garis Masa Kerjaya',
    btn_expand_all: 'Buka Semua',
    btn_collapse_all: 'Tutup Semua',
    exp1_role: 'Pelatih ISDT (Sokongan IT & MIS)',
    exp1_c1: 'Pelancaran Peranti',
    exp1_b1:
      'Melaksanakan pengklonan imej induk & rangkaian Windows 10/11 bersama konfigurasi Active Directory (OU/GPO), Microsoft 365, dan SAP.',
    exp1_c2: 'Meja Bantuan & Synology NAS',
    exp1_b2:
      'Menyelesaikan isu VPN, Wi-Fi/rangkaian, perisian & e-mel (eskalasi ke IT APAC), serta mengurus kebenaran folder Synology NAS.',
    exp1_c3: 'Perolehan IT SAP',
    exp1_b3:
      'Memohon sebut harga pembekal, menyelaras penggantian waranti perkakasan, dan menyediakan Purchase Requisition (PR) dalam SAP.',
    exp1_c4: 'ITAM & Pemadaman Selamat',
    exp1_b4:
      'Menyelenggara inventori aset IT (spesifikasi, nombor siri, pengguna) dan pemadaman data selamat sebelum pengagihan semula.',
    exp2_role: 'Pembangun Web (Sambilan)',
    exp2_c1: 'Aplikasi Web Produksi',
    exp2_b1:
      'Membina, melancarkan, dan menyelenggara aplikasi web responsif syarikat (toppersix.com.my) dengan React, Vite, Tailwind CSS, dan JavaScript.',
    exp2_c2: 'Katalog & UX 3 Bahasa',
    exp2_b2:
      'Membangunkan halaman katalog interaktif, penukaran 3 bahasa (EN / BM / 中文), serta kemas kini berkala dan pembaikan pepijat.',
    exp3_role: 'Juruteknik Sokongan IT & Perkakasan',
    exp3_c1: 'Diagnostik Perkakasan',
    exp3_b1:
      'Memasang, menaik taraf, dan membaiki 100+ PC desktop tersuai termasuk diagnostik POST/BSOD, suhu, dan pemacu.',
    exp3_c2: 'OS, LAN & Sokongan Jarak Jauh',
    exp3_b2:
      'Pemasangan Windows 10/11 & Linux, sandaran/pemulihan data, tetapan LAN SOHO, dan sokongan jarak jauh melalui AnyDesk & TeamViewer.',
    cap_eyebrow: '04 · Kemahiran Teknikal',
    cap_heading: 'Kemahiran Mengikut Bidang',
    cap1_title: 'Sokongan IT & Infrastruktur',
    cap2_title: 'Sistem Perusahaan & Operasi',
    cap3_title: 'Pembangunan Web & Skrip',
    prof_eyebrow: '01 · Profil & Tentang Saya',
    prof_heading: 'Latar Belakang & Pendidikan',
    prof_bio:
      'Menggabungkan pengalaman sokongan IT & MIS korporat di NEC Malaysia bersama pembangunan web React, automasi SQL/ERP (Inistate), dan diagnostik perkakasan.',
    lang_heading: 'Bahasa',
    footer_tagline: 'Terbuka kepada peluang Sokongan IT, Sistem Perusahaan, MIS, dan Pembangun Web di seluruh Malaysia.',
    footer_details: 'Butiran Terus',
    footer_reach: 'Hubungi Saya',
  },
};

let currentLang = 'en';
let currentHotspot = 0;
let toastTimeout = null;

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang === 'bm' ? 'ms' : 'en';

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    const isActive = btn.getAttribute('data-lang-btn') === lang;
    btn.classList.toggle('bg-bone', isActive);
    btn.classList.toggle('text-obsidian', isActive);
    btn.classList.toggle('text-bone/60', !isActive);
  });

  const dict = TRANSLATIONS[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  renderHotspot(currentHotspot);
  syncToggleAllButton('experience');
  syncToggleAllButton('skills');
}

function toggleAccordion(triggerBtn) {
  const item = triggerBtn.closest('.accordion-item');
  if (!item) return;
  const isOpen = item.classList.toggle('is-open');
  triggerBtn.setAttribute('aria-expanded', String(isOpen));

  const group = item.closest('[data-accordion-group]');
  if (group) {
    syncToggleAllButton(group.getAttribute('data-accordion-group'));
  }
}

function toggleAllAccordions(groupName) {
  const group = document.querySelector(`[data-accordion-group="${groupName}"]`);
  if (!group) return;
  const items = Array.from(group.querySelectorAll('.accordion-item'));
  const allOpen = items.every((item) => item.classList.contains('is-open'));
  const targetOpen = !allOpen;

  items.forEach((item) => {
    item.classList.toggle('is-open', targetOpen);
    const btn = item.querySelector('button[aria-expanded]');
    if (btn) btn.setAttribute('aria-expanded', String(targetOpen));
  });

  syncToggleAllButton(groupName);
}

function syncToggleAllButton(groupName) {
  const group = document.querySelector(`[data-accordion-group="${groupName}"]`);
  const toggleBtn = document.getElementById(groupName === 'experience' ? 'exp-toggle-all' : 'skills-toggle-all');
  if (!group || !toggleBtn) return;

  const items = Array.from(group.querySelectorAll('.accordion-item'));
  const allOpen = items.length > 0 && items.every((item) => item.classList.contains('is-open'));
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  toggleBtn.textContent = allOpen ? dict.btn_collapse_all : dict.btn_expand_all;
}

function filterWork(category) {
  document.querySelectorAll('.work-tab').forEach((tab) => {
    const isSelected = tab.getAttribute('data-work-filter') === category;
    tab.classList.toggle('active', isSelected);
    tab.setAttribute('aria-selected', String(isSelected));
  });

  const cards = document.querySelectorAll('.work-card');
  let visibleCount = 0;
  cards.forEach((card) => {
    const matches = category === 'all' || card.getAttribute('data-work-category') === category;
    card.classList.toggle('hidden', !matches);
    if (matches) visibleCount++;
  });

  const grid = document.getElementById('work-grid');
  if (grid) {
    grid.classList.remove('lg:grid-cols-3', 'lg:grid-cols-2', 'max-w-xl');
    if (visibleCount === 1) {
      grid.classList.add('lg:grid-cols-2');
    } else if (visibleCount === 2) {
      grid.classList.add('lg:grid-cols-2');
    } else {
      grid.classList.add('lg:grid-cols-3');
    }
  }
}

function selectHotspot(index) {
  currentHotspot = index;
  document.querySelectorAll('.hotspot-btn').forEach((btn) => {
    const idx = Number(btn.getAttribute('data-hotspot'));
    btn.classList.toggle('active', idx === index);
  });
  renderHotspot(index);
}

function renderHotspot(index) {
  const spot = HOTSPOTS[index] || HOTSPOTS[0];
  const copy = spot[currentLang] || spot.en;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  const setHref = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('href', val);
  };

  setText('hotspot-tag', copy.tag);
  setText('hotspot-title', copy.title);
  setText('hotspot-sub', copy.sub);
  setHref('hotspot-link', spot.href);

  setText('hotspot-tag-m', copy.tag);
  setText('hotspot-title-m', copy.title);
  setText('hotspot-sub-m', copy.sub);
  setHref('hotspot-link-m', spot.href);
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const btn = document.getElementById('mobile-menu-btn');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');
  if (!menu || !btn) return;

  const isOpen = !menu.classList.contains('hidden');
  menu.classList.toggle('hidden', isOpen);
  btn.setAttribute('aria-expanded', String(!isOpen));
  if (iconMenu) iconMenu.classList.toggle('hidden', !isOpen);
  if (iconClose) iconClose.classList.toggle('hidden', isOpen);
}

function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const btn = document.getElementById('mobile-menu-btn');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');
  if (!menu) return;
  menu.classList.add('hidden');
  if (btn) btn.setAttribute('aria-expanded', 'false');
  if (iconMenu) iconMenu.classList.remove('hidden');
  if (iconClose) iconClose.classList.add('hidden');
}

function openResumeModal() {
  const modal = document.getElementById('resume-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeResumeModal() {
  const modal = document.getElementById('resume-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(`Copied: ${text}`));
  } else {
    const tmp = document.createElement('textarea');
    tmp.value = text;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    document.body.removeChild(tmp);
    showToast(`Copied: ${text}`);
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('opacity-0', 'translate-y-2');
  toast.classList.add('opacity-100', 'translate-y-0');

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    toast.classList.remove('opacity-100', 'translate-y-0');
  }, 2400);
}

document.addEventListener('click', (e) => {
  const modal = document.getElementById('resume-modal');
  if (modal && e.target === modal) {
    closeResumeModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeResumeModal();
    closeMobileMenu();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('navbar-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  renderHotspot(0);
});
