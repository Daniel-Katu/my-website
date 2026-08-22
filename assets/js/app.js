/**
 * JUST ARCHITECTURE | PROMED CONSULTING ENTERPRISE
 * STRATEGIC JOINT PLATFORM - APPLICATION LOGIC & DATA
 */

const PROJECTS_DATA = [
  {
    id: 'meh-novena',
    category: 'healthcare',
    title: 'Mount Elizabeth Novena Hospital',
    location: 'Singapore',
    scale: '333 Beds | Benchmark Specialist Hospital',
    value: 'Regional Benchmark',
    role: 'MEQ Planning & Biomedical Budgeting',
    image: 'image/MEH-01.jpg',
    badge: 'Tertiary Healthcare',
    description: 'Benchmark high-end private tertiary hospital requiring precise clinical space programming, Room Data Sheets (RDS) preparation, biomedical budgeting, and vendor technical integration.',
    impact: 'Synchronized medical equipment architectural interfaces before civil construction, eliminating clinical rework.'
  },
  {
    id: 'gleneagles-sg',
    category: 'healthcare',
    title: 'Gleneagles Hospital',
    location: 'Singapore',
    scale: 'SGD 150M Value',
    value: 'SGD 150M',
    role: 'MEQ Planning & Operational Commissioning',
    image: 'image/GHL-01.jpg',
    badge: 'Tertiary Healthcare',
    description: 'Senior executive oversight of complex multi-department medical equipment planning, procurement advisory, and comprehensive operational Testing & Commissioning (T&C).',
    impact: 'Delivered mission-critical diagnostic imaging, sterile operating theatre suites, and intensive care biomedical infrastructure.'
  },
  {
    id: 'gleneagles-medini',
    category: 'healthcare',
    title: 'Gleneagles Medini Hospital',
    location: 'Johor, Malaysia',
    scale: 'RM 400M Greenfield Development',
    value: 'RM 400M',
    role: 'Medical Planning & Project Management',
    image: 'image/GHL-01.jpg',
    badge: 'Greenfield Hospital',
    description: 'Comprehensive greenfield tertiary hospital medical planning, functional clinical department stacking, clean/dirty flow segregation, and full project management.',
    impact: 'Achieved complete alignment with Ministry of Health (MOH) licensing standards and international clinical guidelines.'
  },
  {
    id: 'paragon-hospital',
    category: 'healthcare',
    title: 'Paragon Specialist Hospital',
    location: 'Sabah, Malaysia',
    scale: 'RM 290M Hospital Development',
    value: 'RM 290M',
    role: 'Medical Planning & MEQ Engineering',
    image: 'image/Paragon Hospital.jpg',
    badge: 'Specialist Hospital',
    description: 'End-to-end clinical space planning, medical equipment specification, procurement tendering advisory, and hospital engineering readiness testing.',
    impact: 'Streamlined patient journeys and clinical staff workflow across outpatient, surgical, and inpatient wards.'
  },
  {
    id: 'selgate-hospital',
    category: 'healthcare',
    title: 'Selgate Specialist Hospital',
    location: 'Sepang, Malaysia',
    scale: 'RM 92M Healthcare Development',
    value: 'RM 92M',
    role: 'Project Management & Advisory',
    image: 'image/Paragon Hospital.jpg',
    badge: 'State Healthcare',
    description: 'Comprehensive project management advisory, engineering interface management, and statutory licensing coordination for state healthcare group expansion.',
    impact: 'Maintained strict schedule governance and technical compliance across heavy MEP and clinical construction packages.'
  },
  {
    id: 'siloam-gleneagles',
    category: 'healthcare',
    title: 'Siloam Gleneagles Hospital',
    location: 'Jakarta, Indonesia',
    scale: 'USD 48M Expansion & Fitout',
    value: 'USD 48M',
    role: 'Medical Planning & Departmental Layouts',
    image: 'image/GHL-01.jpg',
    badge: 'International Healthcare',
    description: 'International cross-border medical planning in a high-volume metropolitan healthcare environment, optimizing departmental throughput and ICU capacity.',
    impact: 'Optimized high-traffic outpatient access and integrated advanced diagnostic cardiology and oncology suites.'
  },
  {
    id: 'hanh-phuc-hospital',
    category: 'healthcare',
    title: 'Bệnh viện Quốc tế Hạnh Phúc (Hanh Phuc International Hospital)',
    location: 'Binh Duong / Ho Chi Minh City, Vietnam',
    scale: 'USD 40.9M Specialized Facility',
    value: 'USD 40.9M',
    role: 'Medical Planning & MEQ Advisory',
    image: 'image/HPH-01.jpg',
    badge: 'Women & Children Facility',
    description: 'Specialized clinical layout planning, mother-and-child suite design, neonatal intensive care unit (NICU) programming, and medical equipment procurement.',
    impact: 'Established Vietnam premier international-standard women and children hospital facility.'
  },
  {
    id: 'mirage-lake',
    category: 'residential',
    title: 'Mirage by the Lake',
    location: 'Cyberjaya, Malaysia',
    scale: 'RM 185M Master Planned Community',
    value: 'RM 185M',
    role: 'Architectural Design & Master Planning',
    image: 'image/Mix Development2.jpg',
    badge: 'Luxury Residential',
    description: 'High-end gated residential sanctuary comprising luxury condominiums, contemporary landed villas, cascading water features, and clubhouse facilities.',
    impact: 'Created an award-winning eco-luxury residential enclave with high natural ventilation and landscape integration.'
  },
  {
    id: 'paragon-cyberjaya',
    category: 'commercial',
    title: 'Paragon Cyberjaya',
    location: 'Cyberjaya, Malaysia',
    scale: 'RM 63M Mixed Commercial Hub',
    value: 'RM 63M',
    role: 'Architectural & Commercial Design',
    image: 'image/Mix Development3.jpg',
    badge: 'Commercial & Retail',
    description: 'Modern commercial corporate suites, boutique retail galleries, and integrated lifestyle plaza designed to green building certification standards.',
    impact: 'Dynamic commercial frontage with energy-efficient building envelopes and optimized public plazas.'
  },
  {
    id: 'km1-east',
    category: 'residential',
    title: 'KM1 East',
    location: 'Bukit Jalil, Kuala Lumpur',
    scale: 'RM 103M High-Rise Development',
    value: 'RM 103M',
    role: 'Architectural Design',
    image: 'image/Mix Development4.jpg',
    badge: 'High-Rise Residential',
    description: 'Exclusive 27-storey dual-tower luxury residential development featuring private lift lobbies, sky gardens, and complex structural cantilevers.',
    impact: 'Iconic skyline presence with panoramic golf-course vistas and refined acoustic privacy.'
  },
  {
    id: 'yenso-park',
    category: 'masterplanning',
    title: 'Yen So Park C2 Township',
    location: 'Hanoi, Vietnam',
    scale: 'VND 98.3B Township Component',
    value: 'VND 98.3B',
    role: 'International Master Planning & Architecture',
    image: 'image/Mix Development2.jpg',
    badge: 'Township Master Plan',
    description: 'International master-planned urban township featuring three 29-storey residential towers, commercial podiums, and expansive parkland integration.',
    impact: 'Delivered high-density urban living harmonized with lakefront ecological conservation.'
  },
  {
    id: 'spice-hotel',
    category: 'hospitality',
    title: 'SP Setia SPICE Hotel',
    location: 'Penang, Malaysia',
    scale: 'RM 300M Iconic Hotel & MICE',
    value: 'RM 300M',
    role: 'Architectural Design Management',
    image: 'image/Resort.jpg',
    badge: 'Hospitality & Convention',
    description: '25-storey landmark hospitality development integrated directly with the Subterranean Penang International Convention and Exhibition (SPICE) centre, comprising 453 luxury suites.',
    impact: 'Major regional MICE hub featuring a green roof canopy, grand ballroom, and high-efficiency hospitality logistics.'
  },
  {
    id: 'seri-pilmoor',
    category: 'residential',
    title: 'Sime Darby Seri Pilmoor',
    location: 'Ara Damansara, Malaysia',
    scale: 'RM 469M Luxury Enclave',
    value: 'RM 469M',
    role: 'Architectural & Master Planning',
    image: 'image/Mix Development3.jpg',
    badge: 'Luxury Bungalow Enclave',
    description: 'Prestigious low-density luxury residential enclave spanning 108 bespoke bungalows and semi-detached villas surrounded by lush bio-diverse landscape waterways.',
    impact: 'Benchmark sustainable landed residential development with rainwater harvesting and solar-ready architecture.'
  },
  {
    id: 'rivertree-serdang',
    category: 'commercial',
    title: '20 Rivertree Serdang',
    location: 'Serdang, Selangor, Malaysia',
    scale: 'Award Winning Commercial Hub',
    value: 'Director Track Record',
    role: 'Commercial Architecture & Urban Planning',
    image: 'image/Mix-D1.jpg',
    badge: 'Award Winner',
    description: 'Bespoke lifestyle commercial shop-office development recipient of the Prestigious Developer Best Commercial Development Award.',
    impact: 'High-yield commercial hub with wide street frontages, pedestrian connectivity, and modern architectural façades.'
  }
];

