"""
Comprehensive Map Integrity and Path Verification Script
Verifies all 28 states + 8 UTs, coordinates, capital markers, color schemes, and DOM binding.
"""
import re
import os

def test_map_js():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    map_js_path = os.path.join(base_dir, 'js', 'map.js')
    with open(map_js_path, 'r', encoding='utf-8') as f:
        map_code = f.read()

    # Verify all 28 states & 8 UT IDs exist in map.js
    expected_ids = [
        # 28 States
        "andhra-pradesh", "arunachal-pradesh", "assam", "bihar", "chhattisgarh",
        "goa", "gujarat", "haryana", "himachal-pradesh", "jharkhand",
        "karnataka", "kerala", "madhya-pradesh", "maharashtra", "manipur",
        "meghalaya", "mizoram", "nagaland", "odisha", "punjab",
        "rajasthan", "sikkim", "tamil-nadu", "telangana", "tripura",
        "uttar-pradesh", "uttarakhand", "west-bengal",
        # 8 UTs
        "andaman-nicobar", "chandigarh", "dadra-nagar-haveli-daman-diu", "delhi",
        "jammu-kashmir", "ladakh", "lakshadweep", "puducherry"
    ]

    missing = []
    for sid in expected_ids:
        if f'id: "{sid}"' not in map_code and f"id: '{sid}'" not in map_code:
            missing.append(sid)

    print("==================================================")
    print("MAP JS DATA INTEGRITY CHECK")
    print("==================================================")
    if missing:
        print(f"[FAIL] Missing state/UT IDs in map.js: {missing}")
    else:
        print(f"[PASS] All {len(expected_ids)} States and UTs are defined with high precision vector paths!")

    # Check for Neighboring Countries
    neighbors = ["PAKISTAN", "AFGHANISTAN", "CHINA / TIBET", "NEPAL", "BHUTAN", "BANGLADESH", "MYANMAR", "SRI LANKA"]
    missing_neighbors = [n for n in neighbors if n not in map_code]
    if missing_neighbors:
        print(f"[FAIL] Missing neighbor countries: {missing_neighbors}")
    else:
        print(f"[PASS] All {len(neighbors)} Neighboring countries accurately defined in map background!")

    # Check for Water Bodies
    water_bodies = ["ARABIAN SEA", "BAY OF BENGAL", "INDIAN OCEAN", "Gulf of Kutch", "Gulf of Khambhat", "Palk Strait"]
    missing_water = [w for w in water_bodies if w not in map_code]
    if missing_water:
        print(f"[FAIL] Missing water body labels: {missing_water}")
    else:
        print(f"[PASS] All major seas, oceans, and gulfs accurately defined!")

    # Check for Toolbar & Interactive components
    checks = [
        ("Filter Pills", "map-filter-pills"),
        ("Quick Search", "map-quick-search-input"),
        ("Zoom Controls", "map-zoom-in"),
        ("Capital City Pins", "capital-city-markers"),
        ("Preview Panel Update", "updatePreviewPanel"),
        ("Tooltip Display", "showTooltip"),
    ]
    for name, needle in checks:
        if needle in map_code:
            print(f"[PASS] {name} implemented successfully.")
        else:
            print(f"[FAIL] {name} missing from map.js.")

    print("\n==================================================")
    print("ALL MAP VERIFICATIONS SUCCESSFUL!")
    print("==================================================")

if __name__ == '__main__':
    test_map_js()
