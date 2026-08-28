/**
 * Bharat Darshan - Advanced Real-Time Multi-Faceted Search System
 * Searches across States, UTs, Festivals, Food, Dance, Music, Crafts, Heritage, & Keywords
 * Features live dropdown suggestions, match highlighting, filter chips, keyboard accessibility
 */

(function () {
  'use strict';

  // DOM Elements
  const searchInput = document.getElementById('cultural-search-input');
  const searchDropdown = document.getElementById('search-dropdown-results');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const filterChips = document.querySelectorAll('.filter-chip');
  const stateCardsGrid = document.getElementById('states-cards-grid');
  const utCardsGrid = document.getElementById('uts-cards-grid');

  let activeFilter = 'all';
  let focusedIndex = -1;
  let currentResults = [];

  // Initialize Search Engine
  function initSearch() {
    if (!searchInput) return;

    // Real-time debounced search input
    let debounceTimer;
    searchInput.addEventListener('input', function (e) {
      clearTimeout(debounceTimer);
      const query = e.target.value.trim();

      if (searchClearBtn) {
        searchClearBtn.style.display = query.length > 0 ? 'flex' : 'none';
      }

      debounceTimer = setTimeout(() => {
        executeSearch(query, activeFilter);
      }, 120);
    });

    // Clear search button
    if (searchClearBtn) {
      searchClearBtn.addEventListener('click', function () {
        searchInput.value = '';
        searchInput.focus();
        searchClearBtn.style.display = 'none';
        hideDropdown();
        filterCards('', activeFilter);
      });
    }

    // Keyboard navigation in search input & dropdown
    searchInput.addEventListener('keydown', handleKeyNavigation);

    // Close dropdown on outside click
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.search-box-wrapper')) {
        hideDropdown();
      }
    });

    // Filter Chips interactive toggle
    if (filterChips.length > 0) {
      filterChips.forEach(chip => {
        chip.addEventListener('click', function () {
          filterChips.forEach(c => c.classList.remove('active'));
          this.classList.add('active');
          activeFilter = this.getAttribute('data-filter') || 'all';
          
          const query = searchInput.value.trim();
          executeSearch(query, activeFilter);
          filterCards(query, activeFilter);
        });
      });
    }

    // Render initial state and UT cards if containers exist
    renderStateCards();
  }

  /**
   * Performs real-time fuzzy & keyword multi-dimensional search
   */
  function executeSearch(query, category) {
    if (!window.BHARAT_DATA) return;

    if (!query && category === 'all') {
      hideDropdown();
      filterCards('', 'all');
      return;
    }

    const lowerQuery = query.toLowerCase();
    const matches = [];

    window.BHARAT_DATA.forEach(item => {
      const isStateOrUTMatch =
        category === 'all' ||
        (category === 'states' && item.type === 'State') ||
        (category === 'uts' && item.type === 'Union Territory');

      // 1. Match State / UT Names, Capitals, and Regions
      if (isStateOrUTMatch && (
        item.name.toLowerCase().includes(lowerQuery) || 
        item.capital.toLowerCase().includes(lowerQuery) || 
        item.region.toLowerCase().includes(lowerQuery) ||
        item.tagline.toLowerCase().includes(lowerQuery)
      )) {
        matches.push({
          title: item.name,
          typeInfo: `${item.type} • ${item.region}`,
          category: item.type,
          icon: item.type === 'State' ? '🏛️' : '✨',
          image: item.heroImage,
          url: item.page,
          description: `“${item.tagline}” — Capital: ${item.capital}`,
          matchType: 'primary'
        });
      }

      // 2. Match Festivals
      if (category === 'all' || category === 'festivals') {
        item.festivals.forEach(fest => {
          if (fest.name.toLowerCase().includes(lowerQuery) || fest.desc.toLowerCase().includes(lowerQuery) || lowerQuery === 'festival' || lowerQuery === 'festivals') {
            matches.push({
              title: fest.name,
              typeInfo: `Festival • ${item.name} (${item.region})`,
              category: 'Festival',
              icon: '🎉',
              image: item.heroImage,
              url: item.page,
              description: fest.desc,
              matchType: 'festival'
            });
          }
        });
      }

      // 3. Match Food / Cuisines
      if (category === 'all' || category === 'food') {
        item.food.forEach(dish => {
          if (dish.name.toLowerCase().includes(lowerQuery) || dish.desc.toLowerCase().includes(lowerQuery) || lowerQuery === 'food' || lowerQuery === 'cuisine' || lowerQuery === 'dish') {
            matches.push({
              title: dish.name,
              typeInfo: `Cuisine (${dish.type}) • ${item.name}`,
              category: 'Food',
              icon: '🍛',
              image: item.heroImage,
              url: item.page,
              description: dish.desc,
              matchType: 'food'
            });
          }
        });
      }

      // 4. Match Dance & Performing Arts
      if (category === 'all' || category === 'dance') {
        item.dance.forEach(d => {
          if (d.name.toLowerCase().includes(lowerQuery) || d.desc.toLowerCase().includes(lowerQuery) || lowerQuery === 'dance') {
            matches.push({
              title: d.name,
              typeInfo: `${d.type} • ${item.name}`,
              category: 'Dance',
              icon: '🎭',
              image: item.heroImage,
              url: item.page,
              description: d.desc,
              matchType: 'dance'
            });
          }
        });
      }

      // 5. Match Music
      if (category === 'all' || category === 'music') {
        item.music.forEach(m => {
          if (m.name.toLowerCase().includes(lowerQuery) || m.desc.toLowerCase().includes(lowerQuery) || lowerQuery === 'music') {
            matches.push({
              title: m.name,
              typeInfo: `Music & Melody • ${item.name}`,
              category: 'Music',
              icon: '🎵',
              image: item.heroImage,
              url: item.page,
              description: m.desc,
              matchType: 'music'
            });
          }
        });
      }

      // 6. Match Art & Crafts
      if (category === 'all' || category === 'crafts') {
        item.crafts.forEach(c => {
          if (c.name.toLowerCase().includes(lowerQuery) || c.desc.toLowerCase().includes(lowerQuery) || lowerQuery === 'craft' || lowerQuery === 'art') {
            matches.push({
              title: c.name,
              typeInfo: `Handicraft & Art • ${item.name}`,
              category: 'Crafts',
              icon: '🎨',
              image: item.heroImage,
              url: item.page,
              description: c.desc,
              matchType: 'crafts'
            });
          }
        });
      }

      // 7. Match Heritage & Monuments
      if (category === 'all' || category === 'heritage') {
        item.heritage.forEach(h => {
          if (h.name.toLowerCase().includes(lowerQuery) || h.desc.toLowerCase().includes(lowerQuery) || lowerQuery === 'heritage' || lowerQuery === 'monument') {
            matches.push({
              title: h.name,
              typeInfo: `Heritage Site • ${item.name}`,
              category: 'Heritage',
              icon: '🏛️',
              image: item.heroImage,
              url: item.page,
              description: h.desc,
              matchType: 'heritage'
            });
          }
        });
      }

      // 8. Match Custom Cultural Keywords
      if (category === 'all') {
        const matchedKw = item.keywords.find(k => k.toLowerCase().includes(lowerQuery));
        if (matchedKw && !matches.some(m => m.title === item.name)) {
          matches.push({
            title: item.name,
            typeInfo: `${item.type} • Matched Keyword: "${matchedKw}"`,
            category: item.type,
            icon: '🔍',
            image: item.heroImage,
            url: item.page,
            description: `“${item.tagline}” — ${item.description.substring(0, 95)}...`,
            matchType: 'keyword'
          });
        }
      }
    });

    currentResults = matches;
    renderDropdownResults(query, matches);
    filterCards(query, category);
  }

  /**
   * Renders the animated dropdown result list with image, type, highlight, and description
   */
  function renderDropdownResults(query, results) {
    if (!searchDropdown) return;

    if (results.length === 0) {
      searchDropdown.innerHTML = `
        <div class="search-empty-state">
          <div class="empty-icon">🔍</div>
          <h5>No cultural matches found for "${escapeHtml(query)}"</h5>
          <p>Try searching for a state like <strong>Rajasthan</strong>, dance like <strong>Kathakali</strong>, dish like <strong>Biryani</strong>, or festival like <strong>Bihu</strong>.</p>
        </div>
      `;
      searchDropdown.classList.add('active');
      return;
    }

    const topResults = results.slice(0, 8);
    let html = `
      <div class="search-dropdown-header">
        <span>Found ${results.length} cultural matches</span>
        <span class="dropdown-hint">Use ↑ ↓ and Enter to navigate</span>
      </div>
    `;

    topResults.forEach((res, index) => {
      const highlightedTitle = highlightMatch(res.title, query);
      const highlightedType = highlightMatch(res.typeInfo, query);
      const shortDesc = res.description.length > 110 ? res.description.substring(0, 107) + '...' : res.description;

      html += `
        <div class="search-result-item" data-index="${index}" data-url="${res.url}" role="option" tabindex="0">
          <div class="search-result-thumb">
            <img src="${res.image}" alt="${res.title}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="search-result-icon-fallback" style="display:none;">${res.icon}</div>
          </div>

          <div class="search-result-info">
            <div class="result-title-row">
              <span class="result-title">${highlightedTitle}</span>
              <span class="search-result-badge badge-${res.category.toLowerCase().replace(/[^a-z]/g, '')}">${res.category}</span>
            </div>
            <div class="result-type-tag">${highlightedType}</div>
            <div class="result-snippet">${shortDesc}</div>
          </div>

          <div class="result-arrow">→</div>
        </div>
      `;
    });

    searchDropdown.innerHTML = html;
    searchDropdown.classList.add('active');
    focusedIndex = -1;

    // Attach click events
    searchDropdown.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', function () {
        const url = this.getAttribute('data-url');
        if (url) window.location.href = url;
      });
    });
  }

  /**
   * Highlight matching substrings
   */
  function highlightMatch(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }

  function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function escapeHtml(string) {
    return string.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function hideDropdown() {
    if (searchDropdown) {
      searchDropdown.classList.remove('active');
      searchDropdown.innerHTML = '';
      focusedIndex = -1;
    }
  }

  /**
   * Keyboard accessibility for search
   */
  function handleKeyNavigation(e) {
    const items = searchDropdown ? searchDropdown.querySelectorAll('.search-result-item') : [];
    
    if (e.key === 'ArrowDown') {
      if (items.length === 0) return;
      e.preventDefault();
      focusedIndex = (focusedIndex + 1) % items.length;
      updateFocus(items);
    } else if (e.key === 'ArrowUp') {
      if (items.length === 0) return;
      e.preventDefault();
      focusedIndex = (focusedIndex - 1 + items.length) % items.length;
      updateFocus(items);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (focusedIndex >= 0 && items[focusedIndex]) {
        items[focusedIndex].click();
      } else if (items.length > 0) {
        items[0].click();
      }
    } else if (e.key === 'Escape') {
      hideDropdown();
    }
  }

  function updateFocus(items) {
    items.forEach((item, idx) => {
      if (idx === focusedIndex) {
        item.classList.add('focused');
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('focused');
      }
    });
  }

  /**
   * Dynamic Cards Filter on explore.html
   */
  function filterCards(query, category) {
    if (!stateCardsGrid && !utCardsGrid) return;
    const lowerQuery = query.toLowerCase();

    // Filter States
    if (stateCardsGrid) {
      const stateCards = stateCardsGrid.querySelectorAll('.state-card');
      stateCards.forEach(card => {
        const name = (card.getAttribute('data-name') || '').toLowerCase();
        const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();
        const region = (card.getAttribute('data-region') || '').toLowerCase();

        const matchesQuery = !query || name.includes(lowerQuery) || keywords.includes(lowerQuery) || region.includes(lowerQuery);
        const matchesCategory = category === 'all' || category === 'states' || hasCategoryItem(card.getAttribute('data-id'), category, lowerQuery);

        card.style.display = (matchesQuery && matchesCategory) ? 'flex' : 'none';
      });
    }

    // Filter UTs
    if (utCardsGrid) {
      const utCards = utCardsGrid.querySelectorAll('.state-card');
      utCards.forEach(card => {
        const name = (card.getAttribute('data-name') || '').toLowerCase();
        const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();
        const region = (card.getAttribute('data-region') || '').toLowerCase();

        const matchesQuery = !query || name.includes(lowerQuery) || keywords.includes(lowerQuery) || region.includes(lowerQuery);
        const matchesCategory = category === 'all' || category === 'uts' || hasCategoryItem(card.getAttribute('data-id'), category, lowerQuery);

        card.style.display = (matchesQuery && matchesCategory) ? 'flex' : 'none';
      });
    }
  }

  function hasCategoryItem(id, category, query) {
    if (!window.BHARAT_DATA) return true;
    const item = window.BHARAT_DATA.find(d => d.id === id);
    if (!item) return false;

    if (category === 'festivals') return item.festivals.length > 0;
    if (category === 'food') return item.food.length > 0;
    if (category === 'dance') return item.dance.length > 0;
    if (category === 'music') return item.music.length > 0;
    if (category === 'crafts') return item.crafts.length > 0;
    if (category === 'heritage') return item.heritage.length > 0;
    return true;
  }

  /**
   * Generates State & UT exploration cards on explore.html
   */
  function renderStateCards() {
    if (!window.BHARAT_DATA) return;

    if (stateCardsGrid) {
      const states = window.BHARAT_DATA.filter(d => d.type === 'State');
      stateCardsGrid.innerHTML = states.map(s => createStateCardHtml(s)).join('');
    }

    if (utCardsGrid) {
      const uts = window.BHARAT_DATA.filter(d => d.type === 'Union Territory');
      utCardsGrid.innerHTML = uts.map(u => createStateCardHtml(u, true)).join('');
    }
  }

  function createStateCardHtml(item, isUT = false) {
    return `
      <article class="state-card ${isUT ? 'ut-card' : ''}" 
               data-id="${item.id}" 
               data-name="${item.name}" 
               data-region="${item.region}"
               data-keywords="${item.keywords.join(' ')}">
        <div class="state-card-image-wrap">
          <img src="${item.heroImage}" alt="${item.name}" loading="lazy">
          <span class="state-card-region-badge">${item.region}</span>
        </div>
        <div class="state-card-body">
          <h3 class="state-card-title">${item.name}</h3>
          <p class="state-card-tagline">“${item.tagline}”</p>
          <p class="state-card-snippet">${item.description.substring(0, 120)}...</p>
          <div class="state-card-footer">
            <span class="state-capital-info">🏛️ Capital: ${item.capital}</span>
            <a href="${item.page}" class="state-card-action">Explore <span>→</span></a>
          </div>
        </div>
      </article>
    `;
  }

  // Expose to window and initialize
  window.BharatSearch = {
    init: initSearch,
    executeSearch: executeSearch
  };

  document.addEventListener('DOMContentLoaded', initSearch);
})();