const LEADERSHIP_DATA = {
  justArchitecture: [
    {
      name: 'Ar. Justin Lee',
      title: 'Principal Director & Founder',
      entity: 'JUST Architecture SDN BHD',
      credentials: 'B.Arch (Univ. of Tasmania) • Registered Architect (LAM / PAM)',
      bio: 'Over 20 years of architectural leadership directing private residential sanctuaries, high-density commercial hubs, and complex township master plans across Malaysia and regional Asia.'
    },
    {
      name: 'Ar. Chung Pui Gin',
      title: 'Director',
      entity: 'JUST Architecture SDN BHD',
      credentials: 'B.Sc HBP, B.Arch, M.LA • Registered Architect (LAM / PAM)',
      bio: 'Specialist in landscape urbanism, master planning design management, and contractual dispute administration with an extensive portfolio in high-value mixed developments.'
    },
    {
      name: 'Tpr. Lim Boon Hiang',
      title: 'Director | Registered Town Planner',
      entity: 'JUST Architecture SDN BHD',
      credentials: 'M.Town Planning (USM) • Registered Town Planner (LPBM / MIP)',
      bio: 'Over 20 years of master urban planning leadership with top national conglomerates (YTL, Lion Group, Berjaya), specializing in statutory approvals and large-scale zoning strategies.'
    },
    {
      name: 'David Ng Tat Wei',
      title: 'Director',
      entity: 'JUST Architecture SDN BHD',
      credentials: '21+ Years Architectural & Project Design Management',
      bio: 'Over two decades of extensive design management experience directing landmark high-rise residential towers, five-star luxury hotels, and commercial flagship assets.'
    }
  ],
  promedConsulting: [
    {
      name: 'Mr. Benjamin Kong',
      title: 'Managing Director & Founder',
      entity: 'PROMED Consulting Enterprise',
      credentials: '25+ Years Dedicated Healthcare Industry Experience',
      bio: 'Recognized regional authority in hospital space programming, functional clinical flow optimization, medical equipment planning, and end-to-end healthcare facility commissioning.'
    },
    {
      name: 'Mr. Daniel Katugaha',
      title: 'Director (Special Projects) — Medical Planning & MEQ',
      entity: 'PROMED Consulting Enterprise',
      credentials: '35+ Years Regional Healthcare C-Suite & Engineering Executive',
      bio: 'Senior C-suite veteran across top healthcare corporations (IHH / Gleneagles, Parkway Holdings, Siloam Hospitals). Specialist in medical equipment budgeting, Room Data Sheets (RDS), and biomedical systems integration.'
    },
    {
      name: 'Ms. Kende Chiew',
      title: 'Director (Project Management)',
      entity: 'PROMED Consulting Enterprise',
      credentials: '15+ Years Healthcare Project Management & Clinical Advisory',
      bio: 'Expertise in hospital project management governance, clinical space programming, medical equipment procurement scheduling, and comprehensive statutory T&C execution.'
    },
    {
      name: 'Mr. Amir Ashraf',
      title: 'Project Manager',
      entity: 'PROMED Consulting Enterprise',
      credentials: '18+ Years Heavy Construction & Clinical Engineering',
      bio: 'Seasoned healthcare project manager and recognized technical authority in medical gas piping systems (MGPS), specialized clean air HVAC, and hospital infrastructure interfaces.'
    }
  ]
};

