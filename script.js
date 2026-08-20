const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

const onScroll = () => {
  if (!nav) return;
  nav.classList.toggle('scrolled', window.scrollY > 14);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

const svgLogos = {
  haier: `<svg viewBox="0 0 150 40"><text x="8" y="29" font-family="'Noto Sans SC',sans-serif" font-size="26" font-weight="800" fill="#1f4ca3">Haier</text></svg>`,
  hp: `<svg viewBox="0 0 120 40"><circle cx="20" cy="20" r="14" fill="none" stroke="#0096d6" stroke-width="3"/><text x="52" y="27" font-family="'Plus Jakarta Sans',sans-serif" font-size="22" font-weight="800" fill="#0096d6">HP</text></svg>`,
  cmcc: `<svg viewBox="0 0 180 40"><path d="M19 9c8 0 13 5 13 11s-5 11-13 11S6 26 6 20 11 9 19 9z" fill="none" stroke="#0072ce" stroke-width="3"/><text x="42" y="27" font-family="'Noto Sans SC',sans-serif" font-size="20" font-weight="700" fill="#0072ce">中国移动</text></svg>`,
  aliyun: `<svg viewBox="0 0 170 40"><path d="M20 9H8v22h12" fill="none" stroke="#ff6a00" stroke-width="4"/><path d="M38 9h-12v22h12" fill="none" stroke="#ff6a00" stroke-width="4"/><text x="56" y="28" font-family="'Noto Sans SC',sans-serif" font-size="20" font-weight="700" fill="#ff6a00">阿里云</text></svg>`,
  goer: `<svg viewBox="0 0 170 40"><circle cx="18" cy="20" r="12" fill="none" stroke="#5b6cff" stroke-width="3"/><path d="M18 8v24M6 20h24" stroke="#5b6cff" stroke-width="3"/><text x="42" y="27" font-family="'Plus Jakarta Sans',sans-serif" font-size="22" font-weight="800" fill="#3347c6">Goertek</text></svg>`,
  cosmo: `<svg viewBox="0 0 180 40"><path d="M18 7l12 7v12l-12 7-12-7V14z" fill="none" stroke="#1aa3a3" stroke-width="3"/><text x="42" y="27" font-family="'Plus Jakarta Sans',sans-serif" font-size="20" font-weight="800" fill="#138282">COSMOPlat</text></svg>`,
  rrs: `<svg viewBox="0 0 150 40"><path d="M8 13l10-5 10 5-10 5z" fill="none" stroke="#f08300" stroke-width="2.6" stroke-linejoin="round"/><path d="M8 13v11l10 5 10-5V13" fill="none" stroke="#f08300" stroke-width="2.6" stroke-linejoin="round"/><path d="M18 18v11" stroke="#f08300" stroke-width="2.4"/><text x="38" y="28" font-family="'Noto Sans SC',sans-serif" font-size="20" font-weight="700" fill="#e07b00">日日顺</text></svg>`
};

const partners = [
  { svg: svgLogos.haier },
  { svg: svgLogos.hp, img: 'assets/partner-hp.png' },
  { svg: svgLogos.cmcc, img: 'assets/partner-cmcc.png' },
  { svg: svgLogos.aliyun },
  { svg: svgLogos.goer },
  { img: 'assets/partner-tsingtao.png' },
  { svg: svgLogos.cosmo },
  { svg: svgLogos.rrs, img: 'assets/partner-rrs.png' }
];

const partnerGrid = document.getElementById('partnerGrid');
if (partnerGrid) {
  partnerGrid.innerHTML = partners.map((partner) => {
    const inner = partner.img ? `<img src="${partner.img}" alt="合作伙伴标识" />` : partner.svg;
    return `<div class="pcard${partner.dark ? ' pcard-dark' : ''}">${inner}</div>`;
  }).join('');
}

const trustTrack = document.getElementById('trustTrack');
if (trustTrack) {
  trustTrack.innerHTML = [svgLogos.haier, svgLogos.hp, svgLogos.cmcc, svgLogos.aliyun, svgLogos.goer, svgLogos.cosmo]
    .map((logo) => `<div class="plogo">${logo}</div>`).join('');
}

const IS = 'stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const industries = [
  ['家电制造', '智能制造与产线数字化', `<svg viewBox="0 0 32 32"><path d="M5 27V14l7 4V14l7 4V8l8 4v15z" ${IS}/><path d="M5 27h22" ${IS}/></svg>`],
  ['工业互联网', '设备互联与数据驱动', `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="3.4" ${IS}/><circle cx="6" cy="7" r="2.4" ${IS}/><circle cx="26" cy="7" r="2.4" ${IS}/><circle cx="6" cy="25" r="2.4" ${IS}/><circle cx="26" cy="25" r="2.4" ${IS}/><path d="M8 8.5l5.5 5M24 8.5l-5.5 5M8 23.5l5.5-5M24 23.5l-5.5-5" ${IS}/></svg>`],
  ['医疗设备', '全生命周期合规管理', `<svg viewBox="0 0 32 32"><path d="M4 16h6l2-5 4 10 2-5h6" ${IS}/><rect x="3" y="6" width="26" height="20" rx="4" ${IS}/></svg>`],
  ['新能源', '电站智慧运维与分析', `<svg viewBox="0 0 32 32"><circle cx="16" cy="14" r="5" ${IS}/><path d="M16 4v3M16 21v3M6 14h3M23 14h3M9 7l2 2M23 7l-2 2M9 21l2-2M23 21l-2-2" ${IS}/><path d="M11 28h10" ${IS}/></svg>`],
  ['智能物流', '全链路履约与时效', `<svg viewBox="0 0 32 32"><path d="M3 9h14v12H3z" ${IS}/><path d="M17 13h6l4 4v4h-10z" ${IS}/><circle cx="9" cy="24" r="2.4" ${IS}/><circle cx="22" cy="24" r="2.4" ${IS}/></svg>`],
  ['企业服务', '数字中台与一体化协同', `<svg viewBox="0 0 32 32"><path d="M5 27V6h12v21M17 27V13h10v14" ${IS}/><path d="M9 11h4M9 16h4M9 21h4M21 18h2M21 22h2M3 27h26" ${IS}/></svg>`]
];

const indGrid = document.getElementById('indGrid');
if (indGrid) {
  indGrid.innerHTML = industries.map(([name, desc, icon], index) => (
    `<article class="ind reveal" style="--d:${index * 0.06}s"><div class="ind-ic">${icon}</div><h3>${name}</h3><p>${desc}</p></article>`
  )).join('');
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
