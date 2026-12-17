const appsData = [
  {
    id: 'orthoradio',
    title: 'OrthoRadio',
    platforms: ['pwa'],
    icon: 'https://dmcode9.github.io/OrthoRadio/orthoradio-favicon.svg',
    featured: true,
    description: 'Περιλαμβάνει ραδιοφωνικούς και διαδικτυακούς ορθόδοξους σταθμούς από Ελλάδα και Κύπρο.',
    links: {
      pwa: 'https://dmcode9.github.io/OrthoRadio/'
    },
    actionText: 'Άνοιγμα PWA'
  },
  {
    id: 'komposxoini',
    title: 'Ψηφιακό Κομποσχοίνι',
    platforms: ['pwa'],
    icon: 'https://dmcode9.github.io/Komposxoini/favicon.svg',
    featured: true,
    description: 'Μια ψηφιακή υλοποίηση του παραδοσιακού κομποσχοινιού για την υποστήριξη της νοεράς προσευχής.',
    links: {
      pwa: 'https://dmcode9.github.io/Komposxoini/'
    },
    actionText: 'Άνοιγμα PWA'
  },
  {
    id: 'mikroapodeipno',
    title: 'Μικρό Απόδειπνο',
    platforms: ['pwa'],
    icon: 'https://dmcode9.github.io/MikroApodeipno/favicon.svg',
    featured: false,
    description: 'Μια PWA εφαρμογή για την ανάγνωση της ακολουθίας του Μικρού Αποδείπνου με τους Χαιρετισμούς της Παναγίας.',
    links: {
      pwa: 'https://dmcode9.github.io/MikroApodeipno/'
    },
    actionText: 'Άνοιγμα PWA'
  },
  {
    id: 'multiplicationsgame',
    title: 'Παιχνίδι Προπαίδειας',
    platforms: ['pwa'],
    icon: 'https://dmcode9.github.io/MultiplicationsGame/icon-192x192.png',
    featured: false,
    description: 'Ένα διασκεδαστικό εκπαιδευτικό PWA παιχνίδι για την εξάσκηση και την εκμάθηση της προπαίδειας',
    links: {
      pwa: 'https://dmcode9.github.io/MultiplicationsGame/'
    },
    actionText: 'Παίξε Τώρα'
  },
  {
    id: 'hairetismoi',
    title: 'Χαιρετισμοί της Θεοτόκου',
    platforms: ['github', 'ios'],
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c9/35/dc/c935dc0f-4b42-8d43-936b-3fe6aa129f46/AppIcon-0-1x_U007ephone-0-0-0-1-0-85-220-0.png/256x256bb.png',
    featured: true,
    description: 'Οι τέσσερις στάσεις των Χαιρετισμών της Παναγίας και ο Ακάθιστος Ύμνος σε γραπτή και ηχητική μορφή.',
    links: {
      github: 'https://github.com/DMCode9/Xairetismoi/releases/latest',
      ipa: 'https://github.com/DMCode9/xairetismoi_ios/releases'
    }
  }
];

// Document Elements
const appsGrid = document.getElementById('apps-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('theme-toggle');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  setupAppsGallery();
  setupFilters();
  initChristmasDecorations();
});

// --- Theme Management ---
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    document.documentElement.className = savedTheme;
  } else {
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.className = systemPrefersDark ? 'dark' : 'light';
  }

  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.contains('dark') || 
                   (!document.documentElement.classList.contains('light') && 
                    window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    if (isDark) {
      document.documentElement.className = 'light';
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.className = 'dark';
      localStorage.setItem('theme', 'dark');
    }
  });
}

// --- Platform & Buttons Helpers ---
function getIconHtml(icon) {
  if (icon.startsWith('http') || icon.startsWith('./') || icon.startsWith('/') || icon.includes('.')) {
    return `<img src="${icon}" alt="Logo" class="app-logo-img" loading="lazy">`;
  }
  return icon;
}