const AWARDS_DATA = [
  {
    year: '2024',
    title: 'PAM AWARD — BEST COMMERCIAL MIXED DEVELOPMENT',
    organization: 'Pertubuhan Akitek Malaysia (PAM)',
    category: 'Architecture & Commercial Excellence',
    image: 'image/Award1.jpg',
    description: 'Recognized for architectural distinction, environmental harmony, and functional commercial design excellence.'
  },
  {
    year: '2023',
    title: 'THE STAR PROPERTY AWARD — BEST AFFORDABLE HOUSING',
    organization: 'The Star Property Awards',
    category: 'Master Planning & Residential',
    image: 'image/Award2.jpg',
    description: 'Honored for innovative urban planning, cost-effective spatial layout, and high-quality community infrastructure.'
  },
  {
    year: '2018',
    title: 'PROPERTY INSIGHT AWARD — BEST COMMERCIAL DEVELOPMENT',
    organization: 'Property Insight Prestigious Developer Awards (PIPDA)',
    category: 'Commercial Innovation',
    image: 'image/Award3.jpg',
    description: 'Awarded for landmark commercial planning, modern aesthetic detailing, and high economic viability.'
  },
  {
    year: '2015',
    title: 'BEST COMMERCIAL DEVELOPMENT AWARD (20 RIVERTREE SERDANG)',
    organization: 'Malaysia Property Insight Prestigious Developer Awards',
    category: "Director's Track Record",
    image: 'image/Mix-D1.jpg',
    description: "Celebrated director's milestone for commercial lifestyle development and urban revitalisation in Serdang."
  }
];

