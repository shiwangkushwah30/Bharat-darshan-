"""
Bharat Darshan - Page Generator Script
Accurately parses JS object structure and generates all 28 State pages and 8 UT pages.
"""

import os
import json
import re

def parse_js_object(js_content):
    # Find start and end of array
    start_idx = js_content.find('const BHARAT_DATA = [')
    if start_idx == -1:
        start_idx = js_content.find('[')
    else:
        start_idx = js_content.find('[', start_idx)

    end_idx = js_content.rfind('];')
    if end_idx == -1:
        end_idx = js_content.rfind(']')

    raw = js_content[start_idx:end_idx+1].strip()

    # Clean out comments carefully
    cleaned_lines = []
    for line in raw.split('\n'):
        line_stripped = line.strip()
        if line_stripped.startswith('//'):
            continue
        cleaned_lines.append(line)
    
    cleaned = '\n'.join(cleaned_lines)
    
    # Replace unquoted keys with double quoted keys
    # Match any word before colon that is preceded by whitespace, { or ,
    formatted = re.sub(r'([{,\n]\s*)([a-zA-Z0-9_]+)\s*:', r'\1"\2":', cleaned)
    
    # Remove trailing commas before } or ]
    formatted = re.sub(r',\s*([}\]])', r'\1', formatted)

    return json.loads(formatted)

def main():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    js_data_path = os.path.join(base_dir, 'js', 'data.js')
    
    with open(js_data_path, 'r', encoding='utf-8') as f:
        js_content = f.read()

    data = parse_js_object(js_content)

    os.makedirs(os.path.join(base_dir, 'states'), exist_ok=True)
    os.makedirs(os.path.join(base_dir, 'uts'), exist_ok=True)

    for item in data:
        is_ut = item.get('type') == 'Union Territory'
        folder = 'uts' if is_ut else 'states'
        filename = f"{item['id']}.html"
        filepath = os.path.join(base_dir, folder, filename)
        
        html = generate_page_html(item, data, is_ut)
        with open(filepath, 'w', encoding='utf-8') as out_f:
            out_f.write(html)
        print(f"Generated: {folder}/{filename}")

    print(f"\nSuccessfully generated all {len(data)} detail pages (28 States + 8 Union Territories)!")