function getBadgesHtml(platforms) {
  return platforms.map(platform => {
    let badgeClass = 'badge-pwa';
    let badgeIcon = `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.09 13.36 4 12.69 4 12s.09-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm1.02 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.17.64.26 1.31.26 2s-.09 1.36-.26 2h-3.38z"/>
    </svg>`;
    let badgeText = 'PWA';
    
    if (platform === 'android') {
      badgeClass = 'badge-android';
      badgeIcon = `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
        <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4483-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0004.5511-.4482.9997-.9993.9997zm-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5515 0 .9997.4482.9997.9993 0 .5511-.4482.9997-.9997.9997zm11.4045-6.02l1.9973-3.4592a.416.416 0 0 0-.1521-.5676.416.416 0 0 0-.5676.1521l-2.0223 3.503C15.5902 8.244 13.8533 7.85 12 7.85s-3.5902.394-5.1367 1.1004L4.841 5.4475a.416.416 0 0 0-.5676-.1521.416.416 0 0 0-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3436-4.1021-2.6892-7.5743-6.1185-9.4396z"/>
      </svg>`;
      badgeText = 'Android';
    } else if (platform === 'ios') {
      badgeClass = 'badge-ios';
      badgeIcon = `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.56-1.702z"/>
      </svg>`;
      badgeText = 'iOS';
    } else if (platform === 'github') {
      badgeClass = 'badge-android';
      badgeIcon = `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
        <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4483-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0004.5511-.4482.9997-.9993.9997zm-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5515 0 .9997.4482.9997.9993 0 .5511-.4482.9997-.9997.9997zm11.4045-6.02l1.9973-3.4592a.416.416 0 0 0-.1521-.5676.416.416 0 0 0-.5676.1521l-2.0223 3.503C15.5902 8.244 13.8533 7.85 12 7.85s-3.5902.394-5.1367 1.1004L4.841 5.4475a.416.416 0 0 0-.5676-.1521.416.416 0 0 0-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3436-4.1021-2.6892-7.5743-6.1185-9.4396z"/>
      </svg>`;
      badgeText = 'APK';
    }
    return `<span class="slide-badge ${badgeClass}">${badgeIcon} ${badgeText}</span>`;
  }).join('');
}

function getButtonsHtml(app) {
  let html = '<div class="card-actions-wrapper">';
  
  if (app.links.ios) {
    html += `
      <a href="${app.links.ios}" target="_blank" rel="noopener noreferrer" class="slide-action-btn btn-ios">
        <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.71,19.5 C17.88,20.74 17.0,21.95 15.66,21.97 C14.32,22.0 13.89,21.18 12.37,21.18 C10.84,21.18 10.37,21.95 9.1,22.0 C7.79,22.05 6.8,20.68 5.96,19.47 C4.25,17 2.94,12.45 4.7,9.39 C5.57,7.87 7.13,6.91 8.82,6.88 C10.1,6.86 11.32,7.75 12.11,7.75 C12.89,7.75 14.37,6.68 15.92,6.84 C16.57,6.87 18.39,7.1 19.56,8.82 C19.47,8.88 17.39,10.1 17.41,12.63 C17.44,15.65 20.06,16.66 20.1,16.67 C20.08,16.74 19.67,18.11 18.71,19.5 M15.97,4.17 C16.63,3.37 17.07,2.28 16.95,1 C16,1.04 14.9,1.6 14.24,2.38 C13.68,3.04 13.19,4.14 13.34,5.39 C14.39,5.47 15.4,4.88 15.97,4.17 Z"/>
        </svg>
        App Store
      </a>
    `;
  }
  if (app.links.ipa) {
    html += `
      <a href="${app.links.ipa}" target="_blank" rel="noopener noreferrer" class="slide-action-btn btn-ios">
        <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.71,19.5 C17.88,20.74 17.0,21.95 15.66,21.97 C14.32,22.0 13.89,21.18 12.37,21.18 C10.84,21.18 10.37,21.95 9.1,22.0 C7.79,22.05 6.8,20.68 5.96,19.47 C4.25,17 2.94,12.45 4.7,9.39 C5.57,7.87 7.13,6.91 8.82,6.88 C10.1,6.86 11.32,7.75 12.11,7.75 C12.89,7.75 14.37,6.68 15.92,6.84 C16.57,6.87 18.39,7.1 19.56,8.82 C19.47,8.88 17.39,10.1 17.41,12.63 C17.44,15.65 20.06,16.66 20.1,16.67 C20.08,16.74 19.67,18.11 18.71,19.5 M15.97,4.17 C16.63,3.37 17.07,2.28 16.95,1 C16,1.04 14.9,1.6 14.24,2.38 C13.68,3.04 13.19,4.14 13.34,5.39 C14.39,5.47 15.4,4.88 15.97,4.17 Z"/>
        </svg>
        IPA
      </a>
    `;
  }
  if (app.links.android) {
    html += `
      <a href="${app.links.android}" target="_blank" rel="noopener noreferrer" class="slide-action-btn btn-android">
        <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 5.27v13.46c0 .89 1 1.43 1.75.95l12.83-6.73a1.12 1.12 0 0 0 0-1.8L4.75 4.32A1.13 1.13 0 0 0 3 5.27z"/>
        </svg>
        Google Play
      </a>
    `;
  }
  if (app.links.pwa) {
    html += `
      <a href="${app.links.pwa}" target="_blank" rel="noopener noreferrer" class="slide-action-btn btn-pwa">
        <svg class="btn-icon" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
        ${app.actionText || 'Άνοιγμα PWA'}
      </a>
    `;
  }
  
  if (app.links.github) {
    html += `
      <a href="${app.links.github}" target="_blank" rel="noopener noreferrer" class="slide-action-btn btn-android">
        <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4483-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0004.5511-.4482.9997-.9993.9997zm-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5515 0 .9997.4482.9997.9993 0 .5511-.4482.9997-.9997.9997zm11.4045-6.02l1.9973-3.4592a.416.416 0 0 0-.1521-.5676.416.416 0 0 0-.5676.1521l-2.0223 3.503C15.5902 8.244 13.8533 7.85 12 7.85s-3.5902.394-5.1367 1.1004L4.841 5.4475a.416.416 0 0 0-.5676-.1521.416.416 0 0 0-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3436-4.1021-2.6892-7.5743-6.1185-9.4396z"/>
        </svg>
        ${app.actionText || 'APK'}
      </a>
    `;
  }
  
  html += '</div>';
  return html;
}

