/**
 * Bharat Darshan - Interactive India SVG Map System
 * Manages Vector Regions, Hover Effects, Keyboard Accessibility, Boundary-Safe Tooltips, Preview Panel Sync, and Navigation
 */

(function () {
  'use strict';

  // Master SVG paths and polygon definitions for India's 28 States and 8 UTs
  // Scaled cleanly for an 840x900 coordinate space viewBox
  const INDIA_MAP_SVG_PATHS = [
    // --- NORTH INDIA ---
    { id: "ladakh", svgId: "IN-LA", name: "Ladakh", type: "Union Territory", path: "M 290 35 L 360 40 L 420 85 L 430 140 L 390 170 L 340 160 L 305 130 L 285 85 Z", labelX: 350, labelY: 100 },
    { id: "jammu-kashmir", svgId: "IN-JK", name: "Jammu and Kashmir", type: "Union Territory", path: "M 230 85 L 285 85 L 305 130 L 275 165 L 225 155 L 215 110 Z", labelX: 255, labelY: 125 },
    { id: "himachal-pradesh", svgId: "IN-HP", name: "Himachal Pradesh", type: "State", path: "M 275 165 L 340 160 L 360 195 L 330 225 L 280 210 Z", labelX: 310, labelY: 190 },
    { id: "punjab", svgId: "IN-PB", name: "Punjab", type: "State", path: "M 225 155 L 275 165 L 280 210 L 245 235 L 210 200 Z", labelX: 245, labelY: 195 },
    { id: "chandigarh", svgId: "IN-CH", name: "Chandigarh", type: "Union Territory", path: "M 275 200 A 7 7 0 1 0 289 200 A 7 7 0 1 0 275 200 Z", isCircle: true, labelX: 282, labelY: 200 },
    { id: "uttarakhand", svgId: "IN-UK", name: "Uttarakhand", type: "State", path: "M 330 200 L 380 215 L 400 260 L 355 270 L 330 225 Z", labelX: 365, labelY: 240 },
    { id: "haryana", svgId: "IN-HR", name: "Haryana", type: "State", path: "M 245 220 L 295 210 L 320 255 L 285 285 L 245 255 Z", labelX: 275, labelY: 250 },
    { id: "delhi", svgId: "IN-DL", name: "Delhi (NCT)", type: "Union Territory", path: "M 292 250 A 8 8 0 1 0 308 250 A 8 8 0 1 0 292 250 Z", isCircle: true, labelX: 300, labelY: 250 },
    { id: "uttar-pradesh", svgId: "IN-UP", name: "Uttar Pradesh", type: "State", path: "M 320 255 L 400 260 L 460 300 L 515 315 L 470 375 L 385 365 L 340 330 L 325 280 Z", labelX: 410, labelY: 315 },

    // --- WEST & CENTRAL INDIA ---
    { id: "rajasthan", svgId: "IN-RJ", name: "Rajasthan", type: "State", path: "M 150 240 L 245 220 L 285 285 L 275 365 L 210 395 L 140 335 L 130 270 Z", labelX: 205, labelY: 310 },
    { id: "gujarat", svgId: "IN-GJ", name: "Gujarat", type: "State", path: "M 85 365 L 165 355 L 210 395 L 205 470 L 145 490 L 105 440 L 60 410 Z", labelX: 135, labelY: 425 },
    { id: "madhya-pradesh", svgId: "IN-MP", name: "Madhya Pradesh", type: "State", path: "M 275 365 L 385 365 L 465 375 L 450 450 L 365 475 L 270 455 L 210 395 Z", labelX: 340, labelY: 420 },
    { id: "chhattisgarh", svgId: "IN-CT", name: "Chhattisgarh", type: "State", path: "M 450 420 L 485 410 L 495 490 L 465 570 L 425 540 L 435 460 Z", labelX: 460, labelY: 490 },
    { id: "maharashtra", svgId: "IN-MH", name: "Maharashtra", type: "State", path: "M 185 475 L 270 455 L 365 475 L 425 540 L 355 600 L 255 600 L 180 540 Z", labelX: 275, labelY: 535 },
    { id: "goa", svgId: "IN-GA", name: "Goa", type: "State", path: "M 195 625 A 9 9 0 1 0 213 625 A 9 9 0 1 0 195 625 Z", isCircle: true, labelX: 204, labelY: 625 },
    { id: "dadra-nagar-haveli-daman-diu", svgId: "IN-DH", name: "Dadra and Nagar Haveli and Daman and Diu", type: "Union Territory", path: "M 170 480 A 7 7 0 1 0 184 480 A 7 7 0 1 0 170 480 Z", isCircle: true, labelX: 177, labelY: 480 },

    // --- EAST INDIA ---
    { id: "bihar", svgId: "IN-BR", name: "Bihar", type: "State", path: "M 515 315 L 590 320 L 595 375 L 510 385 L 470 375 Z", labelX: 545, labelY: 350 },
    { id: "jharkhand", svgId: "IN-JH", name: "Jharkhand", type: "State", path: "M 495 385 L 585 380 L 575 445 L 515 455 L 485 415 Z", labelX: 535, labelY: 415 },
    { id: "west-bengal", svgId: "IN-WB", name: "West Bengal", type: "State", path: "M 575 300 L 605 300 L 610 395 L 635 450 L 580 475 L 575 415 L 590 330 Z", labelX: 595, labelY: 410 },
    { id: "odisha", svgId: "IN-OR", name: "Odisha", type: "State", path: "M 485 460 L 575 445 L 585 515 L 525 560 L 465 520 Z", labelX: 530, labelY: 500 },

    // --- NORTH-EAST INDIA ---
    { id: "sikkim", svgId: "IN-SK", name: "Sikkim", type: "State", path: "M 590 270 L 615 270 L 615 295 L 590 295 Z", labelX: 602, labelY: 282 },
    { id: "assam", svgId: "IN-AS", name: "Assam", type: "State", path: "M 645 300 L 740 290 L 745 330 L 685 350 L 640 335 Z", labelX: 690, labelY: 315 },
    { id: "arunachal-pradesh", svgId: "IN-AR", name: "Arunachal Pradesh", type: "State", path: "M 670 240 L 760 230 L 795 280 L 735 290 L 670 280 Z", labelX: 730, labelY: 260 },
    { id: "nagaland", svgId: "IN-NL", name: "Nagaland", type: "State", path: "M 745 315 L 775 320 L 765 365 L 735 350 Z", labelX: 755, labelY: 340 },
    { id: "manipur", svgId: "IN-MN", name: "Manipur", type: "State", path: "M 730 365 L 765 365 L 755 415 L 725 405 Z", labelX: 745, labelY: 390 },
    { id: "mizoram", svgId: "IN-MZ", name: "Mizoram", type: "State", path: "M 705 415 L 735 415 L 730 475 L 700 465 Z", labelX: 718, labelY: 445 },
    { id: "tripura", svgId: "IN-TR", name: "Tripura", type: "State", path: "M 675 410 L 705 415 L 695 455 L 670 445 Z", labelX: 685, labelY: 430 },
    { id: "meghalaya", svgId: "IN-ML", name: "Meghalaya", type: "State", path: "M 640 335 L 700 335 L 695 365 L 635 365 Z", labelX: 665, labelY: 350 },

    // --- SOUTH INDIA ---
    { id: "telangana", svgId: "IN-TG", name: "Telangana", type: "State", path: "M 320 545 L 420 540 L 440 600 L 375 640 L 310 595 Z", labelX: 370, labelY: 590 },
    { id: "andhra-pradesh", svgId: "IN-AP", name: "Andhra Pradesh", type: "State", path: "M 375 640 L 440 600 L 515 570 L 465 675 L 385 735 L 345 680 Z", labelX: 430, labelY: 660 },
    { id: "karnataka", svgId: "IN-KA", name: "Karnataka", type: "State", path: "M 225 580 L 310 575 L 345 680 L 295 750 L 235 690 L 210 625 Z", labelX: 275, labelY: 665 },
    { id: "kerala", svgId: "IN-KL", name: "Kerala", type: "State", path: "M 255 725 L 295 745 L 310 820 L 280 845 L 255 780 Z", labelX: 275, labelY: 785 },
    { id: "tamil-nadu", svgId: "IN-TN", name: "Tamil Nadu", type: "State", path: "M 310 730 L 385 735 L 375 825 L 320 860 L 305 820 Z", labelX: 345, labelY: 795 },
    { id: "puducherry", svgId: "IN-PY", name: "Puducherry", type: "Union Territory", path: "M 380 765 A 7 7 0 1 0 394 765 A 7 7 0 1 0 380 765 Z", isCircle: true, labelX: 387, labelY: 765 },

    // --- ISLAND TERRITORIES ---
    { id: "lakshadweep", svgId: "IN-LD", name: "Lakshadweep", type: "Union Territory", path: "M 160 770 A 10 10 0 1 0 180 770 A 10 10 0 1 0 160 770 Z", isCircle: true, labelX: 170, labelY: 770 },
    { id: "andaman-nicobar", svgId: "IN-AN", name: "Andaman and Nicobar Islands", type: "Union Territory", path: "M 740 680 A 12 12 0 1 0 764 680 A 12 12 0 1 0 740 680 Z", isCircle: true, labelX: 752, labelY: 680 }
  ];

  // Tooltip & DOM handles
  let tooltipEl = null;
  let previewPanel = null;
  let mobileSelect = null;

  function initMap() {
    const mapContainer = document.getElementById('india-interactive-map-container');
    previewPanel = document.getElementById('map-preview-panel');
    mobileSelect = document.getElementById('mobile-state-select');

    if (!mapContainer) return;

    // Create Tooltip DOM if absent
    if (!tooltipEl) {
      tooltipEl = document.createElement('div');
      tooltipEl.className = 'map-tooltip';
      document.body.appendChild(tooltipEl);
    }

    // Build the SVG Canvas
    mapContainer.innerHTML = buildSvgElement();

    // Attach mouse & keyboard interaction events to all regions
    const regionEls = mapContainer.querySelectorAll('.map-region');
    regionEls.forEach(el => {
      const stateId = el.getAttribute('data-id');
      const dataItem = window.BHARAT_DATA ? window.BHARAT_DATA.find(d => d.id === stateId) : null;

      // Mouse events
      el.addEventListener('mouseenter', function (e) {
        highlightRegion(this);
        showTooltip(e, dataItem || { name: el.getAttribute('data-name'), region: 'India', tagline: '' });
        updatePreviewPanel(dataItem);
      });

      el.addEventListener('mousemove', function (e) {
        moveTooltip(e);
      });

      el.addEventListener('mouseleave', function () {
        unhighlightRegion(this);
        hideTooltip();
      });

      // Click to open detail page
      el.addEventListener('click', function () {
        if (dataItem && dataItem.page) {
          window.location.href = dataItem.page;
        }
      });

      // Keyboard navigation (Tab & Enter / Space)
      el.addEventListener('focus', function (e) {
        highlightRegion(this);
        updatePreviewPanel(dataItem);
      });

      el.addEventListener('blur', function () {
        unhighlightRegion(this);
      });

      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (dataItem && dataItem.page) {
            window.location.href = dataItem.page;
          }
        }
      });
    });

    // Populate Mobile State Selector
    if (mobileSelect && window.BHARAT_DATA) {
      let optionsHtml = '<option value="">-- Select a State or Union Territory --</option>';
      window.BHARAT_DATA.forEach(d => {
        optionsHtml += `<option value="${d.page}">${d.name} (${d.type} - ${d.region})</option>`;
      });
      mobileSelect.innerHTML = optionsHtml;

      mobileSelect.addEventListener('change', function () {
        if (this.value) {
          window.location.href = this.value;
        }
      });
    }

    // Set initial preview to Rajasthan
    if (window.BHARAT_DATA) {
      const defaultState = window.BHARAT_DATA.find(d => d.id === 'rajasthan') || window.BHARAT_DATA[0];
      updatePreviewPanel(defaultState);
    }
  }

  function buildSvgElement() {
    let svg = `
      <svg class="india-svg-map" viewBox="0 0 840 900" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive Cultural Map of India">
        <defs>
          <radialGradient id="bg-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFEAD9" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#FFF8ED" stop-opacity="0"/>
          </radialGradient>
          <filter id="map-drop-shadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#173B57" flood-opacity="0.12"/>
          </filter>
        </defs>
        
        <!-- Subtle background glow circle -->
        <circle cx="420" cy="450" r="390" fill="url(#bg-glow)" />

        <!-- Base interactive regions group -->
        <g id="india-regions" filter="url(#map-drop-shadow)">
    `;

    INDIA_MAP_SVG_PATHS.forEach(item => {
      const isUT = item.type === "Union Territory";
      svg += `
        <path class="map-region ${isUT ? 'ut-region' : ''}" 
              id="svg-${item.id}"
              data-id="${item.id}"
              data-name="${item.name}"
              data-type="${item.type}"
              d="${item.path}"
              tabindex="0"
              role="button"
              aria-label="${item.name}, ${item.type}">
        </path>
      `;
    });

    // Decorative Compass & Labels
    svg += `
        </g>
        
        <!-- Decorative Vintage Compass in Indian Ocean -->
        <g transform="translate(680, 800)" opacity="0.7">
          <circle cx="0" cy="0" r="34" fill="none" stroke="#C79A3B" stroke-width="1.5" stroke-dasharray="4,4" />
          <polygon points="0,-30 6,-8 0,0" fill="#E8751A" />
          <polygon points="0,-30 -6,-8 0,0" fill="#C79A3B" />
          <polygon points="0,30 6,8 0,0" fill="#173B57" />
          <polygon points="0,30 -6,8 0,0" fill="#8E9AAB" />
          <text x="-4" y="-34" font-family="'Cinzel', serif" font-size="12" font-weight="700" fill="#173B57">N</text>
        </g>

        <!-- Ocean Labels with Indian Cultural Font -->
        <text x="80" y="650" font-family="'Cinzel', serif" font-size="14" font-style="italic" font-weight="600" fill="#8E9AAB" opacity="0.8">Arabian Sea</text>
        <text x="640" y="580" font-family="'Cinzel', serif" font-size="14" font-style="italic" font-weight="600" fill="#8E9AAB" opacity="0.8">Bay of Bengal</text>
        <text x="350" y="880" font-family="'Cinzel', serif" font-size="14" font-style="italic" font-weight="600" fill="#8E9AAB" opacity="0.8">Indian Ocean</text>
      </svg>
    `;

    return svg;
  }

  function highlightRegion(el) {
    el.classList.add('active-region');
  }

  function unhighlightRegion(el) {
    el.classList.remove('active-region');
  }

  /**
   * Tooltip rendering with safe screen boundaries
   */
  function showTooltip(e, data) {
    if (!tooltipEl || !data) return;

    tooltipEl.innerHTML = `
      <div class="tooltip-title">${data.name}</div>
      <div class="tooltip-meta">📍 ${data.region || 'India'} • Capital: ${data.capital || 'N/A'}</div>
      <div class="tooltip-desc">${data.tagline ? `“${data.tagline}”` : 'Click to explore complete cultural story'}</div>
    `;

    tooltipEl.classList.add('visible');
    moveTooltip(e);
  }

  function moveTooltip(e) {
    if (!tooltipEl) return;

    const offset = 18;
    const tooltipWidth = tooltipEl.offsetWidth || 250;
    const tooltipHeight = tooltipEl.offsetHeight || 95;
    const winWidth = window.innerWidth;
    const winHeight = window.innerHeight;

    let left = e.clientX + offset;
    let top = e.clientY + offset;

    // Right screen edge safety
    if (left + tooltipWidth > winWidth - 15) {
      left = e.clientX - tooltipWidth - offset;
    }

    // Bottom screen edge safety
    if (top + tooltipHeight > winHeight - 15) {
      top = e.clientY - tooltipHeight - offset;
    }

    tooltipEl.style.left = `${Math.max(12, left)}px`;
    tooltipEl.style.top = `${Math.max(12, top)}px`;
  }

  function hideTooltip() {
    if (tooltipEl) {
      tooltipEl.classList.remove('visible');
    }
  }

  /**
   * Updates Live Preview Sidebar Panel on explore.html
   */
  function updatePreviewPanel(item) {
    if (!previewPanel || !item) return;

    const dancePreview = item.dance && item.dance[0] ? item.dance[0].name : 'Classical Traditions';
    const foodPreview = item.food && item.food[0] ? item.food[0].name : 'Heritage Dishes';
    const festPreview = item.festivals && item.festivals[0] ? item.festivals[0].name : 'Cultural Celebrations';
    const heroImage = item.heroImage || 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80';

    previewPanel.innerHTML = `
      <div class="preview-panel-header-image">
        <img src="${heroImage}" alt="${item.name}" loading="lazy">
        <span class="badge-tag preview-badge ${item.type === 'State' ? 'badge-blue' : 'badge-gold'}">
          ${item.type} • ${item.region}
        </span>
      </div>

      <div class="preview-panel-content">
        <h3 class="preview-title">${item.name}</h3>
        <div class="preview-tagline">“${item.tagline}”</div>
        <p class="preview-desc">${item.description.substring(0, 150)}...</p>

        <ul class="preview-highlights-list">
          <li class="preview-highlight-item"><span>🎭</span> <strong>Dance:</strong> ${dancePreview}</li>
          <li class="preview-highlight-item"><span>🍛</span> <strong>Cuisine:</strong> ${foodPreview}</li>
          <li class="preview-highlight-item"><span>🎉</span> <strong>Festival:</strong> ${festPreview}</li>
        </ul>

        <a href="${item.page}" class="btn btn-primary preview-cta-btn">
          Explore ${item.name} <span>→</span>
        </a>
      </div>
    `;
  }

  // Expose
  window.BharatMap = {
    init: initMap
  };

  document.addEventListener('DOMContentLoaded', initMap);
})();