const INSIGHTS_DATA = [
  {
    id: 'ins-1',
    category: 'Healthcare Planning',
    title: 'Eliminating Mid-Construction Architectural & Clinical Reworks in Hospital Projects',
    author: 'PROMED Clinical Planning Group',
    readTime: '6 min read',
    excerpt: 'How synchronizing medical equipment Room Data Sheets (RDS) natively with architectural and MEP engineering grids prevents catastrophic late-stage redesign costs.',
    tag: 'Technical Advisory'
  },
  {
    id: 'ins-2',
    category: 'Medical Equipment',
    title: 'Medical Equipment (MEQ) & Biomedical Gas Interfacing in Modern Surgical Suites',
    author: 'Engineering Advisory Team',
    readTime: '8 min read',
    excerpt: 'A comprehensive technical overview of structural ceiling pendant loadings, laminar flow requirements, and medical gas manifold sizing for hybrid operating theatres.',
    tag: 'Clinical Engineering'
  },
  {
    id: 'ins-3',
    category: 'Master Planning',
    title: 'Greenfield vs Brownfield Hospital Development: Strategic Spatial Realities',
    author: 'JUST Architecture + PROMED',
    readTime: '5 min read',
    excerpt: 'Balancing virgin site master planning with the operational continuity constraints of live hospital expansion and phased clinical refurbishment.',
    tag: 'Development Strategy'
  },
  {
    id: 'ins-4',
    category: 'Smart Healthcare',
    title: 'Designing for Bio-Resilience: Isolation Zones & Infection Control in Post-Pandemic Facilities',
    author: 'Hospital Planning Advisory',
    readTime: '7 min read',
    excerpt: 'Integrating dual-mode negative pressure ventilation, emergency department biosecurity lockdown zones, and automated AGV clinical logistics paths.',
    tag: 'Smart Infrastructure'
  }
];