def generate_page_html(item, all_data, is_ut):
    name = item['name']
    tagline = item.get('tagline', '')
    desc = item.get('description', '')
    capital = item.get('capital', '')
    region = item.get('region', '')
    formation = item.get('formation', '')
    languages = ", ".join(item.get('languages', []))
    hero_img = item.get('heroImage', 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80')
    
    # Festivals HTML
    festivals_html = "".join([f"""
      <div class="cultural-item-box">
        <span class="item-type">🎉 Cultural Festival</span>
        <h5>{f['name']}</h5>
        <p>{f['desc']}</p>
      </div>
    """ for f in item.get('festivals', [])])

    # Dance HTML
    dance_html = "".join([f"""
      <div class="cultural-item-box">
        <span class="item-type">🎭 {d.get('type', 'Folk Dance')}</span>
        <h5>{d['name']}</h5>
        <p>{d['desc']}</p>
      </div>
    """ for d in item.get('dance', [])])

    # Music HTML
    music_html = "".join([f"""
      <div class="cultural-item-box">
        <span class="item-type">🎵 Musical Heritage</span>
        <h5>{m['name']}</h5>
        <p>{m['desc']}</p>
      </div>
    """ for m in item.get('music', [])])

    # Food HTML
    food_html = "".join([f"""
      <div class="cultural-item-box">
        <span class="item-type">🍛 {fd.get('type', 'Traditional Delicacy')}</span>
        <h5>{fd['name']}</h5>
        <p>{fd['desc']}</p>
      </div>
    """ for fd in item.get('food', [])])

    # Clothing HTML
    clothing_html = "".join([f"""
      <div class="cultural-item-box">
        <span class="item-type">👗 Traditional Attire & Weave</span>
        <h5>{c['name']}</h5>
        <p>{c['desc']}</p>
      </div>
    """ for c in item.get('clothing', [])])

    # Crafts HTML
    crafts_html = "".join([f"""
      <div class="cultural-item-box">
        <span class="item-type">🎨 Handicraft & Art</span>
        <h5>{cr['name']}</h5>
        <p>{cr['desc']}</p>
      </div>
    """ for cr in item.get('crafts', [])])

    # Heritage HTML
    heritage_html = "".join([f"""
      <div class="cultural-item-box">
        <span class="item-type">🏛️ Historical Monument</span>
        <h5>{h['name']}</h5>
        <p>{h['desc']}</p>
      </div>
    """ for h in item.get('heritage', [])])

    # Places Tags
    places_tags_html = "".join([f"""
      <span class="place-tag">{p}</span>
    """ for p in item.get('famousPlaces', [])])

    # Did You Know List
    did_you_know_html = "".join([f"""
      <li>{fact}</li>
    """ for fact in item.get('didYouKnow', [])])

    # Related states from same region
    related_items = [d for d in all_data if d['region'] == region and d['id'] != item['id']][:4]
    related_links_html = "".join([f"""
      <li style="margin-bottom: 0.8rem;">
        <a href="../{d['page']}" style="color: var(--deep-blue); font-weight: 600; display: flex; align-items: center; justify-content: space-between;">
          <span>{d['name']}</span>
          <span style="color: var(--saffron-primary); font-size: 0.85rem;">→</span>
        </a>
      </li>
    """ for d in related_items])

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{name} — Cultural Heritage, Traditions & History | Bharat Darshan</title>
  <meta name="description" content="Explore {name}: {tagline}. Discover traditional dances, local cuisines, sacred festivals, handlooms, crafts, and heritage monuments.">
  <link rel="stylesheet" href="../css/style.css">
  <link rel="stylesheet" href="../css/responsive.css">
</head>
<body>

  <!-- Sticky Global Navigation -->
  <header class="navbar" id="main-navbar">
    <div class="container nav-container">
      <a href="../index.html" class="brand-logo" id="nav-brand-logo">
        <span class="brand-flag">🇮🇳</span>
        <div class="brand-title">
          <span class="brand-main">Bharat Darshan</span>
          <span class="brand-sub">One Nation • Many Cultures</span>
        </div>
      </a>

      <nav>
        <ul class="nav-menu" id="nav-menu-list">
          <li><a href="../index.html" class="nav-link">Home</a></li>
          <li><a href="../explore.html" class="nav-link">Explore India</a></li>
          <li><a href="../explore.html#states-section" class="nav-link">States</a></li>
          <li><a href="../explore.html#uts-section" class="nav-link">Union Territories</a></li>
          <li><a href="../index.html#culture-section" class="nav-link">Culture</a></li>
          <li><a href="../about.html" class="nav-link">About</a></li>
        </ul>
      </nav>

      <div class="nav-actions">
        <a href="../explore.html" class="nav-search-btn" aria-label="Search cultural traditions">
          <span>🔍</span>
          <span>Search</span>
        </a>
        <button class="mobile-menu-toggle" id="mobile-menu-btn" aria-label="Toggle navigation menu" aria-expanded="false">☰</button>
      </div>
    </div>
  </header>

  <!-- Detail Hero Banner -->
  <section class="detail-hero-section">
    <img src="{hero_img}" alt="{name} Culture" class="detail-hero-bg">
    <div class="detail-hero-overlay"></div>
    
    <div class="container detail-hero-content">
      <div class="breadcrumbs">
        <a href="../index.html">Home</a>
        <span>/</span>
        <a href="../explore.html">Explore India</a>
        <span>/</span>
        <span>{name}</span>
      </div>

      <span class="badge-tag {'badge-gold' if is_ut else 'badge-blue'}">
        {item['type']} • {region}
      </span>
      <h1 class="detail-hero-title">{name}</h1>
      <p class="detail-hero-tagline">“{tagline}”</p>
    </div>
  </section>

  <!-- Main Content Layout -->
  <main class="container">
    
    <!-- Quick Facts Strip -->
    <div class="quick-facts-strip">
      <div class="fact-item">
        <div class="fact-icon">🏛️</div>
        <div class="fact-meta">
          <h6>Capital City</h6>
          <p>{capital}</p>
        </div>
      </div>

      <div class="fact-item">
        <div class="fact-icon">📍</div>
        <div class="fact-meta">
          <h6>Region</h6>
          <p>{region}</p>
        </div>
      </div>

      <div class="fact-item">
        <div class="fact-icon">🗣️</div>
        <div class="fact-meta">
          <h6>Languages</h6>
          <p>{languages}</p>
        </div>
      </div>

      <div class="fact-item">
        <div class="fact-icon">📅</div>
        <div class="fact-meta">
          <h6>Formation Date</h6>
          <p>{formation}</p>
        </div>
      </div>
    </div>

    <!-- 2-Column Detail Layout Grid -->
    <div class="detail-layout-grid">
      
      <!-- Primary Cultural Narrative Column -->
      <div class="detail-content-column">
        
        <!-- Section 1: Overview -->
        <article class="detail-article-section">
          <h2 class="detail-section-heading">
            <span>📜</span> Culture & Traditions
          </h2>
          <p style="font-size: 1.1rem; line-height: 1.8; color: var(--text-dark); margin-bottom: 1rem;">
            {desc}
          </p>
          <p style="color: var(--text-muted); line-height: 1.7;">
            {name} holds a distinct place in the cultural heritage of India, preserving unique customary rituals, vibrant oral traditions, architectural marvels, and time-honored artisanal crafts passed down through generations.
          </p>
        </article>

        <!-- Section 2: Festivals -->
        <article class="detail-article-section">
          <h2 class="detail-section-heading">
            <span>🎉</span> Celebrations & Festivals
          </h2>
          <p style="color: var(--text-muted); margin-bottom: 1rem;">
            Festivals in {name} are joyous occasions that bring communities together through sacred ceremonies, folk rituals, music, and authentic regional sweets.
          </p>
          <div class="cultural-subcards-grid">
            {festivals_html}
          </div>
        </article>

        <!-- Section 3: Dance & Performing Arts -->
        <article class="detail-article-section">
          <h2 class="detail-section-heading">
            <span>🎭</span> Traditional Dance & Drama
          </h2>
          <p style="color: var(--text-muted); margin-bottom: 1rem;">
            Expressive body rhythms, dramatic storytelling, and vibrant costumes make the performing arts of {name} celebrated across the nation.
          </p>
          <div class="cultural-subcards-grid">
            {dance_html}
          </div>
        </article>

        <!-- Section 4: Musical Heritage -->
        <article class="detail-article-section">
          <h2 class="detail-section-heading">
            <span>🎵</span> Musical Heritage & Folk Melodies
          </h2>
          <div class="cultural-subcards-grid">
            {music_html}
          </div>
        </article>

        <!-- Section 5: Food & Traditional Cuisine -->
        <article class="detail-article-section">
          <h2 class="detail-section-heading">
            <span>🍛</span> Culinary Heritage & Famous Dishes
          </h2>
          <p style="color: var(--text-muted); margin-bottom: 1rem;">
            A delightful culinary palette featuring indigenous spices, heirloom cooking techniques, and signature delicacies unique to {name}.
          </p>
          <div class="cultural-subcards-grid">
            {food_html}
          </div>
        </article>

        <!-- Section 6: Clothing & Textiles -->
        <article class="detail-article-section">
          <h2 class="detail-section-heading">
            <span>👗</span> Traditional Attire & Handlooms
          </h2>
          <div class="cultural-subcards-grid">
            {clothing_html}
          </div>
        </article>

        <!-- Section 7: Art & Handicrafts -->
        <article class="detail-article-section">
          <h2 class="detail-section-heading">
            <span>🎨</span> Art, Handicrafts & Master Crafts
          </h2>
          <div class="cultural-subcards-grid">
            {crafts_html}
          </div>
        </article>

        <!-- Section 8: Historic Heritage Sites -->
        <article class="detail-article-section">
          <h2 class="detail-section-heading">
            <span>🏛️</span> Monuments & Heritage Landmarks
          </h2>
          <div class="cultural-subcards-grid">
            {heritage_html}
          </div>
        </article>

        <!-- Section 9: Did You Know? Box -->
        <div class="did-you-know-card">
          <h4><span>💡</span> Did You Know?</h4>
          <ul>
            {did_you_know_html}
          </ul>
        </div>

      </div>

      <!-- Secondary Sidebar Column -->
      <aside class="detail-sidebar-column">
        
        <!-- Widget 1: Famous Places -->
        <div class="sidebar-widget">
          <h4>📍 Famous Places to Explore</h4>
          <div class="places-tag-cloud">
            {places_tags_html}
          </div>
        </div>

        <!-- Widget 2: Return to Map / Hub CTA -->
        <div class="sidebar-widget" style="background: var(--bg-cream-soft); text-align: center;">
          <h4 style="margin-bottom: 0.6rem;">Explore More of India</h4>
          <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1.4rem;">
            Discover neighboring states or search other traditions on our interactive map.
          </p>
          <a href="../explore.html" class="btn btn-primary" style="width: 100%;">
            ← Return to Explore Hub
          </a>
        </div>

        <!-- Widget 3: Related Regional Destinations -->
        <div class="sidebar-widget">
          <h4>🗺️ More from {region}</h4>
          <ul style="list-style: none;">
            {related_links_html}
          </ul>
        </div>

      </aside>

    </div>

  </main>

  <!-- Global Footer -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        
        <div class="footer-brand">
          <h3>🇮🇳 Bharat Darshan</h3>
          <p class="footer-tagline">“Celebrating India, One Tradition at a Time.”</p>
          <p class="footer-desc">
            A comprehensive, interactive cultural discovery platform built to educate, celebrate, and preserve the unparalleled diversity of India's states, territories, traditions, and arts.
          </p>
        </div>

        <div class="footer-col">
          <h5>Quick Navigation</h5>
          <ul class="footer-links">
            <li><a href="../index.html">Home</a></li>
            <li><a href="../explore.html">Explore Hub</a></li>
            <li><a href="../explore.html#states-section">All 28 States</a></li>
            <li><a href="../explore.html#uts-section">8 Union Territories</a></li>
            <li><a href="../about.html">About Bharat Darshan</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h5>Cultural Dimensions</h5>
          <ul class="footer-links">
            <li><a href="../explore.html?filter=dance">Classical & Folk Dance</a></li>
            <li><a href="../explore.html?filter=food">Regional Cuisines</a></li>
            <li><a href="../explore.html?filter=festivals">Sacred Festivals</a></li>
            <li><a href="../explore.html?filter=crafts">Art & Handicrafts</a></li>
            <li><a href="../explore.html?filter=heritage">UNESCO Heritage Sites</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h5>Cultural Spotlights</h5>
          <ul class="footer-links">
            <li><a href="../states/rajasthan.html">Rajasthan (Land of Kings)</a></li>
            <li><a href="../states/kerala.html">Kerala (God's Own Country)</a></li>
            <li><a href="../states/punjab.html">Punjab (Five Rivers)</a></li>
            <li><a href="../states/assam.html">Assam (Golden Silk)</a></li>
            <li><a href="../uts/ladakh.html">Ladakh (High Passes)</a></li>
          </ul>
        </div>

      </div>

      <div class="footer-bottom">
        <p>© 2026 Bharat Darshan. Built for educational and cultural discovery.</p>
        <p>Crafted with pride celebrating 🇮🇳 <strong>India — One Nation, Many Cultures</strong></p>
      </div>
    </div>
  </footer>

  <!-- Scripts -->
  <script src="../js/data.js"></script>
  <script src="../js/main.js"></script>
</body>
</html>
"""

if __name__ == '__main__':
    main()
