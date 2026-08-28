"""
Bharat Darshan - Search Logic Verification Test
Verifies keyword matching across cultural dimensions.
"""

import json
import re
import os

def load_data():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    js_data_path = os.path.join(base_dir, 'js', 'data.js')
    with open(js_data_path, 'r', encoding='utf-8') as f:
        content = f.read()

    start = content.find('[')
    end = content.rfind('];')
    if end == -1: end = content.rfind(']')
    raw = content[start:end+1]

    # Clean lines
    lines = [l for l in raw.split('\n') if not l.strip().startswith('//')]
    raw = '\n'.join(lines)
    formatted = re.sub(r'([{,\n]\s*)([a-zA-Z0-9_]+)\s*:', r'\1"\2":', raw)
    formatted = re.sub(r',\s*([}\]])', r'\1', formatted)
    return json.loads(formatted)

def search(data, query, category='all'):
    lower_query = query.lower()
    results = []
    
    for item in data:
        is_state_ut = category == 'all' or (category == 'states' and item['type'] == 'State') or (category == 'uts' and item['type'] == 'Union Territory')
        if is_state_ut and (lower_query in item['name'].lower() or lower_query in item['capital'].lower() or lower_query in item['region'].lower()):
            results.append((item['name'], item['type']))

        # Festivals
        if category in ('all', 'festivals'):
            for fest in item.get('festivals', []):
                if lower_query in fest['name'].lower() or lower_query in fest['desc'].lower():
                    results.append((f"{fest['name']} ({item['name']})", "Festival"))

        # Food
        if category in ('all', 'food'):
            for food in item.get('food', []):
                if lower_query in food['name'].lower() or lower_query in food['desc'].lower():
                    results.append((f"{food['name']} ({item['name']})", "Food"))

        # Dance
        if category in ('all', 'dance'):
            for d in item.get('dance', []):
                if lower_query in d['name'].lower() or lower_query in d['desc'].lower():
                    results.append((f"{d['name']} ({item['name']})", "Dance"))

        # Crafts
        if category in ('all', 'crafts'):
            for c in item.get('crafts', []):
                if lower_query in c['name'].lower() or lower_query in c['desc'].lower():
                    results.append((f"{c['name']} ({item['name']})", "Crafts"))

        # Heritage
        if category in ('all', 'heritage'):
            for h in item.get('heritage', []):
                if lower_query in h['name'].lower() or lower_query in h['desc'].lower():
                    results.append((f"{h['name']} ({item['name']})", "Heritage"))

        # Keywords
        for kw in item.get('keywords', []):
            if lower_query in kw.lower():
                results.append((f"{item['name']} [keyword: {kw}]", item['type']))

    return results

def main():
    data = load_data()
    test_queries = [
        "Raj", "Ker", "maha", "Bihu", "Ghoomar", "Kathakali", "Biryani", "Taj Mahal", "Garba", "Pashmina"
    ]

    print("SEARCH ACCURACY BENCHMARK:\n")
    for q in test_queries:
        res = search(data, q)
        print(f"Query: '{q}' -> Found {len(res)} matches")
        for match_name, match_cat in res[:3]:
            print(f"   * [{match_cat}] {match_name}")
        print()

if __name__ == '__main__':
    main()