const TRANSLATIONS = {
  en: {
    'brand-tag': 'STRATEGIC JOINT PLATFORM',
    'hero-tag': 'Two Specialist Practices. One Integrated Platform. Flexible by Design Intent.',
    'hero-title': 'CREATING INTELLIGENT HEALTHCARE ENVIRONMENTS',
    'hero-subtitle': 'Enabling Better Clinical Outcomes Through Innovation, Smart Technology and Human-Centred Design.',
    'btn-services': 'EXPLORE OUR SERVICES',
    'btn-projects': 'VIEW OUR PROJECTS',
    'btn-contact': 'LET'S DISCUSS YOUR NEXT PROJECT',
    'exec-quote': '“By uniting architectural master planning natively with biomedical engineering and clinical operational leadership, we eliminate costly mid-construction re-works and accelerate facility commissioning.”',
    'exec-author': '— JUST ARCHITECTURE | PROMED CONSULTING STRATEGIC JOINT PLATFORM',
    'nav-home': 'HOME',
    'nav-about': 'ABOUT',
    'nav-services': 'SERVICES',
    'nav-healthcare': 'HEALTHCARE',
    'nav-projects': 'PROJECTS',
    'nav-people': 'PEOPLE',
    'nav-awards': 'AWARDS',
    'nav-insights': 'INSIGHTS',
    'nav-contact': 'CONTACT'
  },
  zh: {
    'brand-tag': '战略联合平台',
    'hero-tag': '两家专业机构 · 一个整合平台 · 依需求灵活定制',
    'hero-title': '打造智能化医疗与健康环境',
    'hero-subtitle': '通过创新、智慧科技与以人为本的设计赋能卓越临床成效',
    'btn-services': '探索专业服务',
    'btn-projects': '浏览代表项目',
    'btn-contact': '洽谈项目合作',
    'exec-quote': '“通过将建筑总体规划与生物医学工程及临床运营管理深度融合，从根本上杜绝施工中期的昂贵返工，加速医疗机构的高效交付与执照审批。”',
    'exec-author': '— JUST ARCHITECTURE | 普康医疗咨询 (PROMED) 战略联合平台',
    'nav-home': '首页',
    'nav-about': '关于我们',
    'nav-services': '专业服务',
    'nav-healthcare': '医疗专区',
    'nav-projects': '项目业绩',
    'nav-people': '核心团队',
    'nav-awards': '荣誉奖项',
    'nav-insights': '行业洞察',
    'nav-contact': '联系我们'
  },
  bm: {
    'brand-tag': 'PLATFORM STRATEGIK BERSAMA',
    'hero-tag': 'Dua Firma Pakar. Satu Platform Bersepadu. Fleksibel Berdasarkan Keperluan.',
    'hero-title': 'MEREKABENTUK PERSEKITARAN KESIHATAN PINTAR',
    'hero-subtitle': 'Meningkatkan Hasil Klinikal Melalui Inovasi, Teknologi Pintar dan Reka Bentuk Berpusatkan Manusia.',
    'btn-services': 'TEROKAI PERKHIDMATAN',
    'btn-projects': 'LIHAT PROJEK KAMI',
    'btn-contact': 'BINCANGKAN PROJEK ANDA',
    'exec-quote': '“Dengan menggabungkan perancangan seni bina bersama kejuruteraan bioperubatan dan kepimpinan operasi klinikal, kami menghapuskan kerja semula yang mahal semasa pembinaan dan mempercepatkan pentauliahan fasiliti.”',
    'exec-author': '— JUST ARCHITECTURE | PROMED CONSULTING PLATFORM STRATEGIK BERSAMA',
    'nav-home': 'UTAMA',
    'nav-about': 'TENTANG KAMI',
    'nav-services': 'PERKHIDMATAN',
    'nav-healthcare': 'PENJAGAAN KESIHATAN',
    'nav-projects': 'PROJEK',
    'nav-people': 'KEPIMPINAN',
    'nav-awards': 'ANUGERAH',
    'nav-insights': 'PANDANGAN',
    'nav-contact': 'HUBUNGI'
  },
  vn: {
    'brand-tag': 'NỀN TẢNG LIÊN KẾT CHIẾN LƯỢC',
    'hero-tag': 'Hai Đơn Vị Chuyên Sâu. Một Nền Tảng Tích Hợp. Linh Hoạt Theo Nhu Cầu.',
    'hero-title': 'KIẾN TẠO MÔI TRƯỜNG Y TẾ THÔNG MINH',
    'hero-subtitle': 'Nâng cao hiệu quả lâm sàng thông qua đổi mới, công nghệ thông minh và thiết kế lấy con người làm trung tâm.',
    'btn-services': 'KHÁM PHÁ DỊCH VỤ',
    'btn-projects': 'XEM DỰ ÁN TIÊU BIỂU',
    'btn-contact': 'TRAO ĐỔI DỰ ÁN',
    'exec-quote': '“Bằng cách kết hợp quy hoạch kiến trúc với kỹ thuật y sinh và vận hành lâm sàng, chúng tôi loại bỏ các sửa đổi tốn kém trong quá trình thi công và đẩy nhanh tiến độ đưa cơ sở vào hoạt động.”',
    'exec-author': '— JUST ARCHITECTURE | PROMED CONSULTING LIÊN KẾT CHIẾN LƯỢC',
    'nav-home': 'TRANG CHỦ',
    'nav-about': 'GIỚI THIỆU',
    'nav-services': 'DỊCH VỤ',
    'nav-healthcare': 'Y TẾ CHUYÊN SÂU',
    'nav-projects': 'DỰ ÁN',
    'nav-people': 'LÃNH ĐẠO',
    'nav-awards': 'GIẢI THƯỞNG',
    'nav-insights': 'GÓC NHÌN CHUYÊN MÔN',
    'nav-contact': 'LIÊN HỆ'
  }
};