// --- Dynamic Rendering: Gallery ---
function setupAppsGallery() {
  appsGrid.innerHTML = '';
  
  const sortedApps = [...appsData].sort((a, b) => a.title.localeCompare(b.title, 'el'));
  
  sortedApps.forEach(app => {
    const card = document.createElement('article');
    card.className = `app-card`;
    card.dataset.type = app.platforms.join(' ');
    card.id = `card-${app.id}`;

    card.innerHTML = `
      <div class="card-header">
        <div class="card-icon">${getIconHtml(app.icon)}</div>
        <div class="card-title-area">
          <h3>${app.title}</h3>
          <div class="slide-badges-container">${getBadgesHtml(app.platforms)}</div>
        </div>
      </div>
      <div class="card-body">
        <p class="card-desc">${app.description}</p>
      </div>
      <div class="card-footer">
        ${getButtonsHtml(app)}
      </div>
    `;
    
    appsGrid.appendChild(card);
  });
}

// --- Filtering System ---
function setupFilters() {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      
      const filterValue = btn.dataset.filter;
      const cards = document.querySelectorAll('.app-card');
      
      cards.forEach(card => {
        const cardTypes = card.dataset.type.split(' ');
        const isMatch = filterValue === 'all' || 
                        cardTypes.includes(filterValue) || 
                        (filterValue === 'android' && cardTypes.includes('github'));
                        
        if (isMatch) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// --- Seasonal Christmas Decorations (Dec 6 - Jan 6) ---
function isChristmasSeason(date = new Date()) {
  const month = date.getMonth(); // 0 = Jan, 11 = Dec
  const day = date.getDate();
  return (month === 11 && day >= 6) || (month === 0 && day <= 6);
}

function initChristmasDecorations() {
  if (!isChristmasSeason()) return;

  document.documentElement.classList.add('christmas-season');

  // 1. Warm Christmas garland with fairy lights, baubles, and holly/mistletoe
  const garland = document.createElement('div');
  garland.className = 'christmas-garland';
  garland.setAttribute('aria-hidden', 'true');

  const wire = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  wire.setAttribute('class', 'garland-wire');
  wire.setAttribute('viewBox', '0 0 1200 24');
  wire.setAttribute('preserveAspectRatio', 'none');
  wire.innerHTML = `<path d="M0,4 Q150,20 300,4 T600,4 T900,4 T1200,4" fill="none" stroke="rgba(22, 101, 52, 0.55)" stroke-width="2.5"/>`;
  garland.appendChild(wire);

  const baubleColors = [
    { fill: '#dc2626', shine: '#fca5a5' }, // Crimson Red
    { fill: '#d97706', shine: '#fde68a' }, // Warm Gold
    { fill: '#15803d', shine: '#86efac' }, // Pine Green
    { fill: '#2563eb', shine: '#93c5fd' }  // Royal Blue
  ];

  const slotCount = window.innerWidth < 600 ? 11 : 21;
  for (let i = 0; i < slotCount; i++) {
    const item = document.createElement('div');
    item.className = 'garland-item';

    if (i % 4 === 0) {
      // Holly sprig (Γκι) with serrated leaves and berries
      item.innerHTML = `
        <svg class="garland-holly" viewBox="0 0 52 40">
          <g transform="translate(26 16) rotate(-28)">
            <path d="M0,0 C-5,-3 -9,-1 -12,-5 C-14,-2 -18,-3 -22,0 C-18,3 -14,2 -12,5 C-9,1 -5,3 0,0 Z" fill="#15803d"/>
            <line x1="-2" y1="0" x2="-19" y2="0" stroke="#86efac" stroke-width="0.9" opacity="0.65"/>
          </g>
          <g transform="translate(26 16) rotate(24)">
            <path d="M0,0 C5,-3 9,-1 12,-5 C14,-2 18,-3 22,0 C18,3 14,2 12,5 C9,1 5,3 0,0 Z" fill="#166534"/>
            <line x1="2" y1="0" x2="19" y2="0" stroke="#86efac" stroke-width="0.9" opacity="0.65"/>
          </g>
          <g transform="translate(26 16) rotate(88)">
            <path d="M0,0 C4,-3 8,-1 10,-4 C12,-1 15,-2 18,0 C15,2 12,1 10,4 C8,1 4,3 0,0 Z" fill="#14532d"/>
          </g>
          <circle cx="23.5" cy="18" r="3.2" fill="#dc2626"/>
          <circle cx="28.5" cy="18" r="3.2" fill="#dc2626"/>
          <circle cx="26" cy="14" r="3.3" fill="#ef4444"/>
          <circle cx="25" cy="13" r="0.9" fill="#fecaca"/>
          <circle cx="22.5" cy="17" r="0.8" fill="#fecaca"/>
          <circle cx="27.5" cy="17" r="0.8" fill="#fecaca"/>
        </svg>
      `;
    } else if (i % 4 === 2) {
      // Christmas Bauble (Μπάλα Χριστουγέννων)
      const color = baubleColors[Math.floor(i / 4) % baubleColors.length];
      item.innerHTML = `
        <svg class="garland-bauble" viewBox="0 0 32 44">
          <line x1="16" y1="0" x2="16" y2="8" stroke="#94a3b8" stroke-width="1.5"/>
          <rect x="12" y="8" width="8" height="4" rx="1.5" fill="#fbbf24"/>
          <circle cx="16" cy="24" r="12" fill="${color.fill}"/>
          <ellipse cx="12" cy="19" rx="3.5" ry="5" transform="rotate(-25 12 19)" fill="${color.shine}" opacity="0.55"/>
        </svg>
      `;
    } else if (i % 4 === 3) {
      // Hanging Golden Star + Warm Fairy Light
      item.innerHTML = `
        <span class="garland-fairy"></span>
        <svg class="garland-star" viewBox="0 0 24 28">
          <line x1="12" y1="0" x2="12" y2="6" stroke="#94a3b8" stroke-width="1.2"/>
          <polygon points="12,5 14.2,10.5 20,11 15.6,14.8 17,20.5 12,17.4 7,20.5 8.4,14.8 4,11 9.8,10.5" fill="#fbbf24" stroke="#f59e0b" stroke-width="0.8"/>
        </svg>
      `;
    } else {
      // Warm twinkling fairy light
      const fairy = document.createElement('span');
      fairy.className = 'garland-fairy';
      item.appendChild(fairy);
    }

    garland.appendChild(item);
  }
  document.body.appendChild(garland);

  // 1b. Festive corner holly & bauble accent on the Hero Banner card
  const heroBanner = document.querySelector('.hero-banner');
  if (heroBanner) {
    const cornerOrnament = document.createElement('div');
    cornerOrnament.className = 'hero-corner-ornament';
    cornerOrnament.setAttribute('aria-hidden', 'true');
    cornerOrnament.innerHTML = `
      <svg viewBox="0 0 80 72">
        <g transform="translate(52 18) rotate(-25)">
          <path d="M0,0 C-7,-4 -12,-1 -16,-6 C-19,-2 -24,-4 -30,0 C-24,4 -19,2 -16,6 C-12,1 -7,4 0,0 Z" fill="#15803d"/>
          <line x1="-3" y1="0" x2="-26" y2="0" stroke="#86efac" stroke-width="1" opacity="0.6"/>
        </g>
        <g transform="translate(52 18) rotate(35)">
          <path d="M0,0 C6,-4 11,-1 14,-5 C17,-2 22,-3 26,0 C22,3 17,2 14,5 C11,1 6,4 0,0 Z" fill="#166534"/>
          <line x1="3" y1="0" x2="22" y2="0" stroke="#86efac" stroke-width="1" opacity="0.6"/>
        </g>
        <line x1="48" y1="20" x2="48" y2="34" stroke="#94a3b8" stroke-width="1.4"/>
        <rect x="44" y="33" width="8" height="4" rx="1.5" fill="#fbbf24"/>
        <circle cx="48" cy="49" r="12" fill="#dc2626"/>
        <ellipse cx="44" cy="44" rx="3.2" ry="4.8" transform="rotate(-25 44 44)" fill="#fca5a5" opacity="0.55"/>
        <circle cx="49" cy="20" r="3.4" fill="#dc2626"/>
        <circle cx="55" cy="20" r="3.4" fill="#dc2626"/>
        <circle cx="52" cy="15.5" r="3.5" fill="#ef4444"/>
        <circle cx="51" cy="14.5" r="1" fill="#fecaca"/>
      </svg>
    `;
    heroBanner.appendChild(cornerOrnament);
  }

  // 2. Santa hat on the brand logo
  const brand = document.querySelector('.brand');
  if (brand) {
    const hat = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    hat.setAttribute('viewBox', '0 0 64 64');
    hat.setAttribute('class', 'christmas-hat');
    hat.setAttribute('aria-hidden', 'true');
    hat.innerHTML = `
      <path d="M12 42 C16 18, 36 8, 52 22 C44 26, 40 32, 44 42 Z" fill="#dc2626"/>
      <rect x="8" y="38" width="40" height="10" rx="5" fill="#f8fafc"/>
      <circle cx="53" cy="23" r="6" fill="#f8fafc"/>
    `;
    brand.appendChild(hat);
  }

  // 3. Gentle snowfall (skipped automatically via CSS if prefers-reduced-motion)
  const snowContainer = document.createElement('div');
  snowContainer.className = 'snow-container';
  snowContainer.setAttribute('aria-hidden', 'true');

  const flakeCount = window.innerWidth < 600 ? 18 : 32;
  for (let i = 0; i < flakeCount; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    const size = (Math.random() * 4 + 3).toFixed(1);
    const left = (Math.random() * 100).toFixed(2);
    const duration = (Math.random() * 7 + 8).toFixed(2);
    const delay = (Math.random() * -12).toFixed(2);
    const drift = ((Math.random() - 0.5) * 40).toFixed(1);
    const opacity = (Math.random() * 0.45 + 0.35).toFixed(2);

    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${left}%`;
    flake.style.opacity = opacity;
    flake.style.animationDuration = `${duration}s`;
    flake.style.animationDelay = `${delay}s`;
    flake.style.setProperty('--drift', `${drift}px`);

    snowContainer.appendChild(flake);
  }
  document.body.appendChild(snowContainer);
}
