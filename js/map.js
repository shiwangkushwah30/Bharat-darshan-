/**
 * Bharat Darshan - Realistic Interactive Political Map of India
 * High-precision vector cartography modeled after authentic Indian educational political map posters.
 * Features:
 * - Accurate 28 States & 8 UT boundaries with classic political map pastel colors
 * - Neighboring countries, coastal contours, ocean labels, and island archipelagos
 * - Capital pins & national capital marker with interactive toggles
 * - Interactive zoom/pan engine, quick region filters, and instant state search
 * - Synchronized live preview sidebar card & cursor-following rich tooltip
 */

(function () {
  'use strict';

  // State & UT high-precision cartographic dataset with distinct political colors & capital coordinates
  const INDIA_POLITICAL_MAP_DATA = [
    // ================= NORTH INDIA =================
    {
      id: "ladakh",
      svgId: "IN-LA",
      name: "Ladakh",
      type: "Union Territory",
      region: "North India",
      capital: "Leh",
      color: "#BBD9EC",
      borderColor: "#7CA7C7",
      labelX: 425,
      labelY: 125,
      capX: 430,
      capY: 140,
      path: "M 345,45 C 375,30 420,40 455,60 C 490,80 525,100 520,135 C 515,165 480,180 445,190 C 410,200 375,190 355,165 C 350,150 355,130 340,110 C 330,95 330,70 345,45 Z"
    },
    {
      id: "jammu-kashmir",
      svgId: "IN-JK",
      name: "Jammu and Kashmir",
      type: "Union Territory",
      region: "North India",
      capital: "Srinagar / Jammu",
      color: "#D8E9F6",
      borderColor: "#8FB2CE",
      labelX: 290,
      labelY: 145,
      capX: 295,
      capY: 155,
      path: "M 285,95 C 310,80 335,80 345,100 C 355,120 350,145 355,165 C 340,185 315,200 290,205 C 265,200 250,180 250,155 C 250,130 265,110 285,95 Z"
    },
    {
      id: "himachal-pradesh",
      svgId: "IN-HP",
      name: "Himachal Pradesh",
      type: "State",
      region: "North India",
      capital: "Shimla",
      color: "#CFEAD9",
      borderColor: "#7FB394",
      labelX: 370,
      labelY: 235,
      capX: 360,
      capY: 245,
      path: "M 340,185 C 365,180 395,190 425,205 C 430,225 420,250 405,270 C 385,280 360,280 345,260 C 335,240 330,210 340,185 Z"
    },
    {
      id: "punjab",
      svgId: "IN-PB",
      name: "Punjab",
      type: "State",
      region: "North India",
      capital: "Chandigarh",
      color: "#FFF3B3",
      borderColor: "#D4B94B",
      labelX: 285,
      labelY: 250,
      capX: 280,
      capY: 245,
      path: "M 275,205 C 300,200 325,215 335,235 C 340,255 330,280 310,295 C 285,300 265,285 255,260 C 255,235 260,215 275,205 Z"
    },
    {
      id: "chandigarh",
      svgId: "IN-CH",
      name: "Chandigarh",
      type: "Union Territory",
      region: "North India",
      capital: "Chandigarh",
      color: "#E74C3C",
      borderColor: "#962D22",
      isUTMarker: true,
      labelX: 342,
      labelY: 258,
      capX: 338,
      capY: 258,
      path: "M 335,255 A 5 5 0 1 0 345,255 A 5 5 0 1 0 335,255 Z"
    },
    {
      id: "uttarakhand",
      svgId: "IN-UK",
      name: "Uttarakhand",
      type: "State",
      region: "North India",
      capital: "Dehradun",
      color: "#E8DCF5",
      borderColor: "#A78AC5",
      labelX: 430,
      labelY: 265,
      capX: 410,
      capY: 270,
      path: "M 395,225 C 425,215 455,235 480,265 C 485,290 465,315 435,325 C 405,325 390,300 395,270 C 390,250 385,235 395,225 Z"
    },
    {
      id: "haryana",
      svgId: "IN-HR",
      name: "Haryana",
      type: "State",
      region: "North India",
      capital: "Chandigarh",
      color: "#FEEAD0",
      borderColor: "#D8A869",
      labelX: 320,
      labelY: 310,
      capX: 325,
      capY: 295,
      path: "M 310,270 C 335,255 350,275 365,290 C 375,315 365,345 350,360 C 330,365 305,350 295,330 C 290,305 295,285 310,270 Z"
    },
    {
      id: "delhi",
      svgId: "IN-DL",
      name: "Delhi (NCT)",
      type: "Union Territory",
      region: "North India",
      capital: "New Delhi",
      color: "#E67E22",
      borderColor: "#A04000",
      isCapitalMarker: true,
      isUTMarker: true,
      labelX: 375,
      labelY: 335,
      capX: 358,
      capY: 332,
      path: "M 353,328 A 7 7 0 1 0 367,328 A 7 7 0 1 0 353,328 Z"
    },
    {
      id: "uttar-pradesh",
      svgId: "IN-UP",
      name: "Uttar Pradesh",
      type: "State",
      region: "North India",
      capital: "Lucknow",
      color: "#D8F6E3",
      borderColor: "#84C89D",
      labelX: 475,
      labelY: 375,
      capX: 485,
      capY: 385,
      path: "M 365,300 C 400,285 450,295 500,320 C 550,340 590,365 605,405 C 600,435 565,465 520,470 C 475,475 435,465 405,445 C 375,420 360,380 355,345 C 355,325 360,310 365,300 Z"
    },

    // ================= WEST INDIA =================
    {
      id: "rajasthan",
      svgId: "IN-RJ",
      name: "Rajasthan",
      type: "State",
      region: "West India",
      capital: "Jaipur",
      color: "#FCE5B8",
      borderColor: "#CFA04E",
      labelX: 255,
      labelY: 375,
      capX: 315,
      capY: 365,
      path: "M 235,280 C 275,265 310,285 330,325 C 345,360 330,410 305,445 C 280,475 235,490 195,475 C 160,455 145,410 155,365 C 165,325 200,295 235,280 Z"
    },
    {
      id: "gujarat",
      svgId: "IN-GJ",
      name: "Gujarat",
      type: "State",
      region: "West India",
      capital: "Gandhinagar",
      color: "#FADAD7",
      borderColor: "#D28E86",
      labelX: 165,
      labelY: 515,
      capX: 215,
      capY: 505,
      path: "M 135,455 C 175,445 220,460 245,490 C 260,520 250,560 225,585 C 205,600 180,595 155,575 C 130,550 100,530 95,495 C 90,470 110,460 135,455 Z"
    },
    {
      id: "dadra-nagar-haveli-daman-diu",
      svgId: "IN-DH",
      name: "Dadra & Nagar Haveli and Daman & Diu",
      type: "Union Territory",
      region: "West India",
      capital: "Daman",
      color: "#F39C12",
      borderColor: "#935116",
      isUTMarker: true,
      labelX: 185,
      labelY: 590,
      capX: 205,
      capY: 588,
      path: "M 200,584 A 6 6 0 1 0 212,584 A 6 6 0 1 0 200,584 Z"
    },
    {
      id: "maharashtra",
      svgId: "IN-MH",
      name: "Maharashtra",
      type: "State",
      region: "West India",
      capital: "Mumbai",
      color: "#E8DCF5",
      borderColor: "#9E7BBD",
      labelX: 310,
      labelY: 635,
      capX: 220,
      capY: 635,
      path: "M 215,585 C 255,565 315,560 380,575 C 445,595 465,635 440,680 C 410,725 350,740 290,735 C 240,730 205,690 200,645 C 195,615 200,595 215,585 Z"
    },
    {
      id: "goa",
      svgId: "IN-GA",
      name: "Goa",
      type: "State",
      region: "West India",
      capital: "Panaji",
      color: "#F8B7B0",
      borderColor: "#BA4A00",
      isUTMarker: true,
      labelX: 250,
      labelY: 768,
      capX: 232,
      capY: 765,
      path: "M 226,760 A 8 8 0 1 0 242,760 A 8 8 0 1 0 226,760 Z"
    },

    // ================= CENTRAL & EAST INDIA =================
    {
      id: "madhya-pradesh",
      svgId: "IN-MP",
      name: "Madhya Pradesh",
      type: "State",
      region: "Central India",
      capital: "Bhopal",
      color: "#D8F3E2",
      borderColor: "#6CBE86",
      labelX: 380,
      labelY: 495,
      capX: 365,
      capY: 505,
      path: "M 290,445 C 340,430 405,435 465,450 C 515,465 525,505 500,545 C 470,580 415,590 355,575 C 295,560 265,520 265,480 C 265,455 275,445 290,445 Z"
    },
    {
      id: "chhattisgarh",
      svgId: "IN-CT",
      name: "Chhattisgarh",
      type: "State",
      region: "Central India",
      capital: "Raipur",
      color: "#FEF7CE",
      borderColor: "#CEBE43",
      labelX: 495,
      labelY: 605,
      capX: 485,
      capY: 585,
      path: "M 480,480 C 515,475 535,500 540,540 C 545,585 530,640 505,685 C 480,720 460,705 450,660 C 445,610 455,540 470,500 C 475,490 475,485 480,480 Z"
    },
    {
      id: "bihar",
      svgId: "IN-BR",
      name: "Bihar",
      type: "State",
      region: "East India",
      capital: "Patna",
      color: "#FEF4CC",
      borderColor: "#C5B23B",
      labelX: 600,
      labelY: 415,
      capX: 595,
      capY: 420,
      path: "M 550,375 C 595,365 640,375 665,400 C 675,425 660,455 630,470 C 595,480 560,470 540,445 C 530,420 535,390 550,375 Z"
    },
    {
      id: "jharkhand",
      svgId: "IN-JH",
      name: "Jharkhand",
      type: "State",
      region: "East India",
      capital: "Ranchi",
      color: "#E5F9F4",
      borderColor: "#74C1B0",
      labelX: 595,
      labelY: 495,
      capX: 590,
      capY: 490,
      path: "M 545,455 C 585,445 625,455 655,480 C 665,510 645,545 615,555 C 580,565 545,545 530,515 C 525,485 535,465 545,455 Z"
    },
    {
      id: "odisha",
      svgId: "IN-OR",
      name: "Odisha",
      type: "State",
      region: "East India",
      capital: "Bhubaneswar",
      color: "#FDE8D0",
      borderColor: "#CB9457",
      labelX: 575,
      labelY: 615,
      capX: 605,
      capY: 610,
      path: "M 525,550 C 570,535 620,545 650,575 C 670,610 655,655 615,690 C 575,715 535,690 510,650 C 495,615 505,570 525,550 Z"
    },
    {
      id: "west-bengal",
      svgId: "IN-WB",
      name: "West Bengal",
      type: "State",
      region: "East India",
      capital: "Kolkata",
      color: "#E6F4FC",
      borderColor: "#6CAFD4",
      labelX: 660,
      labelY: 535,
      capX: 650,
      capY: 545,
      path: "M 640,355 C 660,350 670,370 660,395 C 645,420 640,460 650,500 C 675,520 685,555 675,595 C 655,615 630,605 620,570 C 620,530 615,485 630,440 C 635,405 630,375 640,355 Z"
    },

    // ================= NORTH-EAST INDIA =================
    {
      id: "sikkim",
      svgId: "IN-SK",
      name: "Sikkim",
      type: "State",
      region: "North-East India",
      capital: "Gangtok",
      color: "#D6EAF8",
      borderColor: "#5DADE2",
      labelX: 650,
      labelY: 335,
      capX: 650,
      capY: 345,
      path: "M 640,325 C 655,320 665,330 665,350 C 660,365 645,365 635,355 C 630,340 635,330 640,325 Z"
    },
    {
      id: "assam",
      svgId: "IN-AS",
      name: "Assam",
      type: "State",
      region: "North-East India",
      capital: "Dispur",
      color: "#D8F6E3",
      borderColor: "#74C69D",
      labelX: 755,
      labelY: 415,
      capX: 730,
      capY: 410,
      path: "M 695,385 C 740,375 790,380 825,400 C 830,425 805,445 770,455 C 730,460 700,440 685,420 C 680,400 685,390 695,385 Z"
    },
    {
      id: "arunachal-pradesh",
      svgId: "IN-AR",
      name: "Arunachal Pradesh",
      type: "State",
      region: "North-East India",
      capital: "Itanagar",
      color: "#FEF7CE",
      borderColor: "#D4C345",
      labelX: 810,
      labelY: 325,
      capX: 775,
      capY: 365,
      path: "M 715,330 C 765,305 825,300 875,325 C 910,350 905,385 865,400 C 825,400 780,380 740,360 C 720,350 710,340 715,330 Z"
    },
    {
      id: "nagaland",
      svgId: "IN-NL",
      name: "Nagaland",
      type: "State",
      region: "North-East India",
      capital: "Kohima",
      color: "#FBDCD8",
      borderColor: "#C96D61",
      labelX: 845,
      labelY: 420,
      capX: 840,
      capY: 425,
      path: "M 825,395 C 845,390 865,400 870,420 C 875,445 855,465 835,460 C 825,440 820,415 825,395 Z"
    },
    {
      id: "manipur",
      svgId: "IN-MN",
      name: "Manipur",
      type: "State",
      region: "North-East India",
      capital: "Imphal",
      color: "#E8DCF5",
      borderColor: "#9B75BF",
      labelX: 840,
      labelY: 485,
      capX: 835,
      capY: 475,
      path: "M 825,460 C 845,455 865,465 865,490 C 865,515 845,535 825,525 C 815,505 815,480 825,460 Z"
    },
    {
      id: "mizoram",
      svgId: "IN-MZ",
      name: "Mizoram",
      type: "State",
      region: "North-East India",
      capital: "Aizawl",
      color: "#D8F3E2",
      borderColor: "#66BB7F",
      labelX: 800,
      labelY: 555,
      capX: 800,
      capY: 540,
      path: "M 790,515 C 815,510 825,530 825,560 C 820,590 795,605 780,590 C 775,565 775,535 790,515 Z"
    },
    {
      id: "tripura",
      svgId: "IN-TR",
      name: "Tripura",
      type: "State",
      region: "North-East India",
      capital: "Agartala",
      color: "#FDEBD0",
      borderColor: "#D39F57",
      labelX: 760,
      labelY: 525,
      capX: 755,
      capY: 518,
      path: "M 750,495 C 770,490 785,505 780,530 C 775,555 755,560 745,540 C 740,520 740,505 750,495 Z"
    },
    {
      id: "meghalaya",
      svgId: "IN-ML",
      name: "Meghalaya",
      type: "State",
      region: "North-East India",
      capital: "Shillong",
      color: "#FEF7CE",
      borderColor: "#C5B23B",
      labelX: 730,
      labelY: 440,
      capX: 735,
      capY: 435,
      path: "M 690,425 C 730,420 765,425 770,445 C 765,465 725,465 690,460 C 675,445 675,430 690,425 Z"
    },

    // ================= SOUTH INDIA =================
    {
      id: "telangana",
      svgId: "IN-TG",
      name: "Telangana",
      type: "State",
      region: "South India",
      capital: "Hyderabad",
      color: "#D8EDFA",
      borderColor: "#68A5CA",
      labelX: 410,
      labelY: 710,
      capX: 405,
      capY: 715,
      path: "M 360,670 C 410,650 460,660 480,695 C 490,730 465,770 420,780 C 375,785 340,755 340,715 C 340,690 345,675 360,670 Z"
    },
    {
      id: "andhra-pradesh",
      svgId: "IN-AP",
      name: "Andhra Pradesh",
      type: "State",
      region: "South India",
      capital: "Amaravati",
      color: "#FEF3CC",
      borderColor: "#D3B737",
      labelX: 470,
      labelY: 790,
      capX: 465,
      capY: 775,
      path: "M 425,745 C 475,720 535,700 580,725 C 570,775 520,830 465,865 C 420,890 380,875 375,835 C 375,795 400,765 425,745 Z"
    },
    {
      id: "karnataka",
      svgId: "IN-KA",
      name: "Karnataka",
      type: "State",
      region: "South India",
      capital: "Bengaluru",
      color: "#D8F6E3",
      borderColor: "#6EB98F",
      labelX: 310,
      labelY: 820,
      capX: 355,
      capY: 845,
      path: "M 255,730 C 300,720 345,740 365,775 C 385,820 375,875 340,915 C 300,940 260,910 245,860 C 235,810 240,760 255,730 Z"
    },
    {
      id: "kerala",
      svgId: "IN-KL",
      name: "Kerala",
      type: "State",
      region: "South India",
      capital: "Thiruvananthapuram",
      color: "#A9DFBF",
      borderColor: "#4CA56C",
      labelX: 300,
      labelY: 960,
      capX: 335,
      capY: 1010,
      path: "M 275,890 C 295,880 320,910 325,950 C 330,990 335,1030 315,1045 C 300,1035 285,990 275,950 C 265,920 265,900 275,890 Z"
    },
    {
      id: "tamil-nadu",
      svgId: "IN-TN",
      name: "Tamil Nadu",
      type: "State",
      region: "South India",
      capital: "Chennai",
      color: "#FBDCD8",
      borderColor: "#D27B70",
      labelX: 410,
      labelY: 935,
      capX: 455,
      capY: 860,
      path: "M 350,855 C 400,845 450,855 470,885 C 480,935 440,995 390,1045 C 350,1070 330,1050 330,1010 C 335,955 330,900 350,855 Z"
    },
    {
      id: "puducherry",
      svgId: "IN-PY",
      name: "Puducherry",
      type: "Union Territory",
      region: "South India",
      capital: "Puducherry",
      color: "#E74C3C",
      borderColor: "#922B21",
      isUTMarker: true,
      labelX: 475,
      labelY: 900,
      capX: 462,
      capY: 896,
      path: "M 457,892 A 6 6 0 1 0 469,892 A 6 6 0 1 0 457,892 Z"
    },

    // ================= ISLAND TERRITORIES =================
    {
      id: "lakshadweep",
      svgId: "IN-LD",
      name: "Lakshadweep",
      type: "Union Territory",
      region: "Islands",
      capital: "Kavaratti",
      color: "#48C9B0",
      borderColor: "#1E8449",
      isUTMarker: true,
      labelX: 185,
      labelY: 965,
      capX: 200,
      capY: 975,
      path: "M 190,930 A 4 4 0 1 0 198,930 A 4 4 0 1 0 190,930 Z M 195,960 A 5 5 0 1 0 205,960 A 5 5 0 1 0 195,960 Z M 200,995 A 4 4 0 1 0 208,995 A 4 4 0 1 0 200,995 Z M 208,1035 A 4 4 0 1 0 216,1035 A 4 4 0 1 0 208,1035 Z"
    },
    {
      id: "andaman-nicobar",
      svgId: "IN-AN",
      name: "Andaman and Nicobar Islands",
      type: "Union Territory",
      region: "Islands",
      capital: "Port Blair",
      color: "#5DADE2",
      borderColor: "#2874A6",
      isUTMarker: true,
      labelX: 840,
      labelY: 885,
      capX: 865,
      capY: 890,
      path: "M 855,815 C 865,815 870,835 865,855 C 860,875 855,895 860,915 C 865,935 860,950 855,950 C 850,950 850,920 850,880 C 850,845 850,815 855,815 Z M 870,980 A 6 6 0 1 0 882,980 A 6 6 0 1 0 870,980 Z M 880,1030 A 7 7 0 1 0 894,1030 A 7 7 0 1 0 880,1030 Z"
    }
  ];

  // Neighboring Countries cartography for geographic realism
  const NEIGHBOR_COUNTRIES = [
    { name: "PAKISTAN", x: 120, y: 260, path: "M 40,110 L 260,80 L 240,240 L 130,340 L 70,440 L 20,440 Z" },
    { name: "AFGHANISTAN", x: 180, y: 50, path: "M 130,20 L 250,10 L 260,70 L 170,80 Z" },
    { name: "CHINA / TIBET", x: 620, y: 150, path: "M 480,20 L 920,20 L 950,280 L 880,270 L 720,290 L 660,300 L 620,250 L 480,170 Z" },
    { name: "NEPAL", x: 500, y: 290, path: "M 450,270 L 590,315 L 630,340 L 580,360 L 450,315 Z" },
    { name: "BHUTAN", x: 690, y: 350, path: "M 670,340 L 730,340 L 725,370 L 670,370 Z" },
    { name: "BANGLADESH", x: 720, y: 490, path: "M 670,440 L 750,445 L 755,540 L 685,580 L 665,510 Z" },
    { name: "MYANMAR", x: 910, y: 530, path: "M 885,380 L 960,380 L 960,720 L 890,720 L 850,600 L 885,480 Z" },
    { name: "SRI LANKA", x: 480, y: 1060, path: "M 470,1030 C 495,1025 515,1050 510,1090 C 500,1120 475,1120 465,1085 C 460,1060 465,1040 470,1030 Z" }
  ];

  // Tooltip & DOM handles
  let tooltipEl = null;
  let previewPanel = null;
  let mobileSelect = null;
  let currentZoom = 1;
  let viewX = 0;
  let viewY = 0;
  let showCapitals = true;
  let showPoliticalColors = true;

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

    // Attach Event Listeners
    setupMapEventListeners(mapContainer);

    // Setup Toolbar Controls
    setupMapToolbar(mapContainer);

    // Populate Mobile State Selector
    populateMobileSelector();

    // Default Selection: Rajasthan
    if (window.BHARAT_DATA) {
      const defaultItem = window.BHARAT_DATA.find(d => d.id === 'rajasthan') || window.BHARAT_DATA[0];
      updatePreviewPanel(defaultItem);
    }
  }

  function buildSvgElement() {
    let svg = `
      <div class="map-svg-viewport" id="map-svg-viewport">
        <svg class="india-svg-map" id="india-svg-element" viewBox="0 0 1000 1150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Authentic Educational Political Map of India">
          <defs>
            <!-- Water Gradient -->
            <radialGradient id="ocean-gradient" cx="50%" cy="60%" r="65%">
              <stop offset="0%" stop-color="#EBF5FB" stop-opacity="0.9"/>
              <stop offset="60%" stop-color="#D4E6F1" stop-opacity="0.6"/>
              <stop offset="100%" stop-color="#BBD9EC" stop-opacity="0.4"/>
            </radialGradient>

            <!-- Drop Shadows -->
            <filter id="map-elevation-shadow" x="-10%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="0" dy="10" stdDeviation="15" flood-color="#173B57" flood-opacity="0.18"/>
            </filter>
            <filter id="hover-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="#E8751A" flood-opacity="0.65"/>
            </filter>

            <!-- Coastal Shading Pattern -->
            <pattern id="coastal-waves" width="40" height="20" patternUnits="userSpaceOnUse">
              <path d="M 0,10 Q 10,5 20,10 T 40,10" fill="none" stroke="#A9CCE3" stroke-width="0.8" opacity="0.45"/>
            </pattern>
          </defs>

          <!-- Ocean / Sea Canvas Background -->
          <rect width="1000" height="1150" fill="url(#ocean-gradient)" rx="16" />
          <rect width="1000" height="1150" fill="url(#coastal-waves)" rx="16" />

          <!-- Vintage Poster Inner Border Frame -->
          <rect x="12" y="12" width="976" height="1126" fill="none" stroke="#C79A3B" stroke-width="2" rx="12" stroke-dasharray="8,4" opacity="0.65"/>
          <rect x="18" y="18" width="964" height="1114" fill="none" stroke="#173B57" stroke-width="1.2" rx="8" opacity="0.4"/>

          <!-- Surrounding Neighboring Countries (Accurate Land Context) -->
          <g id="neighbor-countries-group" class="neighbor-countries">
    `;

    NEIGHBOR_COUNTRIES.forEach(country => {
      svg += `
        <path class="neighbor-country-path" d="${country.path}" fill="#E5E8E8" stroke="#BDC3C7" stroke-width="1" stroke-dasharray="3,3" opacity="0.8" />
        <text class="neighbor-country-label" x="${country.x}" y="${country.y}" font-family="'Cinzel', serif" font-size="11" font-weight="700" fill="#7F8C8D" letter-spacing="2" text-anchor="middle">
          ${country.name}
        </text>
      `;
    });

    svg += `
          </g>

          <!-- Water Body Labels & Depth Contours -->
          <g id="water-body-labels" class="water-labels" pointer-events="none">
            <!-- Arabian Sea -->
            <text x="120" y="780" class="ocean-title">ARABIAN SEA</text>
            <text x="120" y="798" class="ocean-sub">(Sindhu Sagar)</text>

            <!-- Bay of Bengal -->
            <text x="750" y="720" class="ocean-title">BAY OF BENGAL</text>
            <text x="750" y="738" class="ocean-sub">(Ganga Sagar)</text>

            <!-- Indian Ocean -->
            <text x="440" y="1120" class="ocean-title" text-anchor="middle">INDIAN OCEAN</text>
            <text x="440" y="1136" class="ocean-sub" text-anchor="middle">(Hind Mahasagar)</text>

            <!-- Gulfs & Straits -->
            <text x="100" y="475" class="gulf-label">Gulf of Kutch</text>
            <text x="160" y="580" class="gulf-label">Gulf of Khambhat</text>
            <text x="420" y="990" class="gulf-label">Palk Strait</text>
            <text x="430" y="1025" class="gulf-label">Gulf of Mannar</text>
            <text x="195" y="900" class="gulf-label">Lakshadweep Sea</text>
          </g>

          <!-- Master India Regions Group (States & UTs) -->
          <g id="india-interactive-states" filter="url(#map-elevation-shadow)">
    `;

    // Render 28 States & 8 UTs
    INDIA_POLITICAL_MAP_DATA.forEach(state => {
      const isUT = state.type === "Union Territory";
      svg += `
        <path class="map-region ${isUT ? 'ut-region' : ''}" 
              id="svg-${state.id}"
              data-id="${state.id}"
              data-name="${state.name}"
              data-type="${state.type}"
              data-region="${state.region}"
              data-capital="${state.capital}"
              data-color="${state.color}"
              d="${state.path}"
              fill="${state.color}"
              stroke="#FFFFFF"
              stroke-width="1.4"
              tabindex="0"
              role="button"
              aria-label="${state.name}, ${state.type}">
        </path>
      `;
    });

    svg += `
          </g>

          <!-- State Name Labels Layer -->
          <g id="state-name-labels" class="state-labels-layer" pointer-events="none">
    `;

    INDIA_POLITICAL_MAP_DATA.forEach(state => {
      const isTiny = ["chandigarh", "delhi", "goa", "dadra-nagar-haveli-daman-diu", "puducherry", "sikkim", "tripura"].includes(state.id);
      const fontSize = isTiny ? 9 : 11;
      svg += `
        <text class="state-map-label state-label-${state.id}" 
              x="${state.labelX}" 
              y="${state.labelY}" 
              font-family="'Inter', -apple-system, sans-serif" 
              font-size="${fontSize}" 
              font-weight="700" 
              fill="#173B57" 
              text-anchor="middle"
              paint-order="stroke"
              stroke="#FFFFFF"
              stroke-width="3"
              stroke-linejoin="round">
          ${state.name}
        </text>
      `;
    });

    svg += `
          </g>

          <!-- State Capital City Markers Layer -->
          <g id="capital-city-markers" class="capital-markers-layer" pointer-events="none">
    `;

    INDIA_POLITICAL_MAP_DATA.forEach(state => {
      if (state.id === "delhi") {
        // National Capital Star Pin
        svg += `
          <g class="national-capital-pin" transform="translate(${state.capX}, ${state.capY})">
            <circle cx="0" cy="0" r="8" fill="#E8751A" opacity="0.3" class="pin-pulse" />
            <polygon points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2" fill="#E74C3C" stroke="#FFFFFF" stroke-width="1.2" />
            <text x="10" y="3" font-size="10" font-weight="800" fill="#900C3F">⭐ NEW DELHI (National Capital)</text>
          </g>
        `;
      } else {
        // State / UT Capital Pin
        svg += `
          <g class="capital-pin capital-pin-${state.id}">
            <circle cx="${state.capX}" cy="${state.capY}" r="3.2" fill="#173B57" stroke="#FFFFFF" stroke-width="1.2" />
            <circle cx="${state.capX}" cy="${state.capY}" r="1.2" fill="#FFFFFF" />
          </g>
        `;
      }
    });

    svg += `
          </g>

          <!-- Cartographic Elements: Vintage Compass Rose -->
          <g transform="translate(860, 150)" class="map-compass" opacity="0.85">
            <circle cx="0" cy="0" r="42" fill="none" stroke="#C79A3B" stroke-width="1.5" stroke-dasharray="3,3" />
            <circle cx="0" cy="0" r="34" fill="#FFFFFF" stroke="#173B57" stroke-width="1" opacity="0.8" />
            <!-- Cardinal Points -->
            <polygon points="0,-32 7,-8 0,0" fill="#E8751A" />
            <polygon points="0,-32 -7,-8 0,0" fill="#C79A3B" />
            <polygon points="0,32 7,8 0,0" fill="#173B57" />
            <polygon points="0,32 -7,8 0,0" fill="#8E9AAB" />
            <polygon points="32,0 8,7 0,0" fill="#C79A3B" />
            <polygon points="32,0 8,-7 0,0" fill="#E8751A" />
            <polygon points="-32,0 -8,7 0,0" fill="#8E9AAB" />
            <polygon points="-32,0 -8,-7 0,0" fill="#173B57" />
            <circle cx="0" cy="0" r="4" fill="#FFE1A8" stroke="#173B57" stroke-width="1" />
            <text x="0" y="-37" font-family="'Cinzel', serif" font-size="13" font-weight="800" fill="#173B57" text-anchor="middle">N</text>
            <text x="0" y="47" font-family="'Cinzel', serif" font-size="11" font-weight="700" fill="#173B57" text-anchor="middle">S</text>
            <text x="44" y="4" font-family="'Cinzel', serif" font-size="11" font-weight="700" fill="#173B57" text-anchor="middle">E</text>
            <text x="-44" y="4" font-family="'Cinzel', serif" font-size="11" font-weight="700" fill="#173B57" text-anchor="middle">W</text>
          </g>

          <!-- Cartographic Map Scale Bar (Metric) -->
          <g transform="translate(60, 1070)" class="map-scale-bar" opacity="0.85">
            <rect x="0" y="0" width="180" height="7" fill="#FFFFFF" stroke="#173B57" stroke-width="1.2" />
            <rect x="0" y="0" width="45" height="7" fill="#173B57" />
            <rect x="90" y="0" width="45" height="7" fill="#173B57" />
            <text x="0" y="-4" font-family="'Inter', sans-serif" font-size="10" font-weight="700" fill="#173B57">0</text>
            <text x="45" y="-4" font-family="'Inter', sans-serif" font-size="10" font-weight="700" fill="#173B57">125</text>
            <text x="90" y="-4" font-family="'Inter', sans-serif" font-size="10" font-weight="700" fill="#173B57">250</text>
            <text x="180" y="-4" font-family="'Inter', sans-serif" font-size="10" font-weight="700" fill="#173B57">500 km</text>
            <text x="0" y="20" font-family="'Cinzel', serif" font-size="10" font-weight="700" fill="#6B7C93" letter-spacing="1">SCALE BAR</text>
          </g>

          <!-- Poster Header Cartouche / Banner -->
          <g transform="translate(50, 45)" class="map-cartouche" pointer-events="none">
            <rect x="0" y="0" width="260" height="52" rx="8" fill="#FFFFFF" stroke="#C79A3B" stroke-width="1.5" opacity="0.9" filter="drop-shadow(0 4px 10px rgba(0,0,0,0.08))" />
            <text x="15" y="23" font-family="'Cinzel', serif" font-size="14" font-weight="800" fill="#E8751A" letter-spacing="2">BHARAT • INDIA</text>
            <text x="15" y="42" font-family="'Inter', sans-serif" font-size="10" font-weight="600" fill="#173B57">Political & Cultural Explorer Map</text>
          </g>

          <!-- Poster Map Legend -->
          <g transform="translate(740, 960)" class="map-legend-box" pointer-events="none">
            <rect x="0" y="0" width="210" height="95" rx="8" fill="#FFFFFF" stroke="#E2D4C0" stroke-width="1.2" opacity="0.92" filter="drop-shadow(0 4px 12px rgba(0,0,0,0.06))" />
            <text x="12" y="20" font-family="'Cinzel', serif" font-size="11" font-weight="800" fill="#173B57" letter-spacing="1">MAP LEGEND</text>
            
            <circle cx="20" cy="38" r="4.5" fill="#E74C3C" stroke="#FFFFFF" stroke-width="1" />
            <text x="32" y="42" font-family="'Inter', sans-serif" font-size="9.5" font-weight="600" fill="#333333">National Capital</text>

            <circle cx="20" cy="56" r="3.5" fill="#173B57" stroke="#FFFFFF" stroke-width="1" />
            <text x="32" y="60" font-family="'Inter', sans-serif" font-size="9.5" font-weight="600" fill="#333333">State / UT Capital</text>

            <line x1="12" y1="76" x2="26" y2="76" stroke="#FFFFFF" stroke-width="2.5" />
            <line x1="12" y1="76" x2="26" y2="76" stroke="#173B57" stroke-width="1" />
            <text x="32" y="80" font-family="'Inter', sans-serif" font-size="9.5" font-weight="600" fill="#333333">State Boundaries (28+8)</text>
          </g>

        </svg>
      </div>
    `;

    return svg;
  }

  function setupMapEventListeners(mapContainer) {
    const regionEls = mapContainer.querySelectorAll('.map-region');

    regionEls.forEach(el => {
      const stateId = el.getAttribute('data-id');
      const dataItem = window.BHARAT_DATA ? window.BHARAT_DATA.find(d => d.id === stateId) : null;

      // Mouse Hover
      el.addEventListener('mouseenter', function (e) {
        highlightRegion(this);
        showTooltip(e, dataItem || {
          name: el.getAttribute('data-name'),
          type: el.getAttribute('data-type'),
          region: el.getAttribute('data-region'),
          capital: el.getAttribute('data-capital')
        });
        if (dataItem) updatePreviewPanel(dataItem);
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

      // Keyboard Accessibility (Tab + Enter)
      el.addEventListener('focus', function () {
        highlightRegion(this);
        if (dataItem) updatePreviewPanel(dataItem);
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
  }

  function setupMapToolbar(mapContainer) {
    // Check if toolbar exists, otherwise create it above map container
    let toolbarEl = document.getElementById('map-interactive-toolbar');
    if (!toolbarEl) {
      toolbarEl = document.createElement('div');
      toolbarEl.id = 'map-interactive-toolbar';
      toolbarEl.className = 'map-interactive-toolbar';
      toolbarEl.innerHTML = `
        <div class="map-toolbar-top">
          <!-- Region Filter Tabs -->
          <div class="map-filter-pills" role="tablist" aria-label="Region Filters">
            <button class="filter-pill active" data-filter="all">🇮🇳 All India (36)</button>
            <button class="filter-pill" data-filter="North India">North</button>
            <button class="filter-pill" data-filter="South India">South</button>
            <button class="filter-pill" data-filter="West India">West</button>
            <button class="filter-pill" data-filter="East India">East</button>
            <button class="filter-pill" data-filter="Central India">Central</button>
            <button class="filter-pill" data-filter="North-East India">North-East</button>
            <button class="filter-pill" data-filter="UT">Union Territories</button>
          </div>

          <!-- Quick State Search -->
          <div class="map-search-box">
            <span class="search-icon">🔍</span>
            <input type="text" id="map-quick-search-input" placeholder="Find state or capital..." aria-label="Find state on map">
            <button id="map-clear-search-btn" class="map-clear-search" style="display: none;">✕</button>
          </div>
        </div>

        <!-- Zoom & View Controls -->
        <div class="map-toolbar-bottom">
          <div class="map-view-actions">
            <button id="map-zoom-in" class="map-ctrl-btn" title="Zoom In">+</button>
            <button id="map-zoom-out" class="map-ctrl-btn" title="Zoom Out">−</button>
            <button id="map-zoom-reset" class="map-ctrl-btn" title="Reset View">↺ Reset</button>
          </div>

          <div class="map-toggle-actions">
            <button id="toggle-capitals-btn" class="map-toggle-btn active" title="Toggle State Capitals">
              📍 Capitals & Labels
            </button>
            <button id="toggle-colors-btn" class="map-toggle-btn active" title="Toggle Political Colors">
              🎨 Political Colors
            </button>
          </div>
        </div>
      `;

      mapContainer.parentNode.insertBefore(toolbarEl, mapContainer);
    }

    // Attach Toolbar Listeners
    const filterPills = toolbarEl.querySelectorAll('.filter-pill');
    filterPills.forEach(pill => {
      pill.addEventListener('click', function () {
        filterPills.forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        const filter = this.getAttribute('data-filter');
        applyRegionFilter(filter);
      });
    });

    // Search input
    const searchInput = document.getElementById('map-quick-search-input');
    const clearBtn = document.getElementById('map-clear-search-btn');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        const query = this.value.trim().toLowerCase();
        if (query) {
          clearBtn.style.display = 'block';
          filterMapBySearch(query);
        } else {
          clearBtn.style.display = 'none';
          resetMapHighlight();
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        this.style.display = 'none';
        resetMapHighlight();
      });
    }

    // Zoom Controls
    const zoomInBtn = document.getElementById('map-zoom-in');
    const zoomOutBtn = document.getElementById('map-zoom-out');
    const zoomResetBtn = document.getElementById('map-zoom-reset');
    const svgEl = document.getElementById('india-svg-element');

    if (zoomInBtn && svgEl) {
      zoomInBtn.addEventListener('click', () => {
        if (currentZoom < 2.5) {
          currentZoom += 0.25;
          applyZoom(svgEl);
        }
      });
    }

    if (zoomOutBtn && svgEl) {
      zoomOutBtn.addEventListener('click', () => {
        if (currentZoom > 0.8) {
          currentZoom -= 0.25;
          applyZoom(svgEl);
        }
      });
    }

    if (zoomResetBtn && svgEl) {
      zoomResetBtn.addEventListener('click', () => {
        currentZoom = 1;
        viewX = 0;
        viewY = 0;
        applyZoom(svgEl);
        resetMapHighlight();
      });
    }

    // Toggle Labels
    const toggleCapitalsBtn = document.getElementById('toggle-capitals-btn');
    if (toggleCapitalsBtn) {
      toggleCapitalsBtn.addEventListener('click', function () {
        showCapitals = !showCapitals;
        this.classList.toggle('active', showCapitals);
        const labelsLayer = document.getElementById('state-name-labels');
        const pinsLayer = document.getElementById('capital-city-markers');
        if (labelsLayer) labelsLayer.style.display = showCapitals ? 'block' : 'none';
        if (pinsLayer) pinsLayer.style.display = showCapitals ? 'block' : 'none';
      });
    }

    // Toggle Political Colors
    const toggleColorsBtn = document.getElementById('toggle-colors-btn');
    if (toggleColorsBtn) {
      toggleColorsBtn.addEventListener('click', function () {
        showPoliticalColors = !showPoliticalColors;
        this.classList.toggle('active', showPoliticalColors);
        const regionEls = document.querySelectorAll('.map-region');
        regionEls.forEach(el => {
          if (showPoliticalColors) {
            el.style.fill = el.getAttribute('data-color');
          } else {
            el.style.fill = '#F4EFE6';
          }
        });
      });
    }
  }

  function applyZoom(svgEl) {
    if (!svgEl) return;
    const baseW = 1000;
    const baseH = 1150;
    const newW = baseW / currentZoom;
    const newH = baseH / currentZoom;
    const minX = (baseW - newW) / 2;
    const minY = (baseH - newH) / 2;
    svgEl.setAttribute('viewBox', `${minX} ${minY} ${newW} ${newH}`);
  }

  function applyRegionFilter(filter) {
    const regionEls = document.querySelectorAll('.map-region');
    let firstMatchedItem = null;

    regionEls.forEach(el => {
      const stateRegion = el.getAttribute('data-region');
      const stateType = el.getAttribute('data-type');
      const stateId = el.getAttribute('data-id');

      let matches = false;
      if (filter === 'all') {
        matches = true;
      } else if (filter === 'UT') {
        matches = stateType === 'Union Territory';
      } else {
        matches = stateRegion === filter;
      }

      if (matches) {
        el.classList.remove('dimmed-region');
        el.style.opacity = '1';
        if (!firstMatchedItem && window.BHARAT_DATA) {
          firstMatchedItem = window.BHARAT_DATA.find(d => d.id === stateId);
        }
      } else {
        el.classList.add('dimmed-region');
        el.style.opacity = '0.22';
      }
    });

    if (firstMatchedItem) {
      updatePreviewPanel(firstMatchedItem);
    }
  }

  function filterMapBySearch(query) {
    const regionEls = document.querySelectorAll('.map-region');
    let firstMatch = null;

    regionEls.forEach(el => {
      const name = (el.getAttribute('data-name') || '').toLowerCase();
      const cap = (el.getAttribute('data-capital') || '').toLowerCase();
      const stateId = el.getAttribute('data-id');

      if (name.includes(query) || cap.includes(query)) {
        el.classList.remove('dimmed-region');
        el.classList.add('active-search-match');
        el.style.opacity = '1';
        if (!firstMatch && window.BHARAT_DATA) {
          firstMatch = window.BHARAT_DATA.find(d => d.id === stateId);
        }
      } else {
        el.classList.add('dimmed-region');
        el.classList.remove('active-search-match');
        el.style.opacity = '0.18';
      }
    });

    if (firstMatch) {
      updatePreviewPanel(firstMatch);
    }
  }

  function resetMapHighlight() {
    const regionEls = document.querySelectorAll('.map-region');
    regionEls.forEach(el => {
      el.classList.remove('dimmed-region', 'active-search-match');
      el.style.opacity = '1';
      if (showPoliticalColors) {
        el.style.fill = el.getAttribute('data-color');
      }
    });
  }

  function highlightRegion(el) {
    el.classList.add('active-region');
  }

  function unhighlightRegion(el) {
    el.classList.remove('active-region');
  }

  function showTooltip(e, data) {
    if (!tooltipEl || !data) return;

    const isUT = data.type === 'Union Territory';
    tooltipEl.innerHTML = `
      <div class="tooltip-header">
        <span class="tooltip-tag ${isUT ? 'ut-tag' : 'state-tag'}">${data.type || 'State'}</span>
        <span class="tooltip-region">📍 ${data.region || 'India'}</span>
      </div>
      <div class="tooltip-title">${data.name}</div>
      <div class="tooltip-meta"><strong>Capital:</strong> ${data.capital || 'N/A'}</div>
      ${data.tagline ? `<div class="tooltip-desc">“${data.tagline}”</div>` : ''}
      <div class="tooltip-hint">👆 Click to open complete cultural guide</div>
    `;

    tooltipEl.classList.add('visible');
    moveTooltip(e);
  }

  function moveTooltip(e) {
    if (!tooltipEl) return;

    const offset = 18;
    const tooltipWidth = tooltipEl.offsetWidth || 280;
    const tooltipHeight = tooltipEl.offsetHeight || 120;
    const winWidth = window.innerWidth;
    const winHeight = window.innerHeight;

    let left = e.clientX + offset;
    let top = e.clientY + offset;

    if (left + tooltipWidth > winWidth - 15) {
      left = e.clientX - tooltipWidth - offset;
    }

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

  function updatePreviewPanel(item) {
    if (!previewPanel || !item) return;

    const dancePreview = item.dance && item.dance[0] ? item.dance[0].name : 'Classical Traditions';
    const foodPreview = item.food && item.food[0] ? item.food[0].name : 'Heritage Dishes';
    const festPreview = item.festivals && item.festivals[0] ? item.festivals[0].name : 'Cultural Celebrations';
    const heroImage = item.heroImage || 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80';
    const famousPreview = item.famousPlaces && item.famousPlaces.length ? item.famousPlaces.slice(0, 3).join(', ') : 'Historic Landmarks';

    previewPanel.innerHTML = `
      <div class="preview-panel-card">
        <div class="preview-panel-header-image">
          <img src="${heroImage}" alt="${item.name}" loading="lazy">
          <div class="preview-panel-badges">
            <span class="badge-tag preview-badge ${item.type === 'State' ? 'badge-blue' : 'badge-gold'}">
              ${item.type}
            </span>
            <span class="badge-tag preview-region-badge">
              📍 ${item.region}
            </span>
          </div>
        </div>

        <div class="preview-panel-content">
          <div class="preview-header-meta">
            <h3 class="preview-title">${item.name}</h3>
            <span class="preview-capital-tag">🏛️ Capital: ${item.capital || 'N/A'}</span>
          </div>

          <div class="preview-tagline">“${item.tagline}”</div>
          <p class="preview-desc">${item.description.substring(0, 160)}...</p>

          <div class="preview-chips-grid">
            <div class="preview-chip">
              <span class="chip-icon">🎭</span>
              <div class="chip-info">
                <span class="chip-label">Dance</span>
                <span class="chip-value">${dancePreview}</span>
              </div>
            </div>
            <div class="preview-chip">
              <span class="chip-icon">🍛</span>
              <div class="chip-info">
                <span class="chip-label">Cuisine</span>
                <span class="chip-value">${foodPreview}</span>
              </div>
            </div>
            <div class="preview-chip">
              <span class="chip-icon">🎉</span>
              <div class="chip-info">
                <span class="chip-label">Festival</span>
                <span class="chip-value">${festPreview}</span>
              </div>
            </div>
            <div class="preview-chip">
              <span class="chip-icon">🏰</span>
              <div class="chip-info">
                <span class="chip-label">Key Places</span>
                <span class="chip-value">${famousPreview}</span>
              </div>
            </div>
          </div>

          <a href="${item.page}" class="btn btn-primary preview-cta-btn">
            Explore ${item.name} Full Story <span>→</span>
          </a>
        </div>
      </div>
    `;
  }

  function populateMobileSelector() {
    if (!mobileSelect || !window.BHARAT_DATA) return;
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

  // Expose
  window.BharatMap = {
    init: initMap
  };

  document.addEventListener('DOMContentLoaded', initMap);
})();