let currentLang = 'en';

function showPage(pageId) {
  const pages = document.querySelectorAll('.page-content');
  pages.forEach(p => {
    p.classList.add('hidden-view');
  });

  const targetPage = document.getElementById('page-' + pageId);
  if (targetPage) {
    targetPage.classList.remove('hidden-view');
  }

  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    if (link.getAttribute('data-target') === pageId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  if (history.pushState) {
    history.pushState(null, null, '#' + pageId);
  } else {
    location.hash = '#' + pageId;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  const overlay = document.getElementById('mobile-menu-overlay');
  const panel = document.getElementById('mobile-menu-panel');
  if (!overlay || !panel) return;
  
  if (overlay.classList.contains('hidden')) {
    overlay.classList.remove('hidden');
    setTimeout(() => {
      panel.classList.remove('translate-x-full');
    }, 10);
  } else {
    panel.classList.add('translate-x-full');
    setTimeout(() => {
      overlay.classList.add('hidden');
    }, 300);
  }
}

function selectAndClose(pageId) {
  showPage(pageId);
  toggleMobileMenu();
}

function changeLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (TRANSLATIONS[lang][key]) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });

  const select = document.getElementById('langSelect');
  if (select) select.value = lang;
}

const HERO_BACKGROUNDS = [
  {
    url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop',
    title: 'Hospital Interior & Advanced Clinical Suites'
  },
  {
    url: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=2000&auto=format&fit=crop',
    title: 'Surgical & Diagnostic Engineering Technology'
  },
  {
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop',
    title: 'Architectural Master Planning & Modern Enclaves'
  }
];

let heroIndex = 0;
let heroTimer = null;

function setHeroBackground(index) {
  heroIndex = index % HERO_BACKGROUNDS.length;
  const heroBg = document.getElementById('hero-bg-layer');
  if (heroBg) {
    heroBg.style.backgroundImage = `url('${HERO_BACKGROUNDS[heroIndex].url}')`;
  }
  
  const dots = document.querySelectorAll('.hero-dot');
  dots.forEach((dot, idx) => {
    if (idx === heroIndex) {
      dot.classList.add('bg-copper-gold', 'w-8');
      dot.classList.remove('bg-white/40', 'w-2.5');
    } else {
      dot.classList.remove('bg-copper-gold', 'w-8');
      dot.classList.add('bg-white/40', 'w-2.5');
    }
  });
}

function startHeroAutoRotate() {
  if (heroTimer) clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    setHeroBackground(heroIndex + 1);
  }, 9000);
}

function renderProjects(filter = 'all') {
  const container = document.getElementById('projectsGrid');
  if (!container) return;

  const filtered = filter === 'all' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === filter);

  container.innerHTML = filtered.map(p => `
    <div class="bg-white rounded-lg overflow-hidden border border-slate-200 shadow-sm hover-card-elevate flex flex-col justify-between cursor-pointer group" onclick="openProjectModal('${p.id}')">
      <div>
        <div class="h-52 bg-slate-900 relative overflow-hidden">
          <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" onerror="this.src='image/Mix-D1.jpg'">
          <div class="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-transparent to-transparent opacity-60"></div>
          <span class="absolute top-3 left-3 bg-navy-dark/80 backdrop-blur-md text-copper-accent border border-copper-gold/30 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded">
            ${p.badge}
          </span>
          <span class="absolute bottom-3 right-3 text-white text-xs font-semibold drop-shadow">
            ${p.value}
          </span>
        </div>
        <div class="p-5">
          <div class="text-[11px] font-bold text-copper-gold uppercase tracking-wider mb-1">${p.location}</div>
          <h3 class="text-base font-bold text-navy-primary group-hover:text-copper-gold transition leading-snug mb-2">${p.title}</h3>
          <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">${p.description}</p>
        </div>
      </div>
      <div class="px-5 pb-5 pt-0 border-t border-slate-100 mt-auto flex items-center justify-between">
        <span class="text-[11px] font-semibold text-slate-500">${p.role}</span>
        <span class="text-xs font-bold text-copper-gold group-hover:translate-x-1 transition duration-200">Details &rarr;</span>
      </div>
    </div>
  `).join('');

  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    if (btn.getAttribute('data-filter') === filter) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function filterProjects(category) {
  renderProjects(category);
}

function openProjectModal(projectId) {
  const project = PROJECTS_DATA.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('projectModalContent');

  modalBody.innerHTML = `
    <div class="relative bg-slate-900 h-64 sm:h-80 w-full overflow-hidden">
      <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover" onerror="this.src='image/Mix-D1.jpg'">
      <div class="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-transparent"></div>
      <div class="absolute bottom-6 left-6 right-6 text-white">
        <span class="inline-block bg-copper-gold text-navy-dark text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded mb-2">
          ${project.badge}
        </span>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-white leading-tight">${project.title}</h2>
        <p class="text-sm text-copper-accent font-medium mt-1">${project.location} • Scale: ${project.scale}</p>
      </div>
    </div>
    <div class="p-6 sm:p-8 space-y-6">
      <div class="grid sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
        <div>
          <span class="text-[11px] font-bold text-slate-500 uppercase block">Professional Scope</span>
          <span class="text-sm font-bold text-navy-primary">${project.role}</span>
        </div>
        <div>
          <span class="text-[11px] font-bold text-slate-500 uppercase block">Project Value / Scale</span>
          <span class="text-sm font-bold text-copper-hover">${project.value} (${project.scale})</span>
        </div>
      </div>

      <div>
        <h4 class="text-xs font-bold text-navy-primary uppercase tracking-wider mb-2">Project Overview &amp; Specifications</h4>
        <p class="text-sm text-slate-700 leading-relaxed">${project.description}</p>
      </div>

      <div>
        <h4 class="text-xs font-bold text-navy-primary uppercase tracking-wider mb-2">Clinical / Engineering Impact</h4>
        <p class="text-sm text-slate-700 leading-relaxed bg-copper-tint p-4 rounded border-l-4 border-copper-gold">${project.impact}</p>
      </div>

      <div class="pt-4 border-t border-slate-200 flex justify-between items-center">
        <span class="text-xs text-slate-500">Verified Corporate Profile Reference</span>
        <button onclick="closeProjectModal()" class="bg-navy-primary hover:bg-copper-gold text-white hover:text-navy-dark px-5 py-2 rounded text-xs font-bold uppercase tracking-wider transition">
          Close Window
        </button>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  setTimeout(() => {
    modal.classList.add('modal-open');
  }, 10);
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  modal.classList.remove('modal-open');
  setTimeout(() => {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }, 300);
}

function renderLeadership() {
  const justContainer = document.getElementById('justLeadershipGrid');
  const promedContainer = document.getElementById('promedLeadershipGrid');

  if (justContainer) {
    justContainer.innerHTML = LEADERSHIP_DATA.justArchitecture.map(leader => `
      <div class="bg-white p-6 rounded-lg border border-slate-200 shadow-sm hover-card-elevate border-t-4 border-navy-primary flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-[10px] font-bold text-copper-gold uppercase tracking-wider">${leader.entity}</span>
          </div>
          <h4 class="text-lg font-bold text-navy-primary">${leader.name}</h4>
          <p class="text-xs font-bold text-copper-hover mb-2">${leader.title}</p>
          <p class="text-[11px] font-medium text-slate-500 mb-3 bg-slate-50 p-2 rounded">${leader.credentials}</p>
          <p class="text-xs text-slate-600 leading-relaxed">${leader.bio}</p>
        </div>
      </div>
    `).join('');
  }

  if (promedContainer) {
    promedContainer.innerHTML = LEADERSHIP_DATA.promedConsulting.map(leader => `
      <div class="bg-white p-6 rounded-lg border border-slate-200 shadow-sm hover-card-elevate border-t-4 border-copper-gold flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-[10px] font-bold text-copper-gold uppercase tracking-wider">${leader.entity}</span>
          </div>
          <h4 class="text-lg font-bold text-navy-primary">${leader.name}</h4>
          <p class="text-xs font-bold text-copper-hover mb-2">${leader.title}</p>
          <p class="text-[11px] font-medium text-slate-500 mb-3 bg-slate-50 p-2 rounded">${leader.credentials}</p>
          <p class="text-xs text-slate-600 leading-relaxed">${leader.bio}</p>
        </div>
      </div>
    `).join('');
  }
}

function renderAwards() {
  const container = document.getElementById('awardsGrid');
  if (!container) return;

  container.innerHTML = AWARDS_DATA.map(award => `
    <div class="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden hover-card-elevate flex flex-col">
      <div class="h-44 bg-slate-800 relative overflow-hidden">
        <img src="${award.image}" alt="${award.title}" class="w-full h-full object-cover" onerror="this.src='image/Award1.jpg'">
        <div class="absolute inset-0 bg-navy-dark/40"></div>
        <span class="absolute top-3 right-3 bg-copper-gold text-navy-dark font-extrabold text-xs px-2.5 py-1 rounded shadow">
          ${award.year}
        </span>
      </div>
      <div class="p-5 flex-grow flex flex-col justify-between">
        <div>
          <span class="text-[10px] font-bold text-copper-gold uppercase tracking-widest block mb-1">${award.category}</span>
          <h4 class="text-sm font-bold text-navy-primary leading-snug mb-2">${award.title}</h4>
          <p class="text-xs font-medium text-slate-500 mb-2">${award.organization}</p>
          <p class="text-xs text-slate-600 leading-relaxed">${award.description}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function renderInsights() {
  const container = document.getElementById('insightsGrid');
  if (!container) return;

  container.innerHTML = INSIGHTS_DATA.map(item => `
    <div class="bg-white p-6 rounded-lg border border-slate-200 shadow-sm hover-card-elevate flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between text-[11px] mb-3">
          <span class="font-bold text-copper-gold uppercase tracking-wider bg-copper-tint px-2.5 py-0.5 rounded">${item.category}</span>
          <span class="text-slate-400 font-medium">${item.readTime}</span>
        </div>
        <h4 class="text-base font-bold text-navy-primary leading-snug mb-2 hover:text-copper-gold cursor-pointer transition">${item.title}</h4>
        <p class="text-xs text-slate-600 leading-relaxed mb-4">${item.excerpt}</p>
      </div>
      <div class="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
        <span class="font-semibold text-slate-500">${item.author}</span>
        <span class="font-bold text-copper-gold hover:underline cursor-pointer">Read Briefing &rarr;</span>
      </div>
    </div>
  `).join('');
}

function setEngagementTab(mode) {
  const btnIntegrated = document.getElementById('btn-tab-integrated');
  const btnSelected = document.getElementById('btn-tab-selected');
  const panelIntegrated = document.getElementById('panel-engagement-integrated');
  const panelSelected = document.getElementById('panel-engagement-selected');

  if (!btnIntegrated || !btnSelected || !panelIntegrated || !panelSelected) return;

  if (mode === 'integrated') {
    btnIntegrated.classList.add('bg-copper-gold', 'text-navy-dark', 'font-bold');
    btnIntegrated.classList.remove('bg-navy-light', 'text-slate-300');
    btnSelected.classList.add('bg-navy-light', 'text-slate-300');
    btnSelected.classList.remove('bg-copper-gold', 'text-navy-dark', 'font-bold');
    
    panelIntegrated.classList.remove('hidden');
    panelSelected.classList.add('hidden');
  } else {
    btnSelected.classList.add('bg-copper-gold', 'text-navy-dark', 'font-bold');
    btnSelected.classList.remove('bg-navy-light', 'text-slate-300');
    btnIntegrated.classList.add('bg-navy-light', 'text-slate-300');
    btnIntegrated.classList.remove('bg-copper-gold', 'text-navy-dark', 'font-bold');

    panelSelected.classList.remove('hidden');
    panelIntegrated.classList.add('hidden');
  }
}

function handleContactSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const name = form.querySelector('#contact-name').value.trim();
  const email = form.querySelector('#contact-email').value.trim();
  
  if (!name || !email) {
    alert('Please provide your name and email address.');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.innerHTML = 'Submitting Enquiry...';

  setTimeout(() => {
    form.reset();
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Enquiry Transmitted Successfully ✓';
    submitBtn.classList.remove('bg-copper-gold', 'text-navy-dark');
    submitBtn.classList.add('bg-emerald-600', 'text-white');

    setTimeout(() => {
      submitBtn.innerHTML = 'TRANSMIT PROJECT ENQUIRY &rarr;';
      submitBtn.classList.add('bg-copper-gold', 'text-navy-dark');
      submitBtn.classList.remove('bg-emerald-600', 'text-white');
    }, 4000);
  }, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  renderProjects('all');
  renderLeadership();
  renderAwards();
  renderInsights();
  startHeroAutoRotate();

  const hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById('page-' + hash)) {
    showPage(hash);
  } else {
    showPage('home');
  }
});
