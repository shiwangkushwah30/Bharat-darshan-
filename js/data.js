/**
 * Bharat Darshan - Comprehensive Cultural Data Architecture
 * Covers all 28 States and 8 Union Territories of India
 */

const BHARAT_DATA = [
  // ================= 28 STATES =================
  {
    id: "andhra-pradesh",
    svgId: "IN-AP",
    name: "Andhra Pradesh",
    type: "State",
    capital: "Amaravati",
    region: "South India",
    tagline: "The Kohinoor of India & Cradle of Kuchipudi",
    description: "Andhra Pradesh is blessed with a vibrant coastline, glorious temples like Tirumala Venkateswara, ancient Buddhist sites, exquisite Kalamkari textiles, and the world-renowned classical dance Kuchipudi.",
    languages: ["Telugu", "Urdu", "Hindi", "English"],
    formation: "1 November 1956",
    heroImage: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Ugadi", desc: "Telugu New Year celebrated with festive dishes including Ugadi Pachadi which symbolizes the six tastes of life." },
      { name: "Sankranti", desc: "Four-day harvest carnival featuring Bhogi bonfires, colorful Rangolis (Muggulu), and sweet Pongal." },
      { name: "Brahmotsavam", desc: "Grand annual religious festival held at the sacred Tirumala Venkateswara Temple." },
      { name: "Visakha Utsav", desc: "A lively cultural festival celebrating Andhra's coastal traditions, arts, and folk heritage." }
    ],
    dance: [
      { name: "Kuchipudi", type: "Classical Dance", desc: "One of the eight classical dances of India, famous for fast footwork, expressive eyes, and dancing on the edges of a brass plate." },
      { name: "Kolattam", type: "Folk Dance", desc: "Stick dance performed by women in rhythmic synchrony during harvest and temple celebrations." },
      { name: "Dhimsa", type: "Tribal Dance", desc: "Lively community dance of the Valmiki and Porja tribes in Araku Valley." }
    ],
    music: [
      { name: "Carnatic Classical Heritage", desc: "Birthplace of legendary Saint Tyagaraja and Annamacharya, who composed thousands of devotional songs." },
      { name: "Burra Katha", desc: "Traditional oral storytelling accompanied by the rhythmic beat of the tambura and brass cymbals." }
    ],
    food: [
      { name: "Hyderabadi & Andhra Biryani", type: "Main", desc: "Fiery, fragrant spiced rice layered with marinated meat or veggies." },
      { name: "Pootharekulu", type: "Sweet", desc: "Paper-thin wafer sweet crafted from rice batter, filled with powdered sugar and ghee." },
      { name: "Gongura Pachadi", type: "Condiment", desc: "Tangy and fiery sorrel leaves pickle, a staple of authentic Andhra meals." },
      { name: "Pesarattu", type: "Breakfast", desc: "Crispy whole green gram pancake served with spicy ginger chutney (Allam Pachadi)." }
    ],
    clothing: [
      { name: "Dharmavaram & Uppada Sarees", desc: "Exquisite handloom silk sarees renowned for broad golden borders and lightweight jamdani weaves." },
      { name: "Pancha (Dhoti) & Lalchi", desc: "Traditional cotton or silk wrap attire worn by men with an angavastram over shoulders." }
    ],
    crafts: [
      { name: "Kalamkari Painting", desc: "Ancient craft of hand-painted or block-printed cotton textiles using natural vegetable dyes in Srikalahasti and Machilipatnam." },
      { name: "Kondapalli Toys", desc: "Lightweight softwood toys crafted with natural lac dyes portraying rural and mythological scenes." },
      { name: "Etikoppaka Lacquerware", desc: "Traditional wooden lacquer artifacts made with non-toxic vegetal colors." }
    ],
    heritage: [
      { name: "Tirumala Venkateswara Temple", desc: "World's most visited sacred shrine dedicated to Lord Venkateswara atop the Seven Hills." },
      { name: "Lepakshi Temple", desc: "16th-century Vijayanagara architectural wonder famed for its Hanging Pillar and giant monolithic Nandi." },
      { name: "Borra Caves", desc: "Million-year-old limestone karst rock formations situated in the Ananthagiri hills of Araku Valley." }
    ],
    famousPlaces: ["Tirupati", "Visakhapatnam Beach", "Araku Valley", "Lepakshi", "Amaravati Stupa", "Gandikota Grand Canyon"],
    didYouKnow: [
      "The world-famous Koh-i-Noor diamond was originally unearthed from Kollur Mine in Guntur district.",
      "Gandikota in Andhra Pradesh is widely hailed as the 'Grand Canyon of India' for its magnificent river gorge."
    ],
    keywords: ["andhra", "kuchipudi", "tirupati", "kalamkari", "kondapalli", "gongura", "pootharekulu", "lepakshi", "araku", "ugadi", "telugu"],
    page: "states/andhra-pradesh.html"
  },

  {
    id: "arunachal-pradesh",
    svgId: "IN-AR",
    name: "Arunachal Pradesh",
    type: "State",
    capital: "Itanagar",
    region: "North-East India",
    tagline: "The Land of the Dawn-Lit Mountains",
    description: "The first Indian land to greet the morning sun, Arunachal Pradesh is an untouched Himalayan wonderland of over 26 indigenous tribes, Buddhist monasteries, snow-clad passes, and lush subtropical forests.",
    languages: ["Nishi", "Adi", "Monpa", "Apatani", "English", "Hindi"],
    formation: "20 February 1987",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Losar", desc: "The Tibetan Buddhist New Year celebrated with prayer flags, mask dances, and traditional feasts." },
      { name: "Ziro Festival of Music", desc: "Celebrated outdoor music festival held in the picturesque pine-scented Ziro Valley." },
      { name: "Nyokum", desc: "Agricultural harmony festival celebrated by the Nyishi tribe to pray for bumper crops." },
      { name: "Mopin", desc: "Harvest festival of the Galo tribe featuring rice powder smearing and traditional Popir dance." }
    ],
    dance: [
      { name: "Chham (Mask Dance)", type: "Spiritual Dance", desc: "Performed by Buddhist lamas in colourful silk robes and fierce wooden masks depicting the triumph of virtue over evil." },
      { name: "Wancho Dance", type: "Tribal Folk Dance", desc: "Energetic group dance performed during Oriah festival with traditional headdresses." },
      { name: "Buiya Dance", type: "Folk Dance", desc: "Joyous celebratory dance of the Digaru Mishmi tribe." }
    ],
    music: [
      { name: "Folk Tribal Chants", desc: "Oral ballads celebrating ancestors, mountain spirits, and harvest rhythms." },
      { name: "Traditional Flutes & Drums", desc: "Handcrafted bamboo flutes and buffalo hide drums that create serene mountain melodies." }
    ],
    food: [
      { name: "Thukpa & Momos", type: "Comfort Food", desc: "Warm noodle soups and steamed dumplings packed with mountain herbs." },
      { name: "Pika Pila", type: "Pickle", desc: "Traditional Apatani pickle prepared from bamboo shoot, pork fat, and king chilli." },
      { name: "Lukter", type: "Snack", desc: "Sun-dried smoked meat spiced with hot bhut jolokia pepper." },
      { name: "Apong", type: "Traditional Beverage", desc: "Organic rice and millet brew fermented with indigenous forest herbs." }
    ],
    clothing: [
      { name: "Apatani & Monpa Weaves", desc: "Geometrically patterned handwoven wool coats, wrap skirts (Gale), and silver bead jewelry." },
      { name: "Nishi Headgear", desc: "Traditional cane woven helmets adorned with hornbill beaks and feathers." }
    ],
    crafts: [
      { name: "Thangka Painting", desc: "Sacred Buddhist scroll paintings created on silk and cotton with intricate gold leaf work." },
      { name: "Bamboo & Cane Crafting", desc: "Intricate baskets, bridges, storage units, and hats woven from wild Himalayan bamboo." },
      { name: "Wood Carving", desc: "Traditional tribal wood crafts portraying protective totems and masks." }
    ],
    heritage: [
      { name: "Tawang Monastery", desc: "India's largest Buddhist monastery and the second largest in the world, founded in 1680." },
      { name: "Sela Pass", desc: "High-altitude mountain pass situated at 13,700 feet offering dramatic Himalayan vistas." },
      { name: "Ita Fort", desc: "Historical 14th-century brick fort in Itanagar giving the state capital its name." }
    ],
    famousPlaces: ["Tawang", "Ziro Valley", "Sela Pass", "Namdapha National Park", "Itanagar", "Bum La Pass"],
    didYouKnow: [
      "Dong village in Arunachal Pradesh is the first place in India where the sun rises each morning at around 4:30 AM.",
      "Tawang Monastery houses a magnificent 28-foot gilded statue of Lord Buddha."
    ],
    keywords: ["arunachal", "tawang", "ziro", "losar", "sela pass", "monpa", "apatani", "thangka", "itanagar", "bamboo craft"],
    page: "states/arunachal-pradesh.html"
  },

  {
    id: "assam",
    svgId: "IN-AS",
    name: "Assam",
    type: "State",
    capital: "Dispur (Guwahati)",
    region: "North-East India",
    tagline: "The Land of Red Rivers & Golden Silk",
    description: "Nestled along the mighty Brahmaputra river, Assam is celebrated for world-famous Assam tea, the one-horned rhinoceros of Kaziranga, lustrous Muga golden silk, and energetic Bihu folk rhythms.",
    languages: ["Assamese", "Bodo", "Bengali", "Hindi", "English"],
    formation: "26 January 1950",
    heroImage: "https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Rongali Bihu", desc: "The joyous spring new year festival marking the arrival of the seeding season with spirited dance and music." },
      { name: "Ambubachi Mela", desc: "Annual tantric fertility festival celebrated at the historic Kamakhya Temple on Nilachal Hill." },
      { name: "Majuli Music & Raas Mahotsav", desc: "Spiritual theatrical spectacle depicting Lord Krishna's life in the river island of Majuli." },
      { name: "Bhogali Bihu", desc: "Harvest festival celebrated with community bonfires (Meji) and traditional rice cakes (Pitha)." }
    ],
    dance: [
      { name: "Bihu Dance", type: "Folk Dance", desc: "High-energy youth dance with rapid hand movements and rhythmic hip swaying accompanied by the dhol and pepa." },
      { name: "Sattriya", type: "Classical Dance", desc: "500-year-old classical dance form nurtured in the monastic Vaishnavite Sattras of Assam." },
      { name: "Bagurumba", type: "Folk Dance", desc: "Graceful butterfly dance performed by Bodo women in vibrant Dokhna attire." }
    ],
    music: [
      { name: "Borgeet", desc: "Lyrical classical devotional compositions written by Mahapurusha Srimanta Sankardev." },
      { name: "Tokari & Goalpariya Lokageet", desc: "Soulful folk songs played on the single-string Tokari and Dotara." }
    ],
    food: [
      { name: "Masor Tenga", type: "Curry", desc: "Light, tangy fish curry cooked with tomatoes, elephant apple (Ou Tenga), and aromatic mustard oil." },
      { name: "Khaar", type: "Traditional Dish", desc: "Unique digestive dish prepared using filtered water from charred sun-dried banana peels." },
      { name: "Pitha & Laru", type: "Dessert", desc: "Rice flour rolls stuffed with sweetened grated coconut and roasted sesame." },
      { name: "Assam Orthodox Tea", type: "Beverage", desc: "World-famous malty, rich, and amber-colored brew produced from lush tea estates." }
    ],
    clothing: [
      { name: "Muga Silk Mekhela Chador", desc: "Two-piece traditional royal attire woven from naturally golden, durable Muga silk." },
      { name: "Gamosa", desc: "Revered white and red handwoven cotton towel of honor, symbolizing respect and Assamese identity." }
    ],
    crafts: [
      { name: "Muga & Eri Golden Silk Weaving", desc: "Centuries-old sericulture heritage famous for eco-friendly 'Ahimsa' silk." },
      { name: "Jaapi Hat Making", desc: "Conical headgear woven from tightly woven bamboo, cane, and Tokou palm leaves." },
      { name: "Majuli Mask Making", desc: "Bamboo and clay masks crafted for ancient theatre in the Sattras." }
    ],
    heritage: [
      { name: "Kaziranga National Park", desc: "UNESCO World Heritage Site hosting two-thirds of the world's great one-horned rhinoceroses." },
      { name: "Kamakhya Temple", desc: "Ancient Shakti Peetha perched atop Nilachal Hill with rich spiritual significance." },
      { name: "Majuli River Island", desc: "The world's largest inhabited river island and the cultural epicenter of Neo-Vaishnavism." }
    ],
    famousPlaces: ["Kaziranga", "Kamakhya Temple", "Majuli Island", "Manas National Park", "Sivasagar Ahom Palaces", "Haflong"],
    didYouKnow: [
      "Assam is the sole producer of naturally shimmering golden Muga silk, which cannot be dyed and grows glossier with every wash.",
      "Majuli is the world's largest river island and has its own distinct district status."
    ],
    keywords: ["assam", "bihu", "kaziranga", "kamakhya", "muga silk", "mekhela chador", "masor tenga", "majuli", "dispur", "sattriya", "tea"],
    page: "states/assam.html"
  },

  {
    id: "bihar",
    svgId: "IN-BR",
    name: "Bihar",
    type: "State",
    capital: "Patna",
    region: "East India",
    tagline: "The Cradle of Buddhism & Ancient Wisdom",
    description: "Bihar is the sacred land where Prince Siddhartha attained enlightenment under the Bodhi Tree to become the Buddha, Lord Mahavira propagated Jainism, and ancient Nalanda University enlightened scholars from across the globe.",
    languages: ["Hindi", "Bhojpuri", "Maithili", "Magahi", "Urdu"],
    formation: "26 January 1950",
    heroImage: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Chhath Puja", desc: "An ancient, eco-conscious Vedic festival dedicated to Surya (Sun God) and Chhathi Maiya celebrated along holy river banks." },
      { name: "Sonepur Mela", desc: "Asia's largest traditional cattle and heritage fair held on Kartik Purnima along the Gandak river." },
      { name: "Sama Chakeva", desc: "Winter festival celebrated in Mithila honoring the sacred bond between brothers and sisters." },
      { name: "Rajgir Mahotsav", desc: "Vibrant three-day cultural festival showcasing classical dance and folk music." }
    ],
    dance: [
      { name: "Jat-Jatin", type: "Folk Dance", desc: "Romantic and theatrical folk dance of Mithila portraying the playful love and trials of a couple." },
      { name: "Bidesiya", type: "Folk Drama Dance", desc: "Emotional folk performance created by Bhikhari Thakur addressing social migration." },
      { name: "Jhijhiya", type: "Folk Dance", desc: "Women's dance with lit earthen pots balanced on heads during Navratri to ward off evil." }
    ],
    music: [
      { name: "Bhojpuri & Maithili Folk", desc: "Melodious ballads and Sohar songs sung during childbirth and weddings." },
      { name: "Dhrupad Tradition", desc: "Bihar boasts the famed Bettiah and Darbhanga Gharanas of classical Dhrupad music." }
    ],
    food: [
      { name: "Litti Chokha", type: "Main", desc: "Roasted whole wheat dough balls stuffed with spiced gram flour (Sattu), served with smoky roasted brinjal-tomato mash and pure ghee." },
      { name: "Thekua", type: "Prasad Sweet", desc: "Crispy fried cookies prepared with whole wheat flour, jaggery, and fennel seeds." },
      { name: "Khaja", type: "Sweet", desc: "Multi-layered flaky pastry dipped in sugar syrup, famed from Silao." },
      { name: "Sattu Paratha & Drink", type: "Comfort Food", desc: "Nutritious roasted gram flour dishes cherished across the state." }
    ],
    clothing: [
      { name: "Bhagalpuri Tussar Silk Saree", desc: "Famous lightweight and textured silk known as 'Peace Silk' from the Silk City of Bhagalpur." },
      { name: "Dhoti-Kurta & Gamchha", desc: "Traditional cotton attire with an iconic red-and-white gamchha over the shoulder." }
    ],
    crafts: [
      { name: "Madhubani (Mithila) Painting", desc: "World-renowned folk painting done using fingers, twigs, brushes, and natural pigments with geometric line drawings." },
      { name: "Sikki Grass Craft", desc: "Lacquered golden grass woven into decorative boxes, toys, and baskets in Mithila." },
      { name: "Tikuli Art", desc: "Ancient craft of enamelled bindi art transferred onto glazed wooden plates." }
    ],
    heritage: [
      { name: "Mahabodhi Temple Complex", desc: "UNESCO World Heritage Site in Bodh Gaya marking the spot of Gautama Buddha's Enlightenment." },
      { name: "Ancient Nalanda Mahavihara", desc: "Ruins of the 5th-century residential university that housed 10,000 students and 2,000 teachers." },
      { name: "Ashokan Pillars & Vaishali Stupa", desc: "Historic lion-capital pillars erected by Emperor Ashoka in the world's earliest known republic." }
    ],
    famousPlaces: ["Bodh Gaya", "Nalanda", "Rajgir", "Vaishali", "Patna Sahib Gurudwara", "Pawapuri"],
    didYouKnow: [
      "Vaishali in Bihar is regarded by historians as the world's first democratic republic with an elected assembly.",
      "Ancient Nalanda University library was so vast that it burned for over three months when attacked in 1193 CE."
    ],
    keywords: ["bihar", "patna", "bodh gaya", "nalanda", "chhath puja", "litti chokha", "madhubani", "buddha", "thekua", "mahavira", "rajgir"],
    page: "states/bihar.html"
  },

  {
    id: "chhattisgarh",
    svgId: "IN-CT",
    name: "Chhattisgarh",
    type: "State",
    capital: "Raipur",
    region: "Central India",
    tagline: "The Tribal Heart of India & Rice Bowl",
    description: "Abundant in pristine forests, cascading waterfalls, and ancient caves, Chhattisgarh preserves an extraordinary tribal civilization celebrated for Dhokra bell metal casting, Kosa silk, and spectacular Chitrakote Falls.",
    languages: ["Chhattisgarhi", "Hindi", "Gondi", "Halbi"],
    formation: "1 November 2000",
    heroImage: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Bastar Dussehra", desc: "A world-renowned 75-day long non-stop celebration worshipping Goddess Danteshwari with a gigantic wooden chariot." },
      { name: "Madai Festival", desc: "Vibrant tribal gathering featuring animal sacrifices, trance dances, and market fairs across Bastar." },
      { name: "Hareli", desc: "First festival of the farming year celebrating agricultural implements and cattle with playful bamboo stilt walking (Gedi)." }
    ],
    dance: [
      { name: "Panthi Dance", type: "Folk Dance", desc: "Spiritual dance of the Satnami community featuring breathtaking acrobatic human pyramids." },
      { name: "Raut Nacha", type: "Folk Dance", desc: "Vibrant warrior dance performed by the Yadav community during Diwali depicting Krishna's legends." },
      { name: "Karma Dance", type: "Tribal Dance", desc: "Performed around the sacred Karma tree during autumn by Gond and Baiga tribes." }
    ],
    music: [
      { name: "Pandwani Ballads", desc: "World-famous musical storytelling of the Mahabharata popularized globally by Padma Vibhushan Teejan Bai." },
      { name: "Bharthari Folk", desc: "Soulful songs narrating the renunciation of King Bharthari, sung with an Ektara and Sarangi." }
    ],
    food: [
      { name: "Chila & Fara", type: "Snack", desc: "Steamed or pan-fried rice flour rolls and crepes seasoned with mustard seeds and curry leaves." },
      { name: "Muthia", type: "Breakfast", desc: "Dumplings made of seasoned rice flour batter simmered in fragrant broth." },
      { name: "Bafauri", type: "Healthy Bite", desc: "Oil-free steamed chana dal dumplings spiced with ginger, garlic, and fresh coriander." },
      { name: "Chousela", type: "Festive Bread", desc: "Crispy deep-fried rice flour puris savored with spicy potato curry." }
    ],
    clothing: [
      { name: "Kosa Silk Sarees", desc: "Rare wild tussar silk sarees spun from Antheraea mylitta cocoons in Champa and Bilaspur." },
      { name: "Tribal Lugda & Polkha", desc: "Bright red and indigo dyed cotton drapes worn with heavy silver coin ornaments." }
    ],
    crafts: [
      { name: "Dhokra Bell Metal Art", desc: "4,000-year-old lost-wax metal casting craft creating striking folk figurines and deities." },
      { name: "Wrought Iron (Loha Shilp)", desc: "Recycled wrought iron heated in charcoal fires and shaped into tribal oil lamps and animal figures." },
      { name: "Terracotta & Wood Carving", desc: "Intricate wooden doors, memorial pillars, and terracotta votive animals." }
    ],
    heritage: [
      { name: "Chitrakote Falls", desc: "India's widest waterfall, famously called the 'Niagara of India', cascading over 300 meters wide on the Indravati river." },
      { name: "Sirpur Heritage Complex", desc: "7th-century brick Lakshmana Temple and grand Buddhist Viharas." },
      { name: "Kanger Valley & Kutumsar Caves", desc: "Underground subterranean limestone caves famous for stalactites and blind cavefish." }
    ],
    famousPlaces: ["Bastar", "Chitrakote Falls", "Sirpur", "Tirathgarh Falls", "Mainpat (Little Tibet)", "Danteshwari Temple"],
    didYouKnow: [
      "Bastar Dussehra lasts for 75 days, making it the longest festival celebrated anywhere in the world.",
      "Mainpat in Surguja district is fondly known as the 'Shimla of Chhattisgarh' and is home to a peaceful Tibetan refugee settlement."
    ],
    keywords: ["chhattisgarh", "raipur", "bastar", "dhokra", "chitrakote", "pandwani", "kosa silk", "dussehra", "fara", "sirpur"],
    page: "states/chhattisgarh.html"
  },

  {
    id: "goa",
    svgId: "IN-GA",
    name: "Goa",
    type: "State",
    capital: "Panaji",
    region: "West India",
    tagline: "The Pearl of the Orient & Coastal Harmony",
    description: "Famed for sun-kissed golden beaches, Portuguese colonial villas, UNESCO-listed Baroque churches, vibrant trance-folk music, and exquisite Indo-Portuguese seafood cuisine.",
    languages: ["Konkani", "Marathi", "English", "Portuguese", "Hindi"],
    formation: "30 May 1987",
    heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Goa Carnival", desc: "Lively four-day pre-Lenten carnival introduced in the 18th century led by King Momo with elaborate street parades." },
      { name: "Shigmo Utsav", desc: "Goan spring festival featuring colorful float parades, folk dances (Ghumat Aarti), and gulal throwing." },
      { name: "Feast of St. Francis Xavier", desc: "Solemn annual pilgrimage on 3rd December at Old Goa celebrating the saint whose relics reside in the Basilica." },
      { name: "Sao Joao", desc: "Monsoon festival where youth wear fruit crowns (kopels) and leap joyfully into village wells." }
    ],
    dance: [
      { name: "Fugdi & Dhalo", type: "Folk Dance", desc: "Joyous circle dances performed by Goan women during festive and harvest rituals." },
      { name: "Dekhni", type: "Indo-Western Folk Dance", desc: "A song-cum-dance celebrating traditional temple dancers accompanied by the Ghumat drum." },
      { name: "Kunbi Dance", type: "Tribal Folk Dance", desc: "Ancient rhythm dance of Goa's aboriginal settlers clad in red checkered sarees." }
    ],
    music: [
      { name: "Mando & Fado", desc: "Romantic ballads combining classical Portuguese melodies with Konkani poetic traditions." },
      { name: "Ghumat Aarti", desc: "Devotional rhythms played on the earthen pot drum (Ghumat) during Ganesh and temple feasts." }
    ],
    food: [
      { name: "Goan Fish Curry Thali", type: "Main", desc: "Kingfish cooked in coconut milk, fiery red Kashmiri chillies, and tangy Kokum, served with red rice." },
      { name: "Pork Vindaloo & Sorpotel", type: "Heritage Stew", desc: "Tangy, spicy meat slow-cooked in wine vinegar and roasted spices." },
      { name: "Bebinca", type: "Dessert", desc: "Traditional 7-to-16 layered Indo-Portuguese pudding made from coconut milk, egg yolks, and ghee." },
      { name: "Feni", type: "Heritage Drink", desc: "Indigenous GI-tagged distilled liquor crafted from cashew apples or coconut toddy." }
    ],
    clothing: [
      { name: "Kunbi Saree", desc: "Iconic red-and-white checked handwoven cotton drape knotted over the shoulder without a blouse." },
      { name: "Pano Bhaju", desc: "Embroidered silk and velvet costume worn during Mando dance performances." }
    ],
    crafts: [
      { name: "Azulejos Hand-Painted Tiles", desc: "Glazed ceramic blue-and-yellow tiles adorning colonial houses and nameplates." },
      { name: "Coconut Shell Carving", desc: "Artistic bowls, lamps, and showpieces crafted from hard coconut shells." },
      { name: "Terracotta Pottery", desc: "Earthen pots, rooftop tiles, and cooking vessels handcrafted in Bicholim." }
    ],
    heritage: [
      { name: "Basilica of Bom Jesus", desc: "16th-century UNESCO World Heritage Baroque church housing the sacred tomb of St. Francis Xavier." },
      { name: "Se Cathedral", desc: "One of Asia's largest churches renowned for its magnificent Golden Bell." },
      { name: "Fort Aguada", desc: "17th-century Portuguese coastal fortress and lighthouse overlooking the Arabian Sea." }
    ],
    famousPlaces: ["Old Goa", "Panaji Latin Quarter (Fontainhas)", "Calangute & Palolem Beaches", "Dudhsagar Falls", "Fort Aguada", "Anjuna Flea Market"],
    didYouKnow: [
      "Goa was ruled by the Portuguese for 451 years — longer than the British ruled India — until its liberation in 1961.",
      "Dudhsagar Falls, plummeting from a height of 310 meters on the Mandovi River, is one of India's tallest four-tiered waterfalls."
    ],
    keywords: ["goa", "panaji", "carnival", "bom jesus", "bebinca", "vindaloo", "shigmo", "dudhsagar", "fontainhas", "kunbi", "feni"],
    page: "states/goa.html"
  },

  {
    id: "gujarat",
    svgId: "IN-GJ",
    name: "Gujarat",
    type: "State",
    capital: "Gandhinagar",
    region: "West India",
    tagline: "The Land of Legends, Lions & Vibrant Garba",
    description: "The birthplace of Mahatma Gandhi and Sardar Patel, Gujarat is a vibrant hub of entrepreneurship, the white salt desert of Kutch, the Asiatic lions of Gir, intricate Patola textiles, and the world's longest dance festival — Navratri.",
    languages: ["Gujarati", "Hindi", "Kutchi", "English"],
    formation: "1 May 1960",
    heroImage: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Navratri & Garba", desc: "World's largest 9-night dance festival where millions dance in synchrony in colorful Chaniya Cholis." },
      { name: "Rann Utsav", desc: "Spectacular full-moon desert carnival held in the great White Salt Desert of Kutch." },
      { name: "International Kite Festival (Uttarayan)", desc: "Sky-filling celebration on Makar Sankranti where millions fly intricately crafted paper kites." },
      { name: "Modhera Dance Festival", desc: "Classical dance extravaganza held against the illuminated backdrop of the 11th-century Sun Temple." }
    ],
    dance: [
      { name: "Garba", type: "UNESCO Intangible Cultural Heritage", desc: "Circular clapping dance honoring Goddess Shakti around an illuminated perforated clay lamp (Garbhadeepa)." },
      { name: "Dandiya Raas", type: "Folk Dance", desc: "High-energy dance performed with decorated wooden sticks reenacting Krishna and the Gopis' Raas-Leela." },
      { name: "Tippani Dance", type: "Folk Dance", desc: "Rhythmic floor-beating dance performed by the women of Saurashtra using wooden mallets." }
    ],
    music: [
      { name: "Sugam Sangeet & Dayro", desc: "Soulful Gujarati poetry recitals and folk story gatherings under starlit village skies." },
      { name: "Haveli Sangeet", desc: "Devotional temple music tradition dedicated to Lord Shrinathji of the Pushtimarg sect." }
    ],
    food: [
      { name: "Gujarati Thali", type: "Full Meal", desc: "Balanced vegetarian spread harmonizing sweet, salty, spicy, and tangy flavors in every bite." },
      { name: "Dhokla & Khandvi", type: "Snack", desc: "Steamed fermented chickpea cakes and tightly rolled gram flour spirals tempered with mustard seeds." },
      { name: "Undhiyu", type: "Winter Specialty", desc: "Slow-cooked earthen pot medley of surti papdi, purple yam, brinjal, and fenugreek dumplings (Muthiya)." },
      { name: "Fafda-Jalebi", type: "Breakfast", desc: "Crispy chickpea flour batons paired with hot spiraled saffron syrup jalebis and raw papaya sambharo." }
    ],
    clothing: [
      { name: "Bandhani & Chaniya Choli", desc: "Tie-and-dye mirror-work ghagras and dupattas sparkling with vibrant Gujarati embroidery." },
      { name: "Patan Patola Saree", desc: "Double ikat silk masterpiece requiring months of precision weaving where both sides look identical." },
      { name: "Kediyu & Chorno", desc: "Pleated frock-style top and fitted dhoti trousers worn by Gujarati men during Garba." }
    ],
    crafts: [
      { name: "Rogan Painting", desc: "Rare 400-year-old art form from Nirona village using castor oil paste applied with a metal stylus." },
      { name: "Kutch Mirror Embroidery (Rabari)", desc: "Vibrant needlework integrating thousands of tiny reflecting mirrors into dense patterns." },
      { name: "Sankheda Lacquered Furniture", desc: "Teakwood furniture treated with natural lacquer and gold-tinted leaves." }
    ],
    heritage: [
      { name: "Statue of Unity", desc: "World's tallest statue (182 meters) dedicated to Sardar Vallabhbhai Patel overlooking the Narmada River." },
      { name: "Rani Ki Vav (Patan)", desc: "UNESCO World Heritage subterranean stepwell designed as an inverted temple with over 500 principal sculptures." },
      { name: "Gir National Park", desc: "The sole natural habitat in the world for the majestic Asiatic Lion." },
      { name: "Sun Temple, Modhera", desc: "11th-century Solanki architectural marvel positioned so the first sunrays fall on the deity's crown." }
    ],
    famousPlaces: ["Rann of Kutch", "Statue of Unity", "Gir National Park", "Rani Ki Vav", "Somnath Temple", "Dwarka", "Sabarmati Ashram"],
    didYouKnow: [
      "Gujarat's Garba was officially inscribed on UNESCO's Intangible Cultural Heritage of Humanity list in 2023.",
      "Rani ki Vav stepwell in Patan was built by Queen Udayamati in the 11th century as a memorial to King Bhimdev I."
    ],
    keywords: ["gujarat", "gandhinagar", "garba", "navratri", "rann of kutch", "statue of unity", "dhokla", "patola", "undhiyu", "gir lion", "modhera", "ahmedabad"],
    page: "states/gujarat.html"
  },

  {
    id: "haryana",
    svgId: "IN-HR",
    name: "Haryana",
    type: "State",
    capital: "Chandigarh",
    region: "North India",
    tagline: "The Land of the Bhagavad Gita & Olympic Champions",
    description: "Revered as the historic battlefield of Kurukshetra where Lord Krishna delivered the holy message of the Bhagavad Gita, Haryana is a powerhouse of agriculture, wrestling, dairy farming, and vibrant folk fairs.",
    languages: ["Haryanvi", "Hindi", "Punjabi", "English"],
    formation: "1 November 1966",
    heroImage: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Surajkund International Crafts Mela", desc: "World's largest crafts fair bringing together master artisans, handlooms, and folk artists annually in Faridabad." },
      { name: "Gita Jayanti Mahotsav", desc: "International festival celebrated in Kurukshetra commemorating the divine discourse of the Bhagavad Gita." },
      { name: "Gugga Naumi", desc: "Traditional religious fair celebrated in honor of folk deity Gugga Pir (Snake Lord)." }
    ],
    dance: [
      { name: "Phag Dance", type: "Folk Dance", desc: "Festive agricultural dance performed during the month of Phalgun by men and women with singing and dhol beats." },
      { name: "Dhamal Dance", type: "Ancient Folk Dance", desc: "Spirited warrior dance dating back to the Mahabharata era, performed under open moonlit nights." },
      { name: "Saang (Swang)", type: "Folk Theatre Dance", desc: "Traditional operatic dance drama based on mythological and folk romances." }
    ],
    music: [
      { name: "Ragni", desc: "Dynamic Haryanvi folk ballads narrating heroic tales, morals, and village humor." },
      { name: "Sarangi & Been Jugalbandi", desc: "Soul-stirring folk melodies played on the ancient Sarangi, Been, and Ghungroos." }
    ],
    food: [
      { name: "Bajra Khichdi with Ghee", type: "Comfort Meal", desc: "Slow-cooked pearl millet and moong dal mash served with generous scoops of homemade white butter (Makkhan)." },
      { name: "Kadhi Pakora", type: "Main", desc: "Tangy curd-based gram flour curry enriched with crispy onion pakoras." },
      { name: "Kachri ki Chutney", type: "Condiment", desc: "Wild cucumber relish ground with whole red chillies and garlic." },
      { name: "Ghevar & Churma", type: "Sweet", desc: "Honeycomb dessert and sweetened crushed wheat parathas loaded with dry fruits." }
    ],
    clothing: [
      { name: "Daaman, Kurti & Chunder", desc: "Flared 52-yard heavy skirt (Daaman), fitted cotton shirt, and printed veil." },
      { name: "Khandwa Turban & Kurta-Pajama", desc: "Proud Haryanvi headgear symbolizing honor, paired with crisp white cotton kurta." }
    ],
    crafts: [
      { name: "Panipat Handloom Weaving", desc: "Known as the 'Textile City', famous for blankets, durries, and handwoven rugs." },
      { name: "Terracotta Pottery & Clay Sculptures", desc: "Traditional clay storage vessels and decorative artefacts handcrafted in Jhajjar." },
      { name: "Wood Carving & Mudha Making", desc: "Reeds and cane woven into rustic and ergonomic Mudha chairs." }
    ],
    heritage: [
      { name: "Brahma Sarovar (Kurukshetra)", desc: "Ancient holy water tank where millions take a holy dip during solar eclipses." },
      { name: "Rakhigarhi", desc: "The largest Indus Valley Civilization site spanning over 350 hectares." },
      { name: "Yadavindra Gardens (Pinjore)", desc: "17th-century Mughal terraced garden built in the Patiala dynasty style." }
    ],
    famousPlaces: ["Kurukshetra", "Surajkund", "Pinjore Gardens", "Sultanpur Bird Sanctuary", "Rakhigarhi", "Damdama Lake"],
    didYouKnow: [
      "Kurukshetra is the hallowed land where the 18-day epic battle of the Mahabharata was fought and the Bhagavad Gita was expounded.",
      "Haryana produces a disproportionate number of India's Olympic and Commonwealth medalists, particularly in wrestling and boxing."
    ],
    keywords: ["haryana", "chandigarh", "kurukshetra", "surajkund", "bhagavad gita", "bajra khichdi", "phag dance", "panipat", "rakhigarhi", "ragni"],
    page: "states/haryana.html"
  },

  {
    id: "himachal-pradesh",
    svgId: "IN-HP",
    name: "Himachal Pradesh",
    type: "State",
    capital: "Shimla (Summer), Dharamshala (Winter)",
    region: "North India",
    tagline: "Devbhoomi — The Abode of the Gods",
    description: "Cradled by the snowy peaks of the Western Himalayas, Himachal Pradesh is an alpine sanctuary of ancient deodar forests, Tibetan monasteries, wooden pagoda temples, apple orchards, and vibrant Kullu shawls.",
    languages: ["Hindi", "Pahari", "Kangri", "Mandeali", "Tibetan", "English"],
    formation: "25 January 1971",
    heroImage: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Kullu Dussehra", desc: "Week-long international festival where over 200 village deities (Devtas) gather to pay homage to Lord Raghunath in Dhalpur ground." },
      { name: "Mandi Shivratri", desc: "Grand 7-day fair celebrating Lord Shiva with a grand gathering of village palanquin deities." },
      { name: "Minjar Fair", desc: "Celebration of maize blossom in Chamba with grand folk processions and silk tassels offered to the Ravi river." },
      { name: "Losar & Halda", desc: "Snow festival and Buddhist New Year celebrated in the dramatic Lahaul and Spiti valleys." }
    ],
    dance: [
      { name: "Nati Dance", type: "Guinness World Record Folk Dance", desc: "Slow, graceful synchronized chain dance performed by dancers holding hands in vibrant Himachali attire." },
      { name: "Chham Mask Dance", type: "Tibetan Monastery Dance", desc: "Sacred monastic dance performed with elaborate silk robes to ward off malevolent forces." },
      { name: "Dangi Dance", type: "Folk Dance", desc: "Energetic women's dance of Chamba performed during the harvest season." }
    ],
    music: [
      { name: "Jhoori & Laman", desc: "Romantic Pahari couplets echoing across deep Himalayan valleys." },
      { name: "Karnal & Ransingha Brass Trumpets", desc: "Long curving brass horns blown during temple processions to announce the arrival of the deities." }
    ],
    food: [
      { name: "Himachali Dham", type: "Traditional Feast", desc: "Elaborate multi-course festive meal prepared without onions and garlic by hereditary chefs (Botis), featuring Madra, Mah Dal, and Meetha." },
      { name: "Chana Madra", type: "Delicacy", desc: "Chickpeas slow-cooked in a rich spiced yogurt gravy with cardamom and raisins." },
      { name: "Siddu", type: "Steamed Bread", desc: "Fluffy fermented wheat bun stuffed with crushed walnuts, poppy seeds, and spices, drenched in pure ghee." },
      { name: "Tudkiya Bhath", type: "Rice Dish", desc: "Pahari spiced rice cooked with lentils, potatoes, and yogurt." }
    ],
    clothing: [
      { name: "Himachali Topi (Cap)", desc: "Iconic velvet and wool cap adorned with colourful embroidered bands representing different regions (Kullu, Kinnaur, Bushahr)." },
      { name: "Pattoo & Dhaatu", desc: "Handwoven woollen blanket wrapped as a dress, paired with a headscarf (Dhaatu)." }
    ],
    crafts: [
      { name: "Kullu & Kinnauri Shawls", desc: "GI-tagged geometric patterned pure wool, pashmina, and angora shawls woven on handlooms." },
      { name: "Chamba Rumal", desc: "Double-sided satin-stitch embroidery (Dorukha) depicting Pahari miniature paintings on muslin." },
      { name: "Kangra Miniature Paintings", desc: "Exquisite 18th-century court paintings created with natural stone colours illustrating Gita Govinda." }
    ],
    heritage: [
      { name: "Kalka-Shimla Toy Train", desc: "UNESCO World Heritage mountain railway built in 1903 navigating 102 tunnels and 864 bridges." },
      { name: "Hidimba Devi Temple (Manali)", desc: "16th-century four-tiered wooden pagoda temple set within a dense sanctuary of deodar cedar trees." },
      { name: "Tabo & Ki Monasteries (Spiti)", desc: "1,000-year-old high altitude monasteries dubbed the 'Ajanta of the Himalayas'." }
    ],
    famousPlaces: ["Shimla", "Manali", "Dharamshala & McLeod Ganj", "Spiti Valley", "Kullu", "Dalhousie", "Khajjiar"],
    didYouKnow: [
      "The Kalka-Shimla Railway ascends from 656 meters to 2,075 meters across a span of 96 kilometers, featuring 102 operational tunnels.",
      "Himachal's Kullu Nati dance holds a Guinness World Record as the largest folk dance in terms of participants."
    ],
    keywords: ["himachal", "shimla", "manali", "dharamshala", "kullu", "nati", "dham", "siddu", "spiti", "chamba", "kangra", "toy train"],
    page: "states/himachal-pradesh.html"
  },

  {
    id: "jharkhand",
    svgId: "IN-JH",
    name: "Jharkhand",
    type: "State",
    capital: "Ranchi",
    region: "East India",
    tagline: "The Land of Forests & Tribal Heritage",
    description: "Carved from the Chota Nagpur plateau, Jharkhand is a mineral-rich treasure trove of roaring waterfalls (Hundru, Jonha), sacred tribal groves (Sarna), ancient rock art, and the world-renowned Sohrai and Kohbar murals.",
    languages: ["Hindi", "Santhali", "Mundari", "Ho", "Kurukh", "Nagpuri"],
    formation: "15 November 2000",
    heroImage: "https://images.unsplash.com/photo-1596707328906-8bceb0a99709?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Sarhul", desc: "Vibrant tribal spring festival celebrating Mother Earth and the blossoming of sacred Sal flowers (Sarjom Baa)." },
      { name: "Karam Festival", desc: "Worship of the Karam tree for fertility, prosperity, and ecological harmony among Santhal and Oraon tribes." },
      { name: "Sohrai", desc: "Harvest and cattle festival where tribal women paint elaborate mud murals on house walls." },
      { name: "Mage Parab", desc: "New Year and cleansing harvest festival of the Ho tribe." }
    ],
    dance: [
      { name: "Chhau Dance (Seraikella)", type: "UNESCO Intangible Heritage", desc: "Lyrical martial arts dance drama performed with stylized painted masks and acrobatic jumps." },
      { name: "Jhumair", type: "Folk Dance", desc: "Joyous community group dance performed during harvest season accompanied by the Madal drum." },
      { name: "Paika Dance", type: "Martial Folk Dance", desc: "High-energy warrior dance performed by Munda men holding shiny swords and shields." }
    ],
    music: [
      { name: "Nagpuri & Santhali Folk Songs", desc: "Lilting acoustic melodies harmonized by the Madal, Dholak, Bansi (flute), and Nagara." },
      { name: "Karam Geet", desc: "Traditional rhythmic storytelling songs passed down generations orally." }
    ],
    food: [
      { name: "Dhuska", type: "Snack", desc: "Deep-fried savory pancakes made from rice and chana dal batter, served with spicy potato-gram curry (Ghugni)." },
      { name: "Rugra & Puttu Mushroom Curry", type: "Delicacy", desc: "Rare, flavorful wild subterranean mushrooms harvested from Sal forests during monsoons." },
      { name: "Chilka Roti", type: "Flatbread", desc: "Delicate crepe made from soaked rice and chana dal flour." },
      { name: "Arsa Roti & Tilkut", type: "Sweet", desc: "Festive rice-jaggery cakes and crispy sesame sweets." }
    ],
    clothing: [
      { name: "Panchi & Parhan", desc: "Traditional two-piece handwoven cotton garment worn by Santhali women with checked borders." },
      { name: "Bhagwan (Dhoti)", desc: "Simple unstitched cotton drape worn by tribal men during ceremonies." }
    ],
    crafts: [
      { name: "Sohrai & Kohbar Painting", desc: "GI-tagged ancient ritualistic mud wall murals created using natural ochre, charcoal, and kaolin clay." },
      { name: "Pyatkar Scroll Painting", desc: "One of the oldest surviving tribal scroll paintings portraying life after death, preserved in Amadubi village." },
      { name: "Tribal Wood & Bamboo Craft", desc: "Smoking pipes, hunting bows, baskets, and musical flutes handcrafted from bamboo." }
    ],
    heritage: [
      { name: "Baidyanath Jyotirlinga (Deoghar)", desc: "One of the 12 sacred Jyotirlinga shrines of Lord Shiva and an ancient Shakti Peetha." },
      { name: "Parasnath (Shikharji)", desc: "The holiest pilgrimage site of Jainism where twenty of the twenty-four Tirthankaras attained Nirvana." },
      { name: "Hundru & Dassam Falls", desc: "Spectacular plateau waterfalls plunging over jagged basalt rocks." }
    ],
    famousPlaces: ["Ranchi Waterfalls", "Deoghar", "Betla National Park", "Netarhat (Queen of Chotanagpur)", "Parasnath Hill", "Hazaribagh"],
    didYouKnow: [
      "Birsa Munda, the legendary tribal freedom fighter and folk hero who spearheaded the Millenarian movement against British rule, was born in Ulihatu, Jharkhand.",
      "Netarhat is famous as the 'Queen of Chotanagpur' for its breathtaking sunrise and sunset vistas."
    ],
    keywords: ["jharkhand", "ranchi", "sarhul", "chhau", "dhuska", "sohrai", "deoghar", "birsa munda", "santhal", "netarhat"],
    page: "states/jharkhand.html"
  },

  {
    id: "karnataka",
    svgId: "IN-KA",
    name: "Karnataka",
    type: "State",
    capital: "Bengaluru",
    region: "South India",
    tagline: "One State, Many Worlds",
    description: "A breathtaking confluence of high-tech innovation and timeless heritage, Karnataka spans the ruined Vijayanagara empire at Hampi, the opulent Mysore Palace, the theatrical spectacle Yakshagana, and aromatic Coorg coffee plantations.",
    languages: ["Kannada", "Tulu", "Kodava", "Konkani", "Urdu", "English"],
    formation: "1 November 1956",
    heroImage: "https://images.unsplash.com/photo-1600100397608-f010e42e4726?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Mysuru Dasara", desc: "Grand 10-day royal carnival featuring the illuminated Mysore Palace and the famed Jumbo Savari elephant procession carrying the golden Howdah." },
      { name: "Kambala", desc: "Thrilling traditional annual buffalo race held on muddy paddy tracks across coastal Dakshina Kannada and Udupi." },
      { name: "Hampi Utsav", desc: "Grand cultural extravaganza held amidst the UNESCO ruins of the medieval Vijayanagara capital." },
      { name: "Karaga", desc: "Bengaluru's oldest cultural festival where a priest balances a floral pyramid without letting it touch the ground." }
    ],
    dance: [
      { name: "Yakshagana", type: "Theatrical Dance", desc: "Grand overnight dance drama combining elaborate facial makeup, towering headdresses, resonant high-pitch singing, and dynamic footwork." },
      { name: "Dollu Kunitha", type: "Folk Dance", desc: "High-octane drum dance performed by men of the Kuruba community with heavy drums strapped across chests." },
      { name: "Suggi Kunitha", type: "Harvest Dance", desc: "Coastal harvest dance performed by farmers wearing monumental hand-carved floral headdresses." }
    ],
    music: [
      { name: "Carnatic & Hindustani Legacy", desc: "Home of Purandara Dasa (Father of Carnatic music) and legends like Pandit Bhimsen Joshi and Gangubai Hangal." },
      { name: "Vachana Sahitya Chants", desc: "Philosophical 12th-century verses composed by Lord Basaveshwara set to soul-stirring classical ragas." }
    ],
    food: [
      { name: "Bisi Bele Bath", type: "Rice Dish", desc: "Aromatic spicy rice-lentil stew cooked with fresh vegetables, nutmeg, and ghee." },
      { name: "Mysore Masala Dosa", type: "Breakfast", desc: "Crispy fermented crepe smeared with fiery red garlic chutney and stuffed with spiced potatoes." },
      { name: "Mysore Pak", type: "Dessert", desc: "Mouth-melting royal fudge crafted from roasted gram flour, pure desi ghee, and caramelized sugar." },
      { name: "Neer Dosa & Pandi Curry", type: "Regional Feast", desc: "Lacy feather-light rice crepes from Mangalore and spicy Coorg pork stew." }
    ],
    clothing: [
      { name: "Mysore Silk Saree", desc: "Opulent pure mulberry silk sarees embellished with 100% pure gold zari borders." },
      { name: "Ilkal Saree", desc: "Traditional handloom saree from North Karnataka featuring a distinctive red 'Tope Teni' pallu." },
      { name: "Mysore Peta", desc: "Regal silk turban fringed with gold lace, worn by Vijayanagara and Wodeyar kings." }
    ],
    crafts: [
      { name: "Channapatna Wooden Toys", desc: "GI-tagged smooth wooden toys colored with safe vegetal lac dyes from the 'Toy Town'." },
      { name: "Mysore Sandalwood & Rosewood Inlay", desc: "Intricate furniture and artifacts embedded with wood inlays and fragrant sandalwood carvings." },
      { name: "Bidriware (Bidar)", desc: "Ancient 14th-century metal craft where pure silver sheets are inlaid onto blackened zinc and copper alloy." }
    ],
    heritage: [
      { name: "Group of Monuments at Hampi", desc: "UNESCO World Heritage capital of the Vijayanagara Empire featuring the iconic Stone Chariot and musical pillars." },
      { name: "Mysore Palace (Amba Vilas)", desc: "Stunning Indo-Saracenic royal palace illuminated by nearly 100,000 electric bulbs." },
      { name: "Hoysala Temples of Belur, Halebidu & Somanathapura", desc: "UNESCO World Heritage star-shaped 12th-century chloritic schist temples with intricate soapstone sculptures." },
      { name: "Gol Gumbaz (Vijayapura)", desc: "Mausoleum of Mohammed Adil Shah boasting the world's second-largest dome without pillar support and an acoustic Whispering Gallery." }
    ],
    famousPlaces: ["Hampi", "Mysuru", "Bengaluru", "Coorg (Kodagu)", "Gokarna", "Belur & Halebidu", "Bandipur Tiger Reserve"],
    didYouKnow: [
      "Hampi's Vittala Temple features 56 musical stone pillars that produce resonant musical notes when gently tapped.",
      "Karnataka produces over 70% of India's total coffee, with the first beans planted by Sufi saint Baba Budan in the 17th century."
    ],
    keywords: ["karnataka", "bengaluru", "hampi", "mysuru", "mysore palace", "yakshagana", "bisi bele bath", "mysore pak", "channapatna", "coorg", "hoysala"],
    page: "states/karnataka.html"
  },

  {
    id: "kerala",
    svgId: "IN-KL",
    name: "Kerala",
    type: "State",
    capital: "Thiruvananthapuram",
    region: "South India",
    tagline: "God's Own Country & Land of Spices",
    description: "A tropical paradise fringed by palm-lined backwaters, emerald tea estates of Munnar, serene Arabian Sea beaches, millennia-old Ayurvedic healing, and the mesmerizing classical drama of Kathakali.",
    languages: ["Malayalam", "English", "Tamil", "Hindi"],
    formation: "1 November 1956",
    heroImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Onam", desc: "Grand 10-day harvest homecoming festival of legendary King Mahabali featuring floral carpets (Pookkalam), Vallam Kali snake boat races, and the grand Onasadya." },
      { name: "Thrissur Pooram", desc: "The 'Mother of all Poorams' held at Vadakkunnathan Temple featuring 30 caparisoned elephants, Kudamattam umbrella exchange, and Ilanjithara Melam percussion." },
      { name: "Vishu", desc: "Malayalam New Year celebrated with Vishukkani (sacred morning viewing of gold, grains, and mirror) and gift money (Vishukkaineetam)." },
      { name: "Theyyam Festival", desc: "Sacred ritual dance festival in North Malabar where performers invoke ancestral deities in divine trance." }
    ],
    dance: [
      { name: "Kathakali", type: "Classical Dance Drama", desc: "World-renowned classical dance drama featuring magnificent makeup (Pacha, Kathi, Minukku), expressive eye movements (Navarasas), and mudras." },
      { name: "Mohiniyattam", type: "Classical Dance", desc: "The 'Dance of the Enchantress', known for its lyrical grace, swaying movements like palm leaves, and white-and-gold Kasavu costume." },
      { name: "Theyyam", type: "Ritual Dance", desc: "Ancient temple performance combining fiery torches, towering headgear, and shamanic spirit incarnation." }
    ],
    music: [
      { name: "Sopana Sangeetham", desc: "Devotional classical singing performed alongside temple steps to the accompaniment of the hourglass drum (Idakka)." },
      { name: "Panchavadyam & Chenda Melam", desc: "Thunderous temple percussion ensembles featuring Chenda, Maddalam, Timila, Ilathalam, and Kuzhal." }
    ],
    food: [
      { name: "Kerala Sadhya", type: "Grand Feast", desc: "Vegetarian banquet of 24+ dishes served on a fresh banana leaf including Parippu, Sambar, Avial, Thoran, Olan, and Payasam." },
      { name: "Appam with Ishtu", type: "Breakfast", desc: "Crispy-edged, fluffy-centered fermented rice hopper served with creamy coconut milk vegetable or meat stew." },
      { name: "Karimeen Pollichathu", type: "Seafood Specialty", desc: "Pearl spot fish marinated in spicy masala, wrapped in banana leaf, and pan-roasted." },
      { name: "Puttu and Kadala Curry", type: "Breakfast", desc: "Steamed layered cylinders of ground rice and coconut served with black chickpea curry." }
    ],
    clothing: [
      { name: "Kasavu Saree & Mundu", desc: "Iconic handwoven off-white cotton fabric with pure golden zari borders (Kara)." },
      { name: "Mundu & Neriyathu", desc: "Ancient two-piece traditional drape worn by women for ceremonies." }
    ],
    crafts: [
      { name: "Aranmula Kannadi", desc: "Rare GI-tagged metal-alloy mirrors handcrafted in Aranmula using a secret metallurgical formula." },
      { name: "Coir & Jute Craft", desc: "Eco-friendly mats, ropes, and wall hangings spun from natural coconut fiber." },
      { name: "Nettipattam (Elephant Accoutrements)", desc: "Glittering golden caparisons adorned with thousands of metal beads for temple elephants." }
    ],
    heritage: [
      { name: "Kerala Backwaters & Houseboats", desc: "Intricate network of 900 km of interconnected canals, rivers, and lakes around Alappuzha and Kumarakom." },
      { name: "Padmanabhaswamy Temple", desc: "Magnificent Dravidian temple in Thiruvananthapuram housing subterranean treasure vaults." },
      { name: "Mattancherry Palace (Dutch Palace)", desc: "16th-century palace in Kochi renowned for Hindu mythological murals." }
    ],
    famousPlaces: ["Alappuzha (Alleppey)", "Munnar", "Kochi & Fort Kochi", "Wayanad", "Varkala Beach", "Thekkady (Periyar)"],
    didYouKnow: [
      "Aranmula Kannadi is a 100% metal alloy mirror that eliminates secondary reflections, unlike modern glass mirrors.",
      "Kerala is the birthplace of Kalaripayattu, widely regarded as the oldest surviving martial art in the world."
    ],
    keywords: ["kerala", "thiruvananthapuram", "kathakali", "onam", "mohiniyattam", "backwaters", "sadhya", "kalaripayattu", "munnar", "kochi", "kasavu"],
    page: "states/kerala.html"
  },

  {
    id: "madhya-pradesh",
    svgId: "IN-MP",
    name: "Madhya Pradesh",
    type: "State",
    capital: "Bhopal",
    region: "Central India",
    tagline: "The Heart of Incredible India",
    description: "Geographically centered in the heart of India, Madhya Pradesh is a treasure realm of UNESCO World Heritage temples of Khajuraho, ancient Sanchi Stupa, prehistoric Bhimbetka rock shelters, and dense tiger reserves.",
    languages: ["Hindi", "Malvi", "Nimadi", "Bundeli", "Bagheli", "Gondi"],
    formation: "1 November 1956",
    heroImage: "https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Khajuraho Dance Festival", desc: "Internationally acclaimed week-long classical dance festival held against the illuminated backdrop of Chitragupta and Vishwanatha temples." },
      { name: "Tansen Samaroh (Gwalior)", desc: "Prestigious classical music festival held near the tomb of the legendary maestro Miyan Tansen." },
      { name: "Bhagoria Haat Festival", desc: "Vibrant tribal spring fair of Bhil and Bhilala communities where young men and women choose their life partners." },
      { name: "Lokrang", desc: "Five-day national folk arts festival held on Republic Day in Bhopal." }
    ],
    dance: [
      { name: "Matki Dance", type: "Folk Dance", desc: "Solo and group dance of Malwa performed by women balancing earthen pots on their heads to the beat of Dhol." },
      { name: "Gaur Maria Dance", type: "Tribal Dance", desc: "Bison-horn headdress dance of the Maria tribe mimicking the movements of forest wildlife." },
      { name: "Rai Dance", type: "Folk Dance", desc: "Sensual and celebratory folk dance of the Bundelkhand region accompanied by Bedni dancers." }
    ],
    music: [
      { name: "Gwalior Gharana Classical Heritage", desc: "One of the oldest and most influential Gharanas of Hindustani classical vocal music." },
      { name: "Nirguni Bhajan Tradition", desc: "Mystical devotional songs of Kabir and Singaji sung with Tambura and Kartal." }
    ],
    food: [
      { name: "Indori Poha & Jalebi", type: "Breakfast", desc: "Light steamed flattened rice garnished with crunchy Sev, pomegranate seeds, and Jeeravan spice powder." },
      { name: "Dal Bafla", type: "Main", desc: "Boiled and then baked wheat dough balls dipped in fragrant ghee, served with spicy dal and spicy chutneys." },
      { name: "Bhopali Gosht Korma", type: "Royal Dish", desc: "Nawabi mutton curry slow-cooked with rich spices and yogurt." },
      { name: "Mawa Bati & Bhutte Ka Kees", type: "Snack & Sweet", desc: "Grated fresh corn cooked in milk, and khoya dumplings soaked in rose syrup." }
    ],
    clothing: [
      { name: "Chanderi Silk Saree", desc: "Sheer, featherweight handwoven saree spun from silk and cotton with intricate gold zari work." },
      { name: "Maheshwari Saree", desc: "Reversible border sarees introduced in the 18th century by Queen Ahilyabai Holkar." }
    ],
    crafts: [
      { name: "Gond Tribal Art", desc: "Fanciful dot-and-line folk paintings of trees, animals, and spirits created by the Gond tribe." },
      { name: "Bagh Print", desc: "GI-tagged traditional hand-block printing using geometric floral motifs and natural red/black dyes." },
      { name: "Tikamgarh Bell Metal Craft", desc: "Brass and bell metal statues crafted using lost-wax casting." }
    ],
    heritage: [
      { name: "Khajuraho Group of Monuments", desc: "UNESCO World Heritage Chandela Dynasty temples renowned for exquisite erotic and celestial sandstone carvings." },
      { name: "Great Stupa at Sanchi", desc: "Oldest stone structure in India commissioned by Emperor Ashoka in the 3rd century BCE." },
      { name: "Rock Shelters of Bhimbetka", desc: "UNESCO World Heritage Paleolithic and Mesolithic cave paintings over 30,000 years old." },
      { name: "Gwalior Fort", desc: "Described as 'the pearl amongst fortresses in India' by Mughal Emperor Babur." }
    ],
    famousPlaces: ["Khajuraho", "Sanchi", "Bhimbetka", "Bandhavgarh & Kanha Tiger Reserves", "Ujjain (Mahakaleshwar)", "Orchha", "Gwalior"],
    didYouKnow: [
      "Bhimbetka's rock art spans back over 30,000 years, showing some of the earliest traces of human creative life on the Indian subcontinent.",
      "Madhya Pradesh is known as the 'Tiger State of India', housing the largest wild tiger population in the country."
    ],
    keywords: ["madhya pradesh", "bhopal", "khajuraho", "sanchi", "bhimbetka", "chanderi", "poha", "gwalior", "ujjain", "gond art", "kanha", "bandhavgarh"],
    page: "states/madhya-pradesh.html"
  },

  {
    id: "maharashtra",
    svgId: "IN-MH",
    name: "Maharashtra",
    type: "State",
    capital: "Mumbai",
    region: "West India",
    tagline: "The Gateway of India & Land of Maratha Valour",
    description: "Home to India's financial capital Mumbai, Maharashtra is a powerhouse of Maratha fortitude, Ajanta-Ellora rock-cut cave wonders, the vibrant 10-day Ganesh Utsav, and the thrilling energy of Lavani dance.",
    languages: ["Marathi", "Hindi", "Konkani", "English"],
    formation: "1 May 1960",
    heroImage: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Ganesh Chaturthi (Ganeshotsav)", desc: "10-day grand community festival initiated by Lokmanya Tilak featuring colossal Ganesha idols, Dhol-Tasha pathaks, and immersion processions." },
      { name: "Gudi Padwa", desc: "Marathi New Year marked by raising decorated victory flags (Gudi) outside homes." },
      { name: "Shivaji Jayanti", desc: "Grand state celebration honoring Chhatrapati Shivaji Maharaj with traditional martial arts and processions." },
      { name: "Pala & Pola", desc: "Thanksgiving festival honoring bulls and farm animals with floral decorations." }
    ],
    dance: [
      { name: "Lavani", type: "Folk Dance", desc: "Dynamic dance performed to the rapid beats of the Dholki by women in 9-yard Nauvari sarees, blending rhythm and romance." },
      { name: "Koli Dance", type: "Fisherfolk Dance", desc: "Playful dance of the coastal Koli fishermen portraying the rowing of boats and netting of fish." },
      { name: "Dhangari Gaja", type: "Shepherd Folk Dance", desc: "Vigorous drum dance performed by the Dhangar shepherds of Solapur honoring deity Biruba." }
    ],
    music: [
      { name: "Natya Sangeet & Bhavgeet", desc: "Semi-classical theatrical music and soulful poetic songs from Maharashtra's legendary theatre heritage." },
      { name: "Abhang & Gondhal", desc: "Devotional hymns of Sant Tukaram and Sant Dnyaneshwar sung during pilgrimage to Pandharpur." }
    ],
    food: [
      { name: "Vada Pav & Misal Pav", type: "Street Food", desc: "Mumbai's iconic spiced potato fritter burger and fiery sprouted lentil curry topped with farsan." },
      { name: "Puran Poli", type: "Sweet Flatbread", desc: "Delicate whole wheat bread stuffed with sweetened chana dal, cardamom, and nutmeg." },
      { name: "Pithla Bhakri", type: "Rustic Meal", desc: "Spicy gram flour porridge paired with hot roasted jowar/bajra flatbread and spicy Thecha." },
      { name: "Modak", type: "Prasad Sweet", desc: "Steamed rice flour dumplings (Ukadiche Modak) filled with grated coconut and jaggery." }
    ],
    clothing: [
      { name: "Paithani Saree", desc: "Royal handwoven silk saree from Paithan with rich peacock motifs (Morbagh) and pure gold zari borders." },
      { name: "Nauvari (Kashta) Saree", desc: "Traditional 9-yard drape worn trouser-style by Maharashtrian women, allowing freedom of movement." },
      { name: "Pheta Turban & Kurta", desc: "Crisp saffron or red turban worn with pride during cultural ceremonies." }
    ],
    crafts: [
      { name: "Kolhapuri Chappals", desc: "GI-tagged handcrafted leather footwear made from cured buffalo hide with braided straps." },
      { name: "Warli Tribal Art", desc: "Ancient 2,500-year-old geometric stick-figure paintings using rice paste on mud walls." },
      { name: "Sawantwadi Lacquerware", desc: "Handcrafted wooden fruits, toys, and Ganjifa playing cards." }
    ],
    heritage: [
      { name: "Ajanta & Ellora Caves", desc: "UNESCO World Heritage rock-cut cave monuments; Ellora's Kailasa Temple is the world's largest monolithic rock excavation." },
      { name: "Chhatrapati Shivaji Maharaj Terminus (CSMT)", desc: "UNESCO-inscribed Victorian Gothic architectural marvel in Mumbai." },
      { name: "Chhatrapati Shivaji's Sea & Hill Forts", desc: "Impregnable Maratha forts like Raigad, Sindhudurg, and Shivneri." },
      { name: "Gateway of India", desc: "Monumental arch built in 1924 on the waterfront overlooking Mumbai Harbour." }
    ],
    famousPlaces: ["Mumbai", "Ajanta & Ellora", "Pune", "Mahabaleshwar", "Lonavala", "Shirdi", "Raigad Fort"],
    didYouKnow: [
      "The Kailasa Temple (Cave 16) at Ellora was carved top-down from a single monolithic basalt rock cliff, excavating over 200,000 tons of rock.",
      "Mumbai's Dabbawalas deliver over 200,000 lunchboxes daily with an astonishing Six Sigma accuracy rate."
    ],
    keywords: ["maharashtra", "mumbai", "ganesh chaturthi", "lavani", "vada pav", "paithani", "warli", "ajanta", "ellora", "shivaji", "pune", "puran poli"],
    page: "states/maharashtra.html"
  },

  {
    id: "manipur",
    svgId: "IN-MN",
    name: "Manipur",
    type: "State",
    capital: "Imphal",
    region: "North-East India",
    tagline: "The Jewel of India & Cradle of Modern Polo",
    description: "Nestled amidst lush hills, Manipur is celebrated for the divine grace of Manipuri classical dance, the floating phumdis of Loktak Lake, martial arts Thang-Ta, and Ima Keithel — the world's only all-women run market.",
    languages: ["Meiteilon (Manipuri)", "English", "Hindi", "Tangkhul"],
    formation: "21 January 1972",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Yaoshang", desc: "Five-day spring festival celebrated on Holi combining spiritual Thabal Chongba moonlit dance with sporting events." },
      { name: "Lai Haraoba", desc: "Ancient festival honoring sylvan deities (Umang Lai) depicting the creation of the cosmos through ritual dance." },
      { name: "Sangai Festival", desc: "Grand state cultural festival celebrating Manipur's rich art, handlooms, and endangered brow-antlered deer." },
      { name: "Ningol Chakouba", desc: "Heartwarming festival where married daughters and sisters are invited home for a lavish royal feast." }
    ],
    dance: [
      { name: "Manipuri Raas Leela", type: "Classical Dance", desc: "Lyrical classical dance depicting the divine love of Radha and Krishna, characterized by fluid, wave-like body movements and cylindrical Kumil skirts." },
      { name: "Thang-Ta", type: "Martial Arts Dance", desc: "Ancient armed martial art featuring breathtaking combat with swords (Thang) and spears (Ta)." },
      { name: "Pung Cholom", type: "Drum Dance", desc: "Spectacular acrobatic dance where performers play the clay drum (Pung) while leaping and spinning in air." }
    ],
    music: [
      { name: "Pena Ballads", desc: "Soul-stirring folk music played on the ancient single-stringed Pena instrument made of bamboo and coconut shell." },
      { name: "Nat Sankirtana", desc: "UNESCO-inscribed congregational ritual singing and drumming in Vaishnavite temples." }
    ],
    food: [
      { name: "Kangshoi", type: "Vegetable Stew", desc: "Healthy, oil-free stew of seasonal green vegetables boiled with dried fish and aromatic herbs." },
      { name: "Eromba", type: "Spicy Mash", desc: "Boiled vegetables and potatoes mashed with fermented fish (Ngari) and fiery king chillies." },
      { name: "Singju", type: "Salad", desc: "Piquant raw salad made of shredded cabbage, lotus stems, roasted perilla seeds, and herbs." },
      { name: "Chak-Hao Kheer", type: "Dessert", desc: "Fragrant, royal purple pudding made from Manipur's native GI-tagged black aromatic rice." }
    ],
    clothing: [
      { name: "Innaphi & Phanek", desc: "Delicately handwoven wrap skirt (Phanek) and gossamer shawl (Innaphi) embroidered with floral motifs." },
      { name: "Potloi Costume", desc: "Stiff, drum-shaped cylindrical bridal and Raas Leela costume adorned with mirrors and sequins." }
    ],
    crafts: [
      { name: "Kauna Reed Craft", desc: "Water reed (Kauna) handwoven into modern eco-friendly mats, laundry baskets, bags, and stools." },
      { name: "Longpi Black Pottery", desc: "Unique GI-tagged black stoneware made without a potter's wheel from serpentine rock and weathered clay." },
      { name: "Shaphee Lanphee Embroidery", desc: "Traditional ceremonial fabric embroidered with heavenly totems." }
    ],
    heritage: [
      { name: "Loktak Lake & Keibul Lamjao", desc: "The world's only floating national park, home to the endangered Sangai deer roaming on floating biomass islands (Phumdis)." },
      { name: "Kangla Fort", desc: "Ancient seat of the Meitei kings on the banks of the Imphal River." },
      { name: "Ima Keithel (Mother's Market)", desc: "500-year-old market operated exclusively by over 5,000 women entrepreneurs." }
    ],
    famousPlaces: ["Loktak Lake", "Keibul Lamjao", "Ima Keithel", "Kangla Fort", "Dzukou Valley", "Andro Heritage Village"],
    didYouKnow: [
      "Modern Polo (Sagol Kangjei) originated in Manipur and was later formalized and introduced to the world by British officers in the 19th century.",
      "Keibul Lamjao National Park on Loktak Lake is the only floating national park on Earth."
    ],
    keywords: ["manipur", "imphal", "manipuri dance", "loktak lake", "sangai", "ima keithel", "yaoshang", "thang ta", "pung cholom", "chak hao"],
    page: "states/manipur.html"
  },

  {
    id: "meghalaya",
    svgId: "IN-ML",
    name: "Meghalaya",
    type: "State",
    capital: "Shillong",
    region: "North-East India",
    tagline: "The Abode of Clouds & Living Root Bridges",
    description: "Meghalaya is a mystical cloud-kissed land of dramatic limestone gorges, living root bridges engineered by Khasi tribes, the cleanest village in Asia (Mawlynnong), and the rainiest places on Earth (Mawsynram and Cherrapunji).",
    languages: ["Khasi", "Garo", "Pnar (Jaintia)", "English", "Hindi"],
    formation: "21 January 1972",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Nongkrem Dance Festival", desc: "Five-day harvest thanksgiving festival celebrated by the Khasi people at Smit to thank Goddess Ka Blei Synshar for prosperity." },
      { name: "Wangala Festival (100 Drums)", desc: "Post-harvest festival of the Garo tribe where 100 drummers beat traditional nagara drums in synchronized rhythm." },
      { name: "Shad Suk Mynsiem", desc: "The 'Dance of the Joyful Heart', a spring celebration of rebirth and fertility." },
      { name: "Shillong Cherry Blossom Festival", desc: "Spectacular autumn festival celebrating blooming pink Himalayan cherry blossoms with music." }
    ],
    dance: [
      { name: "Shad Suk Mynsiem", type: "Khasi Folk Dance", desc: "Maidens dance in small rhythmic steps while men circle around them holding horse-hair whisks." },
      { name: "Wangala Dance", type: "Garo Harvest Dance", desc: "Energetic line dance mimicking animal movements to the beat of long wooden drums." },
      { name: "Laho Dance", type: "Jaintia Folk Dance", desc: "Pleasant dance where young men and women link arms and perform rhythmic steps without musical instruments." }
    ],
    music: [
      { name: "Rock & Indie Music Hub", desc: "Shillong is widely hailed as the 'Rock Capital of India' with vibrant choral and guitar culture." },
      { name: "Traditional Khasi Duitara", desc: "Two-stringed wooden plucked lute creating soulful hill acoustic melodies." }
    ],
    food: [
      { name: "Jadoh", type: "Rice Dish", desc: "Aromatic red hill rice cooked with meat, bay leaves, ginger, and wild herbs." },
      { name: "Dohkhlieh", type: "Pork Salad", desc: "Traditional boiled pork salad tossed with onions, green chillies, and ginger." },
      { name: "Tungrymbai", type: "Fermented Delicacy", desc: "Fermented soybean paste cooked with black sesame seeds, pork chunks, and local spices." },
      { name: "Pukhlein", type: "Sweet Snack", desc: "Crispy fried sweet snack made of jaggery and rice flour." }
    ],
    clothing: [
      { name: "Jainsem & Dhara", desc: "Elegant silk dresses pinned over shoulders, worn by Khasi women." },
      { name: "Dakmanda", desc: "Handwoven wrap skirt worn by Garo women, embellished with floral borders and beads." }
    ],
    crafts: [
      { name: "Living Root Bridges", desc: "Bio-engineering marvels grown by training aerial roots of Ficus elastica trees across raging jungle streams." },
      { name: "Cane & Bamboo Baskets (Khoh)", desc: "Conical carrying baskets tightly handwoven for traversing steep mountain paths." },
      { name: "Eri Eco-Silk Weaving", desc: "Thermal organic peace silk woven into soft shawls in Ri-Bhoi district." }
    ],
    heritage: [
      { name: "Double Decker Living Root Bridge (Nongriat)", desc: "Centuries-old two-tiered natural botanical root bridge spanning over the Umshiang river." },
      { name: "Nohkalikai Falls", desc: "India's tallest plunge waterfall (340 meters) tumbling dramatically into an emerald pool." },
      { name: "Mawsmai & Krem Liat Prah Caves", desc: "Vast limestone cave networks featuring stalactites and the longest natural caves in South Asia." }
    ],
    famousPlaces: ["Shillong", "Cherrapunji (Sohra)", "Mawsynram", "Dawki (Umngot River)", "Mawlynnong", "Living Root Bridges"],
    didYouKnow: [
      "Meghalaya's indigenous Khasi and Garo communities follow a matrilineal system, where lineage and inheritance pass from mother to youngest daughter.",
      "The crystal-clear waters of the Umngot River in Dawki are so transparent that boats appear to float in mid-air."
    ],
    keywords: ["meghalaya", "shillong", "living root bridges", "cherrapunji", "mawsynram", "wangala", "dawki", "jadoh", "nongkrem", "khasi", "garo"],
    page: "states/meghalaya.html"
  },

  {
    id: "mizoram",
    svgId: "IN-MZ",
    name: "Mizoram",
    type: "State",
    capital: "Aizawl",
    region: "North-East India",
    tagline: "The Land of the Rolling Hills & Bamboo Harmony",
    description: "Perched atop lush misty ridges, Mizoram is an oasis of tranquil pine forests, close-knit egalitarian communities, vibrant handwoven Puan textiles, and the breathtaking syncopation of the Cheraw bamboo dance.",
    languages: ["Mizo", "English", "Hindi"],
    formation: "20 February 1987",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Chapchar Kut", desc: "The grandest agricultural spring festival marking the completion of jhum clearing with singing, feasts, and Cheraw dances." },
      { name: "Mim Kut & Pawl Kut", desc: "Autumn and winter harvest festivals celebrating the year's harvest and honoring departed ancestors." },
      { name: "Thalfavang Kut", desc: "Celebrated to mark the completion of weeding of farming fields, showcasing rich Mizo culture." }
    ],
    dance: [
      { name: "Cheraw (Bamboo Dance)", type: "Folk Dance", desc: "World-famous dance where dancers step rhythmically between pairs of horizontal bamboo staves tapped together in intricate patterns." },
      { name: "Khuallam", type: "Guest Dance", desc: "Dance of the guests performed by men wearing traditional Puandum shawls." },
      { name: "Chheihlam", type: "Joyous Community Dance", desc: "Impromptu energetic dance performed over the beat of a drum accompanied by humorous poetry." }
    ],
    music: [
      { name: "Choral Church Music", desc: "Mizoram is renowned for four-part choir harmonies echoing across mist-draped hill churches." },
      { name: "Mizo Folk Instruments", desc: "Bamboo flutes, Khuang drums, and horn trumpets used during traditional Kut festivities." }
    ],
    food: [
      { name: "Bai", type: "Healthy Stew", desc: "Wholesome stew of boiled vegetables, pork, bamboo shoots, and mustard leaves seasoned with fermented pork fat (Sa-um)." },
      { name: "Vawksa Rep Chhum", type: "Smoked Meat", desc: "Smoked pork boiled with mustard leaves and fiery bird's eye chillies." },
      { name: "Sawhchiar", type: "Porridge", desc: "Traditional rice and meat porridge cooked together to a comforting consistency." },
      { name: "Koat Pitha", type: "Sweet Fritter", desc: "Deep-fried fritters prepared from ripe bananas, rice flour, and jaggery." }
    ],
    clothing: [
      { name: "Puan Fabric", desc: "Intricately handwoven wrap skirts featuring distinct geometric patterns like Puanchei, Ngotekherh, and Puandum." },
      { name: "Vakiria Headdress", desc: "Traditional crown decorated with beetle wings, red feathers, and brass tubes." }
    ],
    crafts: [
      { name: "Mizo Bamboo Basketry", desc: "Finely woven storage baskets (Thul) with conical lids engineered to be waterproof." },
      { name: "Handloom Weaving", desc: "Loin loom weaving creating vibrant multi-hued cotton and silk Puan textiles." },
      { name: "Bamboo Furniture & Pipes", desc: "Artisanal chairs, tables, and smoking pipes crafted from wild forest bamboo." }
    ],
    heritage: [
      { name: "Reiek Tlang & Heritage Village", desc: "Scenic mountain peak offering a recreated traditional Mizo chieftain village." },
      { name: "Vantawng Falls", desc: "Mizoram's highest waterfall plummeting 229 meters amidst dense tropical rainforest." },
      { name: "Phawngpui (Blue Mountain)", desc: "Highest mountain peak in Mizoram (2,157 m) revered as the abode of benign mountain spirits." }
    ],
    famousPlaces: ["Aizawl", "Reiek", "Phawngpui (Blue Mountain)", "Vantawng Falls", "Champhai", "Tam Dil Lake"],
    didYouKnow: [
      "Mizoram has an astonishing literacy rate of over 91%, making it one of the most literate states in India.",
      "The Cheraw dance requires exceptional agility; dancers must step in and out of clapping bamboo staves without missing a single beat."
    ],
    keywords: ["mizoram", "aizawl", "cheraw", "bamboo dance", "chapchar kut", "puan", "bai", "phawngpui", "reiek", "mizo"],
    page: "states/mizoram.html"
  },

  {
    id: "nagaland",
    svgId: "IN-NL",
    name: "Nagaland",
    type: "State",
    capital: "Kohima",
    region: "North-East India",
    tagline: "The Land of Festivals & Warrior Pride",
    description: "Home to 16 distinct indigenous Naga tribes, Nagaland is a land of proud warrior traditions, world-renowned Hornbill Festival, intricate tribal shawls, and misty valleys like Dzukou.",
    languages: ["Nagamese", "English", "Ao", "Angami", "Sema", "Lotha"],
    formation: "1 December 1963",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Hornbill Festival", desc: "The 'Festival of Festivals' held annually in December at Kisama Heritage Village, uniting all 16 Naga tribes in a vibrant display of dances, crafts, and food." },
      { name: "Moatsu Mong", desc: "Post-sowing festival of the Ao tribe celebrated with community singing, tug-of-war, and fire-making rituals." },
      { name: "Sekrenyi", desc: "Purification and sanctification festival of the Angami tribe celebrated in February." },
      { name: "Aoleng", desc: "Spring festival of the Konyak tribe welcoming the new year with gun salutes and traditional feasts." }
    ],
    dance: [
      { name: "Naga Warrior Dances", type: "Martial Dance", desc: "Thrilling war dances performed with spears, shields, and powerful vocal war cries in rhythmic synchrony." },
      { name: "Monyu Dance", type: "Phom Tribe Dance", desc: "Lively spring festival dance welcoming the arrival of monsoon." },
      { name: "Butterfly Dance", type: "Folk Dance", desc: "Graceful movements imitating the fluttering of butterflies in lush mountain valleys." }
    ],
    music: [
      { name: "Naga Folk Chants & Choirs", desc: "World-class polyphonic choral harmonies and acoustic tribal chants." },
      { name: "Bamboo Flutes & Log Drums", desc: "Massive village log drums (Kham) carved from whole tree trunks beaten rhythmically to signal events." }
    ],
    food: [
      { name: "Smoked Pork with Axone", type: "Iconic Delicacy", desc: "Smoked pork curry cooked with fermented soybean cake (Axone) and fiery Naga King Chilli (Bhut Jolokia)." },
      { name: "Bamboo Shoot Pork Curry", type: "Main", desc: "Tender pork cooked with sour fermented bamboo shoot shreds and wild mountain herbs." },
      { name: "Galho", type: "Rice Dish", desc: "Hearty Naga rice and vegetable porridge flavored with smoked meat and ginger." },
      { name: "Zutho", type: "Rice Brew", desc: "Traditional cloudy rice beer fermented with indigenous yeast cultures." }
    ],
    clothing: [
      { name: "Naga Tribal Shawls", desc: "Prestigious handwoven shawls (e.g., Angami Loramhoushu, Ao Tsungkotepsu) with unique motifs designating tribal status and deeds of valor." },
      { name: "Feathered Headgear & Hornbill Feathers", desc: "Ceremonial crowns made of bear fur, wild boar tusks, and prized black-and-white hornbill feathers." }
    ],
    crafts: [
      { name: "Wood Carving & Village Gates", desc: "Monumental village gates, morungs (youth dormitories), and drinking mugs carved with hornbill and human head motifs." },
      { name: "Naga Beaded Jewelry", desc: "Chunky multi-strand carnelian, glass bead, and conch shell necklaces." },
      { name: "Black Metal Smithy & Basketry", desc: "Traditional Dao machetes, spears, and rainproof cane shields." }
    ],
    heritage: [
      { name: "Kisama Heritage Village", desc: "Architectural cultural village showcasing authentic morungs and huts of all 16 Naga tribes." },
      { name: "Kohima War Cemetery", desc: "World War II memorial honoring Commonwealth and Indian soldiers with the famous Kohima Epitaph." },
      { name: "Dzukou Valley", desc: "Pristine emerald rolling valley straddling Nagaland and Manipur, famous for the endemic Dzukou Lily." }
    ],
    famousPlaces: ["Kohima", "Kisama", "Dzukou Valley", "Mokokchung", "Mon (Land of Konyaks)", "Khonoma Green Village"],
    didYouKnow: [
      "Khonoma in Nagaland is celebrated as India's first official Green Village, recognized globally for wildlife conservation and community forest management.",
      "The famous Kohima Epitaph reads: 'When you go home, tell them of us and say, for your tomorrow, we gave our today.'"
    ],
    keywords: ["nagaland", "kohima", "hornbill festival", "naga shawls", "dzukou valley", "axone", "khonoma", "bhut jolokia", "konyak", "kisama"],
    page: "states/nagaland.html"
  },

  {
    id: "odisha",
    svgId: "IN-OR",
    name: "Odisha",
    type: "State",
    capital: "Bhubaneswar",
    region: "East India",
    tagline: "India's Best Kept Secret & Land of Jagannath",
    description: "Overlooking the Bay of Bengal, Odisha is an ancient realm of architectural brilliance seen in the Konark Sun Temple, the sacred Jagannath Puri Ratha Yatra, the classical grace of Odissi dance, and Pattachitra paintings.",
    languages: ["Odia", "Hindi", "Santali", "English"],
    formation: "1 April 1936",
    heroImage: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Ratha Yatra (Puri)", desc: "World-renowned chariot festival where Lord Jagannath, Balabhadra, and Subhadra are pulled in mammoth decorated chariots by millions of devotees." },
      { name: "Konark Dance Festival", desc: "Grand open-air classical dance festival held with the magnificent Sun Temple as a backdrop." },
      { name: "Raja Parba", desc: "Three-day festival celebrating womanhood and the fertility of Mother Earth with decorated swings (Doli) and sweet Pitha." },
      { name: "Bali Yatra", desc: "Historic maritime festival on the Mahanadi river in Cuttack commemorating ancient voyages to Bali, Java, and Sumatra." }
    ],
    dance: [
      { name: "Odissi", type: "Classical Dance", desc: "One of the oldest surviving classical dance forms, celebrated for its sculptural Tribhangi posture, torso movements, and expressive Abhinaya." },
      { name: "Gotipua", type: "Traditional Dance", desc: "Acrobatic dance performed by young boys dressed as women, the historical precursor to modern Odissi." },
      { name: "Chhau Dance (Mayurbhanj)", type: "Martial Dance", desc: "Fierce martial art dance performed without masks, showcasing athletic leaps and swordplay." }
    ],
    music: [
      { name: "Odissi Classical Music", desc: "Distinct classical music tradition dating back over 2,000 years with ragas like Kalyana and Panchama." },
      { name: "Daskathia & Pala", desc: "Traditional musical storytelling performed by ballad duos with castanets (Kathi)." }
    ],
    food: [
      { name: "Pakhala Bhata", type: "Summer Staple", desc: "Fermented cooked rice in water tempered with curd, mustard seeds, and curry leaves, served with fried fish or Badi Chura." },
      { name: "Chhena Poda", type: "Iconic Sweet", desc: "The 'Cheesecake of Odisha', made by caramelizing fresh cottage cheese and sugar in sal leaf wraps for hours." },
      { name: "Dalma", type: "Comfort Food", desc: "Nutritious lentil stew cooked with raw papaya, pumpkin, brinjal, and tempered with roasted cumin-chilli powder." },
      { name: "Puri Khaja & Rasagola", type: "Prasad Sweet", desc: "Crispy multi-layered fried pastry dipped in sugar syrup, and GI-tagged soft brown Odia Rasagola." }
    ],
    clothing: [
      { name: "Sambalpuri & Bomkai Sarees", desc: "World-famous handwoven Ikat silk and cotton sarees with geometric bandha motifs." },
      { name: "Kotpad Handloom", desc: "Organic tribal cotton dyed using natural roots of the Aal tree by the Mirgan community." }
    ],
    crafts: [
      { name: "Pattachitra Scroll Painting", desc: "Intricate traditional cloth scroll and palm leaf engravings depicting Krishna Leela in Raghurajpur heritage village." },
      { name: "Tarakasi (Silver Filigree)", desc: "Exquisite centuries-old silver filigree craft creating delicate jewelry and decorative art in Cuttack." },
      { name: "Pipili Applique Work", desc: "Vibrant colored cloth patches stitched onto umbrellas, wall hangings, and temple canopies." }
    ],
    heritage: [
      { name: "Sun Temple, Konark", desc: "13th-century UNESCO World Heritage monumental chariot temple carved with 24 colossal stone wheels." },
      { name: "Jagannath Temple (Puri)", desc: "One of the sacred Char Dham pilgrimage sites, famous for its world-record kitchen (Mahaprasad)." },
      { name: "Udayagiri & Khandagiri Caves", desc: "Ancient 2nd-century BCE rock-cut Jain cave complexes commissioned by King Kharavela." }
    ],
    famousPlaces: ["Puri", "Bhubaneswar (Temple City)", "Konark", "Chilika Lake (Asia's largest brackish lagoon)", "Raghurajpur", "Similipal National Park"],
    didYouKnow: [
      "The wheels of Konark Sun Temple are actually sundials that can calculate time precisely down to the minute based on the shadow of the spoke.",
      "Chilika Lake is the largest wintering ground for migratory birds on the Indian subcontinent and home to endangered Irrawaddy dolphins."
    ],
    keywords: ["odisha", "bhubaneswar", "puri", "ratha yatra", "odissi", "konark", "chhena poda", "sambalpuri", "pattachitra", "chilika"],
    page: "states/odisha.html"
  },

  {
    id: "punjab",
    svgId: "IN-PB",
    name: "Punjab",
    type: "State",
    capital: "Chandigarh",
    region: "North India",
    tagline: "The Land of Five Rivers & Golden Warmth",
    description: "The fertile breadbasket of India, Punjab is world-renowned for the spiritual serenity of the Golden Temple, high-energy Bhangra and Giddha dances, rich buttery cuisine, and colorful Phulkari embroidery.",
    languages: ["Punjabi", "Hindi", "English"],
    formation: "1 November 1966",
    heroImage: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Baisakhi", desc: "Harvest festival marking the ripening of the Rabi crop and the historic foundation of the Khalsa Panth by Guru Gobind Singh in 1699." },
      { name: "Lohri", desc: "Winter solstice festival celebrated with community bonfires, folk songs, rewri, gajak, and popcorn." },
      { name: "Hola Mohalla", desc: "Vibrant three-day Sikh martial arts festival in Anandpur Sahib featuring horse riding, sword fighting (Gatka), and poetry." },
      { name: "Gurpurab", desc: "Pious anniversaries of Sikh Gurus celebrated with Nagar Kirtan processions, hymns, and 24/7 community Langar." }
    ],
    dance: [
      { name: "Bhangra", type: "High-Energy Folk Dance", desc: "World-famous agricultural dance performed by men to the thunderous beat of the Dhol, featuring energetic leaps and shoulder twirls." },
      { name: "Giddha", type: "Women's Folk Dance", desc: "Lively, expressive clapping dance accompanied by traditional Boliyan rhyming couplets." },
      { name: "Sammi & Jhumar", type: "Folk Dance", desc: "Graceful circle dances representing the joyful rhythm of rural Punjabi life." }
    ],
    music: [
      { name: "Punjabi Folk & Dhol Beats", desc: "Rhythmic beats driven by the Dhol, Tumbi, Algoza (twin flutes), and Chimta." },
      { name: "Sufi & Qawwali Heritage", desc: "Soul-stirring poetry of Baba Bulleh Shah and Waris Shah's epic 'Heer Ranjha'." }
    ],
    food: [
      { name: "Sarson Ka Saag & Makki Di Roti", type: "Winter Feast", desc: "Slow-cooked mustard greens topped with white butter, served with cornmeal flatbreads and jaggery." },
      { name: "Butter Chicken & Amritsari Kulcha", type: "Iconic Dishes", desc: "Tandoori chicken in velvety tomato-butter gravy and crispy tandoori stuffed bread served with Chole." },
      { name: "Lassi", type: "Beverage", desc: "Thick, creamy churned sweet yogurt drink served in large brass tumblers topped with Malai." },
      { name: "Dal Makhani", type: "Main", desc: "Black lentils slow-simmered overnight with butter, cream, and aromatic spices." }
    ],
    clothing: [
      { name: "Phulkari Dupatta & Patiala Salwar", desc: "Vibrant silk floss embroidery in geometric flower patterns worn with flared pleated trousers." },
      { name: "Kurta-Pajama with Pagri (Turban)", desc: "Dignified traditional attire of Punjabi men symbolizing honor and self-respect." }
    ],
    crafts: [
      { name: "Phulkari Embroidery", desc: "GI-tagged geometric needlework done on coarse cotton (Khaddar) from the reverse side using silk yarn." },
      { name: "Jutti Craft", desc: "Handcrafted leather slip-on shoes adorned with golden zari thread, beads, and silk tassels in Muktsar." },
      { name: "Brass & Copper Utensils (Thatheras of Jandiala Guru)", desc: "UNESCO-inscribed traditional technique of manufacturing brass and copper kitchenware." }
    ],
    heritage: [
      { name: "Sri Harmandir Sahib (Golden Temple)", desc: "The holiest Gurdwara in Sikhism located in Amritsar, coated in pure gold leaf and surrounded by the sacred Amrit Sarovar." },
      { name: "Jallianwala Bagh", desc: "Historic public garden and memorial marking the 1919 massacre, preserving bullet marks and martyr's well." },
      { name: "Wagah Border", desc: "Grand international border ceremony showcasing military precision and patriotic fervor daily." }
    ],
    famousPlaces: ["Amritsar (Golden Temple)", "Anandpur Sahib", "Patiala (Qila Mubarak)", "Wagah Border", "Chandigarh", "Kapurthala"],
    didYouKnow: [
      "The Golden Temple's community kitchen (Langar) is the largest free kitchen in the world, serving over 100,000 hot meals daily to everyone regardless of religion or caste.",
      "The traditional brass and copper craft of the Thatheras of Jandiala Guru in Punjab is India's only craft inscribed on UNESCO's Intangible Cultural Heritage list."
    ],
    keywords: ["punjab", "amritsar", "golden temple", "bhangra", "giddha", "baisakhi", "makki di roti", "sarson ka saag", "phulkari", "lassi", "wagah border"],
    page: "states/punjab.html"
  },

  {
    id: "rajasthan",
    svgId: "IN-RJ",
    name: "Rajasthan",
    type: "State",
    capital: "Jaipur",
    region: "North-West India",
    tagline: "The Land of Kings, Forts & Desert Legends",
    description: "A breathtaking desert realm of majestic sandstone forts, fairytale palaces, royal Rajput valor, camel caravans across the Thar Desert, the swirling rhythm of Ghoomar, and block-printed textiles.",
    languages: ["Hindi", "Rajasthani", "Marwari", "Mewari", "Dhundhari", "English"],
    formation: "30 March 1949",
    heroImage: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Pushkar Camel Fair", desc: "World-famous carnival of 50,000 decorated camels, horses, desert races, and sacred dips in Pushkar Lake." },
      { name: "Gangaur Festival", desc: "Splendid 18-day celebration honoring Goddess Gauri with royal processions of decorated clay idols in Jaipur and Udaipur." },
      { name: "Teej Festival", desc: "Monsoon festival celebrating the union of Shiva and Parvati with swings, traditional Ghevar sweets, and green sarees." },
      { name: "Desert Festival (Jaisalmer)", desc: "Three-day extravaganza of turban-tying competitions, camel polo, and folk music amidst the Sam Sand Dunes." }
    ],
    dance: [
      { name: "Ghoomar", type: "Royal Folk Dance", desc: "Graceful circular dance performed by women in flowing pleated Ghagras with veiled faces, twirling in sync." },
      { name: "Kalbelia", type: "UNESCO Intangible Heritage", desc: "Sensuous, high-tempo serpent dance performed by women of the nomadic snake-charmer community in black flowing dresses." },
      { name: "Chari Dance & Bhavai", type: "Acrobatic Folk Dance", desc: "Thrilling dances where performers balance lit brass pots or 7-9 earthen pots on their heads while dancing on swords or glass." }
    ],
    music: [
      { name: "Manganiyar & Langa Musical Traditions", desc: "Soul-stirring desert melodies played on the Kamaicha, Sarangi, Khartal, and Morchang." },
      { name: "Mand & Maand Folk Ballads", desc: "Legendary royal welcoming songs like 'Padharo Mhare Des'." }
    ],
    food: [
      { name: "Dal Baati Churma", type: "Iconic Royal Meal", desc: "Baked wheat dough balls crushed in pure ghee, served with spicy five-lentil curry and sweet crushed wheat dessert." },
      { name: "Laal Maas", type: "Royal Meat Curry", desc: "Fiery Rajput mutton curry slow-cooked with smoky Mathania red chillies and garlic." },
      { name: "Gatte Ki Sabzi & Ker Sangri", type: "Desert Delicacies", desc: "Gram flour dumplings in yogurt gravy, and wild desert bean and berry stir-fry." },
      { name: "Ghevar & Mawa Kachori", type: "Sweets", desc: "Honeycomb disc-shaped sweet drenched in saffron syrup, and sweet stuffed pastry." }
    ],
    clothing: [
      { name: "Bandhej & Leheriya Ghagra Choli", desc: "Brilliant tie-and-dye and wave-patterned silk/cotton skirts with mirror-work Odhnis." },
      { name: "Pagri / Safa (Rajasthani Turban)", desc: "Vibrant multi-colored headwear tied in over a thousand traditional styles designating region and caste." },
      { name: "Angrakha & Dhoti", desc: "Traditional royal overlap coat tied with inner strings, paired with pleated dhotis." }
    ],
    crafts: [
      { name: "Sanganeri & Bagru Block Printing", desc: "Centuries-old wooden block printing using natural vegetable dyes on fine cotton." },
      { name: "Blue Pottery (Jaipur)", desc: "Distinctive Egyptian paste pottery glazed in turquoise blue and floral Persian motifs without using clay." },
      { name: "Kundan & Meenakari Jewelry", desc: "Opulent gold jewelry embedded with uncut diamonds and enameled with vibrant glass colors." },
      { name: "Kathputli (Puppetry)", desc: "Traditional wooden string marionettes telling historic folktales." }
    ],
    heritage: [
      { name: "Hill Forts of Rajasthan", desc: "UNESCO World Heritage serial site including Amer Fort, Chittorgarh, Kumbhalgarh, Jaisalmer, Ranthambore, and Gagron." },
      { name: "City Palace & Hawa Mahal (Jaipur)", desc: "The 'Palace of Winds' featuring 953 intricately carved jharokhas (windows) for royal women." },
      { name: "Jantar Mantar (Jaipur)", desc: "UNESCO-listed 18th-century stone astronomical observatory featuring the world's largest stone sundial." },
      { name: "Lake Palace (Udaipur)", desc: "Pristine white marble palace floating majestically in the middle of Lake Pichola." }
    ],
    famousPlaces: ["Jaipur (Pink City)", "Udaipur (City of Lakes)", "Jaisalmer (Golden City)", "Jodhpur (Blue City)", "Pushkar", "Ranthambore Tiger Reserve"],
    didYouKnow: [
      "Kumbhalgarh Fort in Rajasthan has the second-longest continuous wall in the world (36 km), second only to the Great Wall of China.",
      "The Sam Sand Dunes in Jaisalmer shift continuously with desert winds, creating mesmerizing ripple patterns."
    ],
    keywords: ["rajasthan", "jaipur", "ghoomar", "dal baati churma", "jaisalmer", "udaipur", "jodhpur", "kalbelia", "hawa mahal", "pushkar", "laal maas", "blue pottery", "bandhani"],
    page: "states/rajasthan.html"
  },

  {
    id: "sikkim",
    svgId: "IN-SK",
    name: "Sikkim",
    type: "State",
    capital: "Gangtok",
    region: "North-East India",
    tagline: "The Valley of Peace & Land of Kanchenjunga",
    description: "Guarded by Mount Kanchenjunga (the world's third highest peak), Sikkim is India's first 100% organic state — an alpine wonderland of sacred high-altitude lakes, red pandas, rhododendron valleys, and serene Buddhist monasteries.",
    languages: ["Nepali", "Sikkimese (Bhutia)", "Lepcha", "Limboo", "English", "Hindi"],
    formation: "16 May 1975",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Losoong (Namsoong)", desc: "Sikkimese New Year celebrated by Bhutia and Lepcha tribes with Chaam mask dances, archery contests, and feastings." },
      { name: "Pang Lhabsol", desc: "Unique festival honoring Mount Kanchenjunga as the guardian deity of Sikkim with warrior dances." },
      { name: "Saga Dawa", desc: "Sacred Tibetan Buddhist festival commemorating the birth, enlightenment, and parinirvana of Gautama Buddha." },
      { name: "International Flower Festival", desc: "Spectacular springtime exhibition in Gangtok showcasing hundreds of rare orchids and rhododendrons." }
    ],
    dance: [
      { name: "Chaam (Lama Mask Dance)", type: "Spiritual Dance", desc: "Mystical monastic dances performed by lamas in Rumtek and Enchey monasteries depicting the destruction of evil spirits." },
      { name: "Singhi Chaam (Snow Lion Dance)", type: "Folk Dance", desc: "Vibrant dance portraying the mythical Snow Lion, the sacred protector of Sikkim." },
      { name: "Maruni Dance", type: "Nepali Folk Dance", desc: "Joyous celebratory dance performed with brass plates during Tihar festival." }
    ],
    music: [
      { name: "Monastery Horns (Gyaling & Dungchen)", desc: "Deep booming long bronze horns echoing through Himalayan monastic courtyards." },
      { name: "Lepcha Folk Songs", desc: "Acoustic ballads praising nature, rivers, and mountain spirits." }
    ],
    food: [
      { name: "Momos & Thukpa", type: "Comfort Food", desc: "Steamed meat/vegetable dumplings served with spicy tomato-sesame relish, and steaming Tibetan noodle soup." },
      { name: "Gundruk & Sinki", type: "Fermented Greens", desc: "Sun-dried fermented leafy greens and radish taproots cooked in comforting soups." },
      { name: "Phagshapa", type: "Pork Stew", desc: "Tender pork strips stewed with radishes, dried chillies, and mountain herbs without oil." },
      { name: "Chhurpi Soup & Tongba", type: "Traditional Delicacies", desc: "Hardened yak cheese soup, and warm fermented millet beer sipped through a bamboo straw." }
    ],
    clothing: [
      { name: "Bakhu / Kho", desc: "Traditional loose cloak-like robe tied at the waist with a silk sash, worn by Bhutia men and women." },
      { name: "Honju & Pangden", desc: "Silk long-sleeved blouse and striped apron worn by married women." }
    ],
    crafts: [
      { name: "Thangka Painting", desc: "Sacred Tibetan Buddhist scroll paintings rendered on silk canvas using mineral pigments and gold dust." },
      { name: "Choktse Wood Carving", desc: "Foldable wooden Tibetan tables elaborately hand-carved with dragons and Buddhist lucky symbols." },
      { name: "Handmade Lepcha Weaving & Carpets", desc: "Pure wool dragon-design carpets woven by hand on traditional vertical looms." }
    ],
    heritage: [
      { name: "Khangchendzonga National Park", desc: "India's first Mixed UNESCO World Heritage Site, combining natural biodiversity with sacred cultural heritage." },
      { name: "Rumtek Monastery", desc: "Magnificent 16th-century Tibetan monastery and seat of the Karma Kagyu lineage." },
      { name: "Gurudongmar & Tsomgo Lakes", desc: "Sacred high-altitude crystal-clear glacial lakes perched above 12,000 feet." }
    ],
    famousPlaces: ["Gangtok", "Tsomgo Lake", "Nathula Pass", "Rumtek Monastery", "Pelling", "Yumthang Valley of Flowers", "Gurudongmar Lake"],
    didYouKnow: [
      "In 2016, Sikkim became the world's first 100% certified organic state, winning the UN Future Policy Gold Award.",
      "Khangchendzonga National Park contains Mount Kanchenjunga (8,586 m), the third-highest mountain peak on Earth."
    ],
    keywords: ["sikkim", "gangtok", "kanchenjunga", "momos", "thukpa", "losoong", "rumtek", "tsomgo lake", "nathula", "organic state", "thangka"],
    page: "states/sikkim.html"
  },

  {
    id: "tamil-nadu",
    svgId: "IN-TN",
    name: "Tamil Nadu",
    type: "State",
    capital: "Chennai",
    region: "South India",
    tagline: "The Land of Temples & Classical Tamil Heritage",
    description: "Boasting one of the world's oldest surviving classical languages, Tamil Nadu is the cradle of Bharatanatyam, colossal Dravidian stone temples with towering Gopurams, Carnatic classical music, and rich Kanjeevaram silks.",
    languages: ["Tamil", "English", "Telugu", "Malayalam", "Kannada"],
    formation: "26 January 1950",
    heroImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Pongal", desc: "Four-day harvest thanksgiving festival celebrated by boiling fresh milk and jaggery rice in clay pots until it spills over, shouting 'Pongalo Pongal!'." },
      { name: "Margazhi Music Festival", desc: "World's largest classical music festival held across Chennai's Sabhas throughout December and January." },
      { name: "Chithirai Festival (Madurai)", desc: "Grand re-enactment of the celestial wedding of Goddess Meenakshi and Lord Sundareswarar." },
      { name: "Jallikattu", desc: "Ancient bull-embracing sport celebrated during Mattu Pongal in Alanganallur dating back to the Sangam era." }
    ],
    dance: [
      { name: "Bharatanatyam", type: "Classical Dance", desc: "India's premier classical dance form originating in ancient temples, renowned for geometric postures (Aramandi), rhythmic footwork, and expressive eyes." },
      { name: "Karagattam", type: "Folk Dance", desc: "Graceful balancing dance performed with decorated brass pots on heads in praise of rain goddess Mariamman." },
      { name: "Kavadi Aattam", type: "Devotional Dance", desc: "Ecstatic pilgrimage dance performed by devotees carrying decorated wooden arch structures (Kavadi) for Lord Murugan." }
    ],
    music: [
      { name: "Carnatic Classical Music", desc: "Centuries-old musical tradition characterized by Ragas, Talas, and compositions of the Trinity (Tyagaraja, Muthuswami Dikshitar, Syama Sastri)." },
      { name: "Nadaswaram & Thavil", desc: "Auspicious wind and drum instruments played during temple ceremonies and weddings." }
    ],
    food: [
      { name: "Idli, Dosa & Sambar", type: "Staple Breakfast", desc: "Steamed fermented rice cakes and crispy crepes served with fragrant lentil-vegetable stew and coconut chutneys." },
      { name: "Chettinad Chicken & Biryani", type: "Regional Feast", desc: "Fiery, aromatic cuisine flavored with star anise, stone flower (Kalpasi), and freshly ground spices." },
      { name: "Filter Coffee", type: "Iconic Beverage", desc: "Strong chicory-blended decoction frothed with boiling hot milk and served in a traditional brass Dabarah and Tumbler." },
      { name: "Madurai Jigarthanda", type: "Dessert Drink", desc: "Cooling beverage made with almond gum (Badam Pisin), nannari syrup, milk, and ice cream." }
    ],
    clothing: [
      { name: "Kanchipuram (Kanjeevaram) Silk Saree", desc: "Queen of silks handwoven with heavy mulberry silk and pure gold zari threads in contrasting border designs." },
      { name: "Veshti (Dhoti) & Angavastram", desc: "Crisp white cotton or silk wrap attire worn with an upper shawl by Tamil men." }
    ],
    crafts: [
      { name: "Tanjore Painting", desc: "GI-tagged sacred gold-leaf paintings embellished with precious stones and glass beads depicting deities." },
      { name: "Swamimalai Bronze Statues", desc: "Chola-tradition lost-wax bronze casting producing world-famous Nataraja sculptures." },
      { name: "Chettinad Athangudi Tiles", desc: "Handmade patterned cement tiles crafted using local sand and vibrant pigments." }
    ],
    heritage: [
      { name: "Great Living Chola Temples", desc: "UNESCO World Heritage sites including Brihadisvara Temple at Thanjavur, Gangaikonda Cholapuram, and Airavatesvara Temple." },
      { name: "Group of Monuments at Mahabalipuram", desc: "7th-century Pallava rock-cut sanctuaries, Shore Temple, and the colossal bas-relief 'Descent of the Ganges'." },
      { name: "Meenakshi Amman Temple (Madurai)", desc: "Monumental Dravidian temple complex featuring 14 soaring Gopurams adorned with thousands of colorful mythological statues." }
    ],
    famousPlaces: ["Chennai", "Madurai", "Thanjavur", "Mahabalipuram (Mamallapuram)", "Kanyakumari", "Ooty (Nilgiris)", "Rameswaram"],
    didYouKnow: [
      "Thanjavur's Brihadisvara Temple, built by Raja Raja Chola I in 1010 CE, is crowned with an 80-ton single granite block (Kumbam) placed atop a 66-meter Vimana.",
      "Tamil is recognized as one of the oldest living classical languages in the world, with documented literature dating back over 2,500 years."
    ],
    keywords: ["tamil nadu", "chennai", "bharatanatyam", "pongal", "kanjeevaram", "madurai", "brihadisvara", "mahabalipuram", "filter coffee", "chettinad", "tanjore painting"],
    page: "states/tamil-nadu.html"
  },

  {
    id: "telangana",
    svgId: "IN-TG",
    name: "Telangana",
    type: "State",
    capital: "Hyderabad",
    region: "South India",
    tagline: "The Land of Kakatiyas, Pearls & Dum Biryani",
    description: "A dynamic crossroads of Deccan history and technological innovation, Telangana is famed for the UNESCO-inscribed Ramappa Temple, Charminar, the floral spectacle Bathukamma, and world-renowned Hyderabadi Dum Biryani.",
    languages: ["Telugu", "Urdu", "Hindi", "English"],
    formation: "2 June 2014",
    heroImage: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Bathukamma", desc: "Grand nine-day floral festival celebrated during Navratri where women arrange seasonal wild flowers in concentric conical shapes and sing folk songs." },
      { name: "Bonalu", desc: "Vibrant monsoon thanksgiving festival honoring Goddess Mahakali with women carrying decorated brass pots with neem leaves and oil lamps." },
      { name: "Sammakka Sarakka Jatara (Medaram)", desc: "Asia's largest tribal pilgrimage held biennially in Medaram, drawing over 10 million devotees." },
      { name: "Numaish", desc: "Annual 45-day industrial exhibition in Hyderabad attracting millions for shopping and food." }
    ],
    dance: [
      { name: "Perini Sivatandavam", type: "Warrior Dance", desc: "Ancient 12th-century vigorous dance of warriors revived from the sculptures of the Ramappa Temple, performed to the beat of drums." },
      { name: "Gussadi Dance", type: "Tribal Dance", desc: "Dance of the Raj Gond tribe performed during Diwali with large peacock feather headgear." },
      { name: "Oggu Katha", type: "Folk Narrative Dance", desc: "Dynamic musical storytelling of Lord Mallanna and Shiva by the Kuruma and Golla communities." }
    ],
    music: [
      { name: "Telangana Dhoom Dhaam", desc: "Folk revolutionary songs, dholak rhythms, and political poetry that galvanized the statehood movement." },
      { name: "Qawwali Heritage of Deccan", desc: "Soulful Sufi music echoing through the historic dargahs of Hyderabad." }
    ],
    food: [
      { name: "Hyderabadi Dum Biryani", type: "Royal Delicacy", desc: "Basmati rice and meat marinated in yogurt and spices, sealed in a handi with dough and slow-cooked over charcoal." },
      { name: "Haleem", type: "GI-Tagged Royal Dish", desc: "Rich stew of wheat, lentils, meat, and pure ghee slow-cooked for 12 hours during Ramadan." },
      { name: "Sarva Pindi", type: "Savory Pancake", desc: "Crispy circular rice flour pancake studded with roasted peanuts, sesame seeds, and chana dal." },
      { name: "Double Ka Meetha & Qubani Ka Meetha", type: "Desserts", desc: "Fried bread pudding steeped in saffron milk, and stewed dried apricot compote topped with clotted cream." }
    ],
    clothing: [
      { name: "Pochampally Ikat Saree", desc: "World-famous geometric tie-and-dye silk and cotton sarees handwoven in Bhoodan Pochampally." },
      { name: "Gadwal Saree", desc: "Handloom saree crafted with a pure cotton body woven seamlessly with a heavy silk border and pallu." },
      { name: "Sherwani & Dastar", desc: "Regal Hyderabadi formal coat worn with churidar during weddings." }
    ],
    crafts: [
      { name: "Bidriware Metalwork", desc: "Striking black zinc-copper alloy metalwork inlaid with pure silver wires in intricate floral designs." },
      { name: "Nirmal Toys & Paintings", desc: "Lacquered softwood toys and paintings made with herbal and gold-tinted colors." },
      { name: "Cheriyal Scroll Painting", desc: "Vibrant narrative scroll paintings on treated Khadi cloth depicting Telangana folk epics." }
    ],
    heritage: [
      { name: "Ramappa (Rudreshwara) Temple", desc: "13th-century Kakatiya UNESCO World Heritage Temple built using floating lightweight bricks and intricate sandbox technology." },
      { name: "Charminar", desc: "Iconic 1591 CE monumental square arch with four soaring 56-meter minarets in the heart of old Hyderabad." },
      { name: "Golconda Fort", desc: "Impregnable fortress known for acoustic engineering where a clap at the entrance gate echoes at the hilltop pavilion 1 km away." },
      { name: "Qutb Shahi Tombs & Chowmahalla Palace", desc: "Magnificent Deccan royal tombs and opulent Nizami palace complexes." }
    ],
    famousPlaces: ["Hyderabad", "Warangal", "Ramappa Temple", "Golconda Fort", "Nagarjuna Sagar", "Medaram"],
    didYouKnow: [
      "The world-famous Koh-i-Noor, Hope, and Golconda diamonds were all extracted from the Golconda diamond mines.",
      "Bhoodan Pochampally village was selected by the United Nations World Tourism Organization (UNWTO) as one of the Best Tourism Villages in the world."
    ],
    keywords: ["telangana", "hyderabad", "charminar", "hyderabadi biryani", "bathukamma", "ramappa temple", "pochampally", "bidriware", "haleem", "golconda"],
    page: "states/telangana.html"
  },

  {
    id: "tripura",
    svgId: "IN-TR",
    name: "Tripura",
    type: "State",
    capital: "Agartala",
    region: "North-East India",
    tagline: "The Land of Palaces, Bamboo & Ancient Bas-Reliefs",
    description: "Encircled on three sides by Bangladesh, Tripura is an enchanting kingdom of royal Manikya palaces, the mystifying 7th-century rock carvings of Unakoti, vibrant Reang tribal dances, and bamboo craftsmanship.",
    languages: ["Bengali", "Kokborok", "English", "Hindi"],
    formation: "21 January 1972",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Kharchi Puja", desc: "Seven-day royal festival in Old Agartala where fourteen ancestral deities (Chaturdasha Devata) are worshipped to cleanse Mother Earth." },
      { name: "Garia Puja", desc: "Harvest festival of indigenous tribes held on the seventh day of Baisakh worshipping Lord Garia for fertility and health." },
      { name: "Neermahal Water Festival", desc: "Exciting boat races and swimming competitions held around the floating water palace Neermahal on Rudrasagar Lake." },
      { name: "Ker Puja", desc: "Strict 30-hour ritual where village borders are closed to ward off calamities and epidemics." }
    ],
    dance: [
      { name: "Hojagiri Dance", type: "Acrobatic Folk Dance", desc: "World-famous dance of the Reang (Bru) tribe where young women balance bottles on their heads and lit oil lamps while moving only their lower body." },
      { name: "Garia Dance", type: "Tribal Dance", desc: "Joyful group dance performed by youth moving from house to house during Garia Puja." },
      { name: "Bizhu Dance", type: "Chakma Folk Dance", desc: "Lively spring festival dance of the Chakma community marking the end of the year." }
    ],
    music: [
      { name: "Tripuri Folk Music", desc: "Lilting acoustic melodies played on bamboo flutes (Sumui), Sarinda, and Kham drums." },
      { name: "Baul & Rabindra Sangeet Influence", desc: "Deep cultural intertwining with Bengal's poetic musical traditions encouraged by Tripura's kings." }
    ],
    food: [
      { name: "Mui Borok", type: "Traditional Cuisine", desc: "Oil-free tribal dishes prepared with fermented fish (Berma), fresh bamboo shoots, and green chillies." },
      { name: "Chakhwi", type: "Bamboo Shoot Delicacy", desc: "Flavorful curry made of tender bamboo shoots, pork or chicken, and indigenous baking soda extract." },
      { name: "Mosdeng Serma", type: "Chutney", desc: "Fiery spicy chutney prepared by pounding roasted tomatoes, garlic, Berma fish, and green chillies." },
      { name: "Wahan Mosdeng", type: "Pork Salad", desc: "Boiled pork salad tossed with roasted onions, coriander leaves, and spicy chillies." }
    ],
    clothing: [
      { name: "Rignai & Risa", desc: "Handwoven wrap-around skirt (Rignai) and beautifully embroidered upper breast-cloth (Risa) woven on loin looms." },
      { name: "Kubai", desc: "Traditional cotton shirt worn by tribal men with a pagri headscarf." }
    ],
    crafts: [
      { name: "Tripura Bamboo & Cane Handicrafts", desc: "Renowned across the world for ultra-fine bamboo mats, window screens, lampshades, and modern furniture." },
      { name: "Handloom Weaving", desc: "Intricate tribal motifs woven into cotton fabrics using indigenous backstrap looms." }
    ],
    heritage: [
      { name: "Unakoti Rock Carvings", desc: "Ancient 7th-9th century Shaivite pilgrimage site featuring colossal rock-cut bas-reliefs, including a 30-foot head of Shiva (Unakotiswara Kal Bhairava)." },
      { name: "Ujjayanta Palace", desc: "Magnificent 1901 royal palace set within Mughal gardens in Agartala, now housing the State Museum." },
      { name: "Neermahal (Water Palace)", desc: "Eastern India's only floating royal palace, built in 1930 in the center of Rudrasagar Lake." },
      { name: "Tripura Sundari Temple", desc: "500-year-old sacred 51 Shakti Peetha temple shaped like a tortoise (Kurma)." }
    ],
    famousPlaces: ["Agartala", "Unakoti", "Neermahal", "Ujjayanta Palace", "Jampui Hills", "Sepahijala Wildlife Sanctuary"],
    didYouKnow: [
      "Legend says Unakoti contains 'one less than a crore' (99,99,999) stone carvings sculpted when Lord Shiva stayed here for a night.",
      "Nobel laureate Rabindranath Tagore had an intimate relationship with Tripura's royal family and set several of his literary works here."
    ],
    keywords: ["tripura", "agartala", "unakoti", "hojagiri", "neermahal", "ujjayanta palace", "kharchi puja", "bamboo craft", "risa", "rignai"],
    page: "states/tripura.html"
  },

  {
    id: "uttar-pradesh",
    svgId: "IN-UP",
    name: "Uttar Pradesh",
    type: "State",
    capital: "Lucknow",
    region: "North India",
    tagline: "The Heartland of India & Cradle of Civilization",
    description: "The spiritual and cultural heartland of India, Uttar Pradesh is home to the world's oldest living city Varanasi, the eternal monument of love Taj Mahal, the holy confluence Prayagraj Kumbh Mela, Kathak classical dance, and Awadhi culinary splendor.",
    languages: ["Hindi", "Urdu", "Awadhi", "Bhojpuri", "Braj Bhasha", "English"],
    formation: "24 January 1950",
    heroImage: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Kumbh Mela (Prayagraj)", desc: "UNESCO-recognized largest peaceful gathering of humanity on Earth at the Triveni Sangam confluence." },
      { name: "Dev Deepawali (Varanasi)", desc: "Spectacular festival celebrated 15 days after Diwali where millions of clay lamps (Diyas) illuminate all 84 ghats of the Ganges." },
      { name: "Lathmar Holi (Barsana & Nandgaon)", desc: "World-famous Holi tradition where women playfully beat men with wooden sticks to recreate Krishna and Radha's legend." },
      { name: "Taj Mahotsav (Agra)", desc: "10-day cultural festival celebrating Mughal arts, handicrafts, and classical music near the Taj Mahal." }
    ],
    dance: [
      { name: "Kathak", type: "Classical Dance", desc: "Major classical dance form known for intricate footwork (Tatkar), rapid pirouettes (Chakkars), and subtle storytelling of Lucknow and Banaras Gharanas." },
      { name: "Raslila & Ramlila", type: "Folk Dance Drama", desc: "UNESCO-inscribed dramatic reenactments of the epics of Lord Krishna in Braj and Lord Rama across the state." },
      { name: "Charkula Dance", type: "Folk Dance", desc: "Braj folk dance where women balance heavy 108-lamp multi-tiered wooden pyramids on their heads while dancing to Rasiya songs." }
    ],
    music: [
      { name: "Varanasi & Lucknow Gharanas", desc: "Home to legends like Ustad Bismillah Khan (Shehnai), Pandit Ravi Shankar (Sitar), and Girija Devi (Thumri/Dadra)." },
      { name: "Kajri, Chaiti & Birha", desc: "Monsoon and seasonal folk songs capturing rural longing and rustic beauty." }
    ],
    food: [
      { name: "Awadhi Dum Biryani & Kebabs", type: "Nawabi Feast", desc: "Mouth-melting Galouti and Tunday Kebabs paired with fragrantly dum-cooked Lucknowi Biryani." },
      { name: "Banarasi Paan", type: "Iconic Bite", desc: "GI-tagged betel leaf preparation stuffed with gulkand, kattha, chuna, and aromatic spices." },
      { name: "Bedmi Puri & Aloo", type: "Breakfast", desc: "Crispy urad dal stuffed deep-fried puris paired with spicy fenugreek-flavored potato curry." },
      { name: "Malaiyo & Peda", type: "Sweets", desc: "Varanasi's winter saffron milk foam, and Mathura's caramelized milk pedas." }
    ],
    clothing: [
      { name: "Banarasi Silk Saree", desc: "World-renowned brocade sarees woven with pure gold/silver zari and floral jaal motifs in Varanasi." },
      { name: "Chikankari Kurta", desc: "GI-tagged delicate and artistic shadow-work white hand embroidery on fine muslin from Lucknow." }
    ],
    crafts: [
      { name: "Lucknow Chikankari & Zardozi", desc: "Opulent gold/silver metallic thread embroidery adorning royal fabrics." },
      { name: "Varanasi Wooden Lacquerware & Silk Weaving", desc: "Centuries-old handloom silk weaving and smooth wooden toys." },
      { name: "Moradabad Brassware & Firozabad Glassware", desc: "Known as the 'Brass City' and 'Bangle City' of India." },
      { name: "Bhadohi Hand-Knotted Carpets", desc: "Asia's largest carpet manufacturing hub producing exquisite hand-knotted Persian-style rugs." }
    ],
    heritage: [
      { name: "Taj Mahal (Agra)", desc: "One of the New Seven Wonders of the World and UNESCO World Heritage ivory-white marble mausoleum built by Emperor Shah Jahan." },
      { name: "Varanasi Ghats & Kashi Vishwanath Temple", desc: "Continuous spiritual center along the sacred Ganges river with the ancient Jyotirlinga shrine." },
      { name: "Agra Fort & Fatehpur Sikri", desc: "UNESCO-inscribed monumental red sandstone Mughal palaces and royal ghost city." },
      { name: "Sarnath Dhamek Stupa", desc: "The hallowed deer park where Lord Buddha preached his first sermon after enlightenment." }
    ],
    famousPlaces: ["Varanasi", "Agra", "Lucknow", "Ayodhya", "Prayagraj", "Mathura & Vrindavan", "Sarnath"],
    didYouKnow: [
      "Varanasi (Kashi) is believed by historians to be one of the world's oldest continually inhabited cities, dating back over 3,000 years.",
      "The Taj Mahal's four minarets were deliberately constructed leaning slightly outward so that in case of an earthquake, they would fall away from the main dome."
    ],
    keywords: ["uttar pradesh", "lucknow", "varanasi", "taj mahal", "agra", "kathak", "banarasi saree", "chikankari", "kumbh mela", "ayodhya", "prayagraj"],
    page: "states/uttar-pradesh.html"
  },

  {
    id: "uttarakhand",
    svgId: "IN-UK",
    name: "Uttarakhand",
    type: "State",
    capital: "Dehradun (Winter), Gairsain (Summer)",
    region: "North India",
    tagline: "Devbhoomi — The Land of the Gods & Holy Rivers",
    description: "Cradled by the soaring Garhwal and Kumaon Himalayas, Uttarakhand is the sacred source of India's holiest rivers Ganga and Yamuna, the realm of the Chardham pilgrimage, alpine meadows, and the birthplace of Yoga in Rishikesh.",
    languages: ["Hindi", "Garhwali", "Kumaoni", "Jaunsari", "Sanskrit", "English"],
    formation: "9 November 2000",
    heroImage: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Kumbh Mela (Haridwar)", desc: "Massive religious congregation at Har Ki Pauri on the banks of the sacred Ganges." },
      { name: "Nanda Devi Raj Jat Yatra", desc: "Historic 280 km barefoot pilgrimage through high Himalayan passes held once every 12 years following a four-horned ram." },
      { name: "International Yoga Festival (Rishikesh)", desc: "Global gathering of yogis, spiritual masters, and seekers from over 100 countries." },
      { name: "Phool Dei", desc: "Spring harvest festival where young children place blooming wild flowers on village doorsteps." }
    ],
    dance: [
      { name: "Chholiya Dance", type: "Sword Martial Dance", desc: "Ancient 1,000-year-old warrior dance of Kumaon performed with swords and brass shields to ward off evil spirits during weddings." },
      { name: "Jhora & Chanchari", type: "Folk Dance", desc: "Community circle dances where men and women link arms and move in synchrony to the beat of the Hurka drum." },
      { name: "Pandav Nritya", type: "Ritual Dance Drama", desc: "Sacred dance reenacting the journeys and battles of the five Pandavas in the Garhwal hills." }
    ],
    music: [
      { name: "Jagar", desc: "Ancient ritualistic musical ceremony to invoke ancestral spirits and deities, sung by specialized Jagaris." },
      { name: "Hurkiya Bol & Dhol Damau", desc: "Traditional percussion rhythms played during agricultural sowing and temple ceremonies." }
    ],
    food: [
      { name: "Kafuli", type: "Healthy Green Curry", desc: "Nutritious thick green gravy made of spinach, fenugreek leaves, rice paste, and local spices cooked in iron cookware." },
      { name: "Chainsoo & Phaanu", type: "Lentil Delicacies", desc: "Roasted and ground black gram curry, and spiced lentil soufflé gravies." },
      { name: "Kumaoni Raita", type: "Side Dish", desc: "Pungent yogurt preparation made with grated cucumber, yellow mustard seed paste, and turmeric." },
      { name: "Bal Mithai & Singori", type: "Iconic Sweets", desc: "Fudge-like roasted brown khoya coated with white sugar balls from Almora, and coconut sweet wrapped in Maalu leaves." }
    ],
    clothing: [
      { name: "Pichora", desc: "Sacred saffron and red dot-printed ceremonial dupatta worn by Kumaoni brides and women during auspicious occasions." },
      { name: "Garhwali Ghagra-Choli & Nathuli", desc: "Traditional attire paired with a colossal gold nose ring (Nath) studded with pearls." }
    ],
    crafts: [
      { name: "Aipan Folk Art", desc: "GI-tagged geometric ritualistic floor and wall art painted with white rice paste on terracotta-red (Geru) background in Kumaon." },
      { name: "Ringaal Bamboo Weaving", desc: "Baskets, mats, and household items handwoven from dwarf Himalayan bamboo." },
      { name: "Wood Carving (Likhai)", desc: "Intricate floral and mythological carvings on wooden doorframes and windows of traditional Pahari houses." }
    ],
    heritage: [
      { name: "Chardham Circuit (Kedarnath, Badrinath, Gangotri, Yamunotri)", desc: "Ancient high-altitude pilgrimage shrines tucked beneath snow-capped Himalayan peaks." },
      { name: "Valley of Flowers & Nanda Devi National Park", desc: "UNESCO World Heritage alpine valley blanketed with over 500 species of blooming mountain flora." },
      { name: "Rishikesh & Haridwar", desc: "The world capital of Yoga and the holy gateway where the sacred Ganges descends into the northern plains." }
    ],
    famousPlaces: ["Kedarnath & Badrinath", "Rishikesh", "Haridwar", "Nainital", "Mussoorie", "Valley of Flowers", "Jim Corbett National Park"],
    didYouKnow: [
      "Jim Corbett National Park in Uttarakhand, established in 1936 as Hailey National Park, is the oldest national park in India.",
      "Rishikesh is officially recognized worldwide as the 'Yoga Capital of the World', drawing seekers from every continent."
    ],
    keywords: ["uttarakhand", "dehradun", "kedarnath", "badrinath", "rishikesh", "haridwar", "valley of flowers", "chholiya", "aipan", "kafuli", "chardham"],
    page: "states/uttarakhand.html"
  },

  {
    id: "west-bengal",
    svgId: "IN-WB",
    name: "West Bengal",
    type: "State",
    capital: "Kolkata",
    region: "East India",
    tagline: "The Cultural Capital & Land of Durga Puja",
    description: "From the snow-capped Himalayan ridges of Darjeeling to the mangrove wilderness of the Sundarbans, West Bengal is a realm of intellectual and artistic grandeur, celebrated for UNESCO-inscribed Durga Puja, Rabindra Sangeet, and melt-in-mouth sweets.",
    languages: ["Bengali", "English", "Hindi", "Santali", "Nepali"],
    formation: "26 January 1950",
    heroImage: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Durga Puja", desc: "UNESCO Intangible Cultural Heritage grand carnival celebrating Goddess Durga's victory over Mahishasura with stunning artistic pandals, Dhunuchi dance, and Sindoor Khela." },
      { name: "Poila Boishakh (Noboborsho)", desc: "Bengali New Year celebrated with cultural processions (Prabhat Pheri), new ledgers (Haal Khata), and feasts." },
      { name: "Basanta Utsav (Shantiniketan)", desc: "Joyous spring Holi festival founded by Rabindranath Tagore at Visva-Bharati University with music and yellow palash flowers." },
      { name: "Kolkata International Film & Book Fair", desc: "Asia's largest and most attended public book fair celebrating intellectual life (Adda)." }
    ],
    dance: [
      { name: "Chhau Dance (Purulia)", type: "UNESCO Intangible Heritage", desc: "Vibrant acrobatic martial dance performed with gigantic painted clay masks depicting mythological battles." },
      { name: "Dhunuchi Dance", type: "Devotional Dance", desc: "Ecstatic dance performed during Durga Puja holding smoking earthen censers filled with burning coconut husk and incense." },
      { name: "Baul Dance & Singing", type: "Mystic Dance", desc: "Soulful dance of wandering Baul minstrels playing the single-string Ektara and Dubki drum." }
    ],
    music: [
      { name: "Rabindra Sangeet & Nazrul Geeti", desc: "Timeless poetic songs composed by Nobel laureate Rabindranath Tagore and revolutionary poet Kazi Nazrul Islam." },
      { name: "Baul & Bhatiali Songs", desc: "UNESCO-recognized mystic folk songs and soulful boatmen melodies resonating across rivers." }
    ],
    food: [
      { name: "Macher Jhol & Shorshe Ilish", type: "Iconic Fish Curries", desc: "Fresh Hilsa fish steamed in pungent mustard paste and green chillies, and everyday fish curry with cumin." },
      { name: "Kosha Mangsho & Luchi", type: "Festive Feast", desc: "Slow-braised spicy rich mutton curry served with puffed golden deep-fried flour bread." },
      { name: "Rosogolla & Sandesh", type: "GI-Tagged Sweets", desc: "Spongy cottage cheese balls soaked in light sugar syrup, and delicate cardamom-scented Sandesh." },
      { name: "Mishti Doi", type: "Dessert", desc: "Creamy caramelized baked sweet yogurt served in earthen clay cups." }
    ],
    clothing: [
      { name: "Garad & Baluchari Silk Saree", desc: "Pristine white silk sarees with red borders, and Baluchari silks depicting Mahabharata scenes on the pallu." },
      { name: "Dhoti-Kurta with Uttoriyo", desc: "Traditional refined formal attire worn by Bengali gentlemen with a pleated silk scarf." }
    ],
    crafts: [
      { name: "Kantha Stitch Embroidery", desc: "Ancient craft of recycling old sarees into intricate embroidered quilts and stoles using running stitches." },
      { name: "Terracotta Craft of Bankura", desc: "World-famous Bankura terracotta horses and intricately carved red clay temples of Bishnupur." },
      { name: "Sholapith Craft", desc: "Delicate white sponge-wood carvings used to create intricate Durga Puja headgear (Mukut) and idols." }
    ],
    heritage: [
      { name: "Sundarbans National Park", desc: "UNESCO World Heritage Site housing the world's largest mangrove forest and the Royal Bengal Tiger." },
      { name: "Victoria Memorial & Howrah Bridge", desc: "Grand British-era white marble monument and the iconic cantilever engineering marvel across the Hooghly River in Kolkata." },
      { name: "Darjeeling Himalayan Railway (Toy Train)", desc: "UNESCO World Heritage zig-zag mountain railway traversing misty tea gardens." },
      { name: "Shantiniketan", desc: "UNESCO World Heritage residential university town founded by Rabindranath Tagore." }
    ],
    famousPlaces: ["Kolkata", "Darjeeling", "Sundarbans", "Shantiniketan", "Bishnupur", "Kalimpong", "Digha Beach"],
    didYouKnow: [
      "Kolkata was the first city in South Asia to get an underground Metro Railway system, operational since 1984.",
      "Durga Puja in Kolkata was officially inscribed on UNESCO's Representative List of the Intangible Cultural Heritage of Humanity in 2021."
    ],
    keywords: ["west bengal", "kolkata", "durga puja", "rosogolla", "darjeeling", "sundarbans", "rabindra sangeet", "shantiniketan", "baluchari", "kantha stitch", "mishti doi"],
    page: "states/west-bengal.html"
  },

  // ================= 8 UNION TERRITORIES =================
  {
    id: "andaman-nicobar",
    svgId: "IN-AN",
    name: "Andaman and Nicobar Islands",
    type: "Union Territory",
    capital: "Port Blair",
    region: "Island Territory",
    tagline: "The Emerald Islands of the Bay of Bengal",
    description: "An archipelago of 572 tropical islands fringed by turquoise lagoons, untouched coral reefs, historical Cellular Jail, and protected indigenous tribal reserves like the Jarawa and Sentinelese.",
    languages: ["Bengali", "Hindi", "Tamil", "Telugu", "Malayalam", "Nicobarese", "English"],
    formation: "1 November 1956",
    heroImage: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Island Tourism Festival", desc: "Annual 10-day cultural mega-carnival in Port Blair bringing together artists from across India." },
      { name: "Subhash Mela", desc: "Celebration on Havelock Island commemorating Netaji Subhas Chandra Bose hoisting the Tricolour in 1943." },
      { name: "Ossuary Feast", desc: "Traditional indigenous Nicobarese memorial ritual celebrating ancestral spirits." }
    ],
    dance: [
      { name: "Nicobari Folk Dance", type: "Tribal Dance", desc: "Graceful circle dance performed by islanders linking arms under the moonlit coconut groves." },
      { name: "Pan-Indian Cultural Performances", desc: "Cosmopolitan fusion of Tamil, Bengali, and Malayali folk dances celebrating island harmony." }
    ],
    music: [
      { name: "Traditional Island Chants & Sea Ballads", desc: "Soulful rhythms celebrating ocean voyaging and island folklore." }
    ],
    food: [
      { name: "Fresh Andaman Seafood Curries", type: "Main", desc: "Lobsters, crab, and red snapper cooked in fresh coconut milk, curry leaves, and spicy red masala." },
      { name: "Coconut Prawn Curry", type: "Delicacy", desc: "Succulent prawns simmered in raw turmeric, green chillies, and pressed coconut milk." },
      { name: "Fish Amritsari & Chilli Crab", type: "Fusion Delicacies", desc: "Island street food combining coastal flavors with pan-Indian spices." }
    ],
    clothing: [
      { name: "Tropical Cotton & Island Casuals", desc: "Lightweight breathable cotton apparel suited for sunny coastal climates." },
      { name: "Traditional Tribal Bark & Grass Attire", desc: "Protected indigenous wraps worn during traditional ceremonies." }
    ],
    crafts: [
      { name: "Shell & Mother-of-Pearl Handicrafts", desc: "Intricately carved seashell lamps, jewelry, table mats, and ornamental bowls." },
      { name: "Cane & Padauk Wood Carving", desc: "Durable furniture crafted from indigenous Andaman Padauk timber." }
    ],
    heritage: [
      { name: "Cellular Jail (Kala Pani)", desc: "Historic national memorial in Port Blair where Indian freedom fighters were imprisoned during British colonial rule." },
      { name: "Radhanagar Beach (Havelock)", desc: "Crowned repeatedly as one of the best and cleanest beaches in Asia for its powder-white sand and azure waters." },
      { name: "Ross Island (Netaji Subhas Chandra Bose Dweep)", desc: "Ruins of the former British administrative headquarters overtaken by giant ficus tree roots." }
    ],
    famousPlaces: ["Port Blair", "Havelock Island (Swaraj Dweep)", "Neil Island (Shaheed Dweep)", "Cellular Jail", "Radhanagar Beach", "Baratang Island (Mud Volcanoes)"],
    didYouKnow: [
      "Netaji Subhas Chandra Bose hoisted the first Indian National Flag on Indian soil at Port Blair on 30 December 1943, declaring the islands liberated.",
      "The Rs 20 currency note features the iconic scenery of North Bay Island in Andaman."
    ],
    keywords: ["andaman", "nicobar", "port blair", "cellular jail", "havelock", "radhanagar beach", "ross island", "kala pani", "seafood", "scuba diving"],
    page: "uts/andaman-nicobar.html"
  },

  {
    id: "chandigarh",
    svgId: "IN-CH",
    name: "Chandigarh",
    type: "Union Territory",
    capital: "Chandigarh",
    region: "North India",
    tagline: "The City Beautiful & Architectural Triumph",
    description: "Serving as the joint capital of Punjab and Haryana, Chandigarh is India's first planned modernist city, master-designed by Swiss-French architect Le Corbusier, famous for the Rock Garden and pristine Sukhna Lake.",
    languages: ["Punjabi", "Hindi", "English"],
    formation: "1 November 1966",
    heroImage: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Rose Festival", desc: "Grand annual festival held at Zakir Hussain Rose Garden featuring over 50,000 rose bushes of 1,600 varieties." },
      { name: "Chandigarh Carnival", desc: "Three-day family festival showcasing colorful float parades, vintage car exhibitions, and musical nights." },
      { name: "Mango Festival", desc: "Celebration of hundreds of varieties of juicy mangoes at Pinjore Gardens." }
    ],
    dance: [
      { name: "Modern & Classical Fusion", type: "Contemporary Dance", desc: "Vibrant blend of Punjabi Bhangra and contemporary performing arts." }
    ],
    music: [
      { name: "Open-Air Amphitheatre Concerts", desc: "Hub of Punjabi pop, classical music recitals, and poetry sessions at Tagore Theatre." }
    ],
    food: [
      { name: "Chole Bhature & Kulcha", type: "Street Food", desc: "Crispy puffed fried bread served with spicy chickpea curry and tangy pickles." },
      { name: "Sector 8 & 17 Café Delights", type: "Modern Fare", desc: "Gourmet bakeries, artisanal burgers, and authentic Punjabi tandoori platters." },
      { name: "Amritsari Machhi", type: "Delicacy", desc: "Carom-spiced batter-fried crispy river fish." }
    ],
    clothing: [
      { name: "Urban Modern & Punjabi Ethnic", desc: "Sleek contemporary western wear seamlessly blending with designer Kurtas and Phulkaris." }
    ],
    crafts: [
      { name: "Rock Garden Mosaic & Scrap Art", desc: "Artistic human and animal sculptures crafted entirely from recycled urban ceramic and industrial waste." },
      { name: "Modernist Furniture (Jeanneret Style)", desc: "Iconic Chandigarh teak and cane chairs designed by Pierre Jeanneret." }
    ],
    heritage: [
      { name: "Capitol Complex", desc: "UNESCO World Heritage Site designed by Le Corbusier featuring the High Court, Secretariat, and Legislative Assembly." },
      { name: "Open Hand Monument", desc: "85-foot giant rotating metal hand symbolizing 'peace, reconciliation, and open to receive, open to give'." },
      { name: "Nek Chand's Rock Garden", desc: "World-renowned 40-acre sculpture garden created secretly from discarded bathroom fittings, broken bangles, and ceramic tiles." }
    ],
    famousPlaces: ["Rock Garden", "Sukhna Lake", "Capitol Complex", "Zakir Hussain Rose Garden", "Sector 17 Plaza", "Open Hand Monument"],
    didYouKnow: [
      "Nek Chand built the internationally famous Rock Garden completely in secret for 18 years on forest wasteland using recycled urban waste.",
      "Chandigarh was deliberately planned without a 'Sector 13' because of western architectural superstitions regarding the number 13."
    ],
    keywords: ["chandigarh", "city beautiful", "rock garden", "le corbusier", "sukhna lake", "open hand", "capitol complex", "rose festival"],
    page: "uts/chandigarh.html"
  },

  {
    id: "dadra-nagar-haveli-daman-diu",
    svgId: "IN-DH",
    name: "Dadra and Nagar Haveli and Daman and Diu",
    type: "Union Territory",
    capital: "Daman",
    region: "West India",
    tagline: "The Coastal Portuguese Fortresses & Tribal Haven",
    description: "Formed by the historic merger of coastal enclaves, this territory features Portuguese battlements, serene Arabian Sea beaches in Diu, Warli tribal culture in Silvassa, and vibrant coastal cuisine.",
    languages: ["Gujarati", "Hindi", "Marathi", "Konkani", "Portuguese", "English"],
    formation: "26 January 2020",
    heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Festa De Diu", desc: "Asia's longest beach festival featuring luxury glamping, concerts, water sports, and beach parties." },
      { name: "Tarpa Festival (Silvassa)", desc: "Tribal cultural festival celebrating indigenous dance, archery, and Warli art." },
      { name: "Nariyal Poornima", desc: "Fishermen festival offering coconuts to the Arabian Sea to mark the reopening of fishing season." }
    ],
    dance: [
      { name: "Tarpa Dance", type: "Tribal Dance", desc: "Spirited community dance of Warli and Dhodia tribes dancing in concentric circles around the horn-like wind instrument Tarpa." },
      { name: "Mando & Portuguese Folk Dance", type: "Indo-Portuguese Dance", desc: "Graceful traditional ballroom-influenced folk dance performed in Diu and Daman." }
    ],
    music: [
      { name: "Tarpa & Dhol Rhythms", desc: "Hypnotic wind music played on dried bottle gourd and bamboo horns." }
    ],
    food: [
      { name: "Daman Fish & Crab Curry", type: "Seafood", desc: "Fresh catch cooked in coconut milk, green chillies, and sour tamarind." },
      { name: "Ubadiyu", type: "Rustic Dish", desc: "Clay-pot roasted winter vegetables seasoned with wild herbs, similar to Gujarati Undhiyu." },
      { name: "Cozy Indo-Portuguese Treats", type: "Heritage", desc: "Cashew wine, fresh toddy, and Portuguese-style egg pastries." }
    ],
    clothing: [
      { name: "Warli Tribal Attire & Coastal Saris", desc: "Vibrant red and white cotton knee-length drapes with bead necklaces." }
    ],
    crafts: [
      { name: "Warli Tribal Art & Mat Weaving", desc: "Clay wall paintings depicting harvest circles, animals, and the sacred goddess Palghat." },
      { name: "Tortoiseshell & Seashell Crafts", desc: "Decorative ornaments and jewelry boxes carved by coastal artisans." }
    ],
    heritage: [
      { name: "Diu Fort (Fortaleza de Sao Jeronimo)", desc: "Colossal 1535 CE coastal stone fortress surrounded by the sea on three sides with old cannons." },
      { name: "St. Paul's Church (Diu)", desc: "Magnificent 17th-century Baroque church adorned with intricate wood carvings." },
      { name: "Moti Daman & Nani Daman Forts", desc: "Massive Portuguese ramparts guarding the Daman Ganga river estuary." }
    ],
    famousPlaces: ["Diu Fort", "Nagoa Beach", "Moti Daman Fort", "Silvassa Tribal Museum", "Dudhni Lake", "St. Paul's Church"],
    didYouKnow: [
      "Diu Fort is surrounded by the sea on three sides and has a formidable moat on the fourth, making it practically impregnable in medieval naval warfare.",
      "The Union Territory was officially merged on 26 January 2020 to streamline administrative efficiency."
    ],
    keywords: ["daman", "diu", "dadra nagar haveli", "silvassa", "diu fort", "tarpa dance", "nagoa beach", "portuguese fort", "warli art"],
    page: "uts/dadra-nagar-haveli-daman-diu.html"
  },

  {
    id: "delhi",
    svgId: "IN-DL",
    name: "Delhi (NCT)",
    type: "Union Territory",
    capital: "New Delhi",
    region: "North India",
    tagline: "The Historic Capital & City of Eight Cities",
    description: "The beating political and cultural heart of India, Delhi is an awe-inspiring metropolis where centuries of Mughal grandeur, British imperial architecture, bustling Chandni Chowk bazaars, and world-class modern infrastructure converge.",
    languages: ["Hindi", "English", "Punjabi", "Urdu"],
    formation: "1 November 1956",
    heroImage: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Republic Day Parade (Kartavya Path)", desc: "Magnificent national spectacle on 26th January showcasing India's military might, cultural diversity, and state tableaux." },
      { name: "Phool Walon Ki Sair", desc: "Centuries-old festival of flower sellers celebrating communal harmony in Mehrauli." },
      { name: "Qutub Festival & Dilli Haat Fairs", desc: "Classical music and dance concerts staged against the illuminated backdrop of the Qutub Minar." }
    ],
    dance: [
      { name: "Classical & Contemporary Hub", type: "National Center", desc: "National center for Kathak (Kathak Kendra), Bharatanatyam, and experimental world theatre." }
    ],
    music: [
      { name: "Delhi Gharana Classical Legacy", desc: "Historic Gharana of tabla and vocal music tracing back to Amir Khusrau and Sufi Hazrat Nizamuddin Auliya." },
      { name: "Sufi Qawwalis at Nizamuddin Dargah", desc: "Soul-elevating Thursday night live Qawwalis continuing an 800-year-old tradition." }
    ],
    food: [
      { name: "Chandni Chowk Street Food", type: "Legendary Snacks", desc: "Crispy Paranthe from Paranthe Wali Gali, Dahi Bhalle from Natraj, and spicy Chole Bhature." },
      { name: "Mughlai Butter Chicken & Nihari", type: "Royal Cuisines", desc: "Slow-cooked overnight beef/mutton stew with khameeri roti, and legendary tandoori chicken." },
      { name: "Chaat & Golgappe", type: "Street Delights", desc: "Tangy, crispy semolina spheres filled with spiced mint water and potato-chickpea mash." }
    ],
    clothing: [
      { name: "Cosmopolitan & Indian Haute Couture", desc: "Epicenter of Indian fashion, high-end bridal couture, and classic Zari-embroidered sherwanis." }
    ],
    crafts: [
      { name: "Dilli Haat Pan-Indian Craft Hub", desc: "Open-air permanent craft bazaar featuring master artisans from every Indian state." },
      { name: "Zari, Zardozi & Silver Jewelry", desc: "Ancient filigree and metallic embroidery thriving in Dariba Kalan and Old Delhi." }
    ],
    heritage: [
      { name: "Red Fort (Lal Qila)", desc: "UNESCO World Heritage red sandstone fortress built by Mughal Emperor Shah Jahan, symbol of Indian independence." },
      { name: "Qutub Minar", desc: "UNESCO World Heritage 72.5-meter tallest brick minaret in the world, built in 1192 by Qutb-ud-din Aibak." },
      { name: "Humayun's Tomb", desc: "UNESCO World Heritage 16th-century Persian garden-tomb that served as the architectural inspiration for the Taj Mahal." },
      { name: "India Gate & Rashtrapati Bhavan", desc: "Monumental war memorial arch and the grand 340-room presidential residence on Raisina Hill." }
    ],
    famousPlaces: ["Red Fort", "Qutub Minar", "Humayun's Tomb", "India Gate", "Chandni Chowk", "Lotus Temple", "Akshardham Temple"],
    didYouKnow: [
      "Delhi has been destroyed and rebuilt at least eight times throughout history, spanning Indraprastha, Mehrauli, Siri, Tughlaqabad, Ferozabad, Dinpanah, Shahjahanabad, and New Delhi.",
      "The Iron Pillar in the Qutub Minar complex has stood for over 1,600 years without rusting, a marvel of ancient Indian metallurgy."
    ],
    keywords: ["delhi", "new delhi", "red fort", "qutub minar", "india gate", "chandni chowk", "humayun tomb", "butter chicken", "rashtrapati bhavan", "lotus temple"],
    page: "uts/delhi.html"
  },

  {
    id: "jammu-kashmir",
    svgId: "IN-JK",
    name: "Jammu and Kashmir",
    type: "Union Territory",
    capital: "Srinagar (Summer), Jammu (Winter)",
    region: "North India",
    tagline: "Paradise on Earth & Land of Chinar Trees",
    description: "Described by Mughal Emperor Jahangir as 'Paradise on Earth', Jammu & Kashmir is a mesmerizing land of serene Dal Lake Shikaras, snow-blanketed meadows of Gulmarg, exquisite Pashmina shawls, and holy Vaishno Devi shrine.",
    languages: ["Kashmiri", "Dogri", "Urdu", "Hindi", "English"],
    formation: "31 October 2019",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Tulip Festival (Srinagar)", desc: "Asia's largest tulip garden exhibition on the foothills of the Zabarwan range with over 1.5 million blooming flowers." },
      { name: "Shikara Festival", desc: "Celebration of colorfully decorated wooden boats on the calm waters of Dal Lake." },
      { name: "Bahu Mela (Jammu)", desc: "Grand biannual festival held at the historic Bahu Fort temple worshipping Goddess Kali." },
      { name: "Herath (Maha Shivratri)", desc: "Pivotal festival of Kashmiri Pandits celebrated with walnut prasad and deep spiritual devotion." }
    ],
    dance: [
      { name: "Rouf Dance", type: "Folk Dance", desc: "Charming, lyrical dance performed by Kashmiri women in pairs holding arms and swaying forward and backward during Eid and spring." },
      { name: "Bhand Pather", type: "Folk Theatre", desc: "Traditional satirical theatre combining mime, music, and humorous social commentary." },
      { name: "Kud Dance", type: "Dogra Folk Dance", desc: "Ritual dance performed by men around night bonfires in the Jammu hills." }
    ],
    music: [
      { name: "Sufiyana Kalam & Santoor", desc: "Classical Kashmiri music played on the 100-string hammered dulcimer Santoor, Saaz, and Harmonium." },
      { name: "Chakri & Wanwun", desc: "Melodious folk songs sung during weddings and festivals with the Sarangi and Tumbaknari." }
    ],
    food: [
      { name: "Kashmiri Wazwan", type: "Royal Banquet", desc: "Legendary 36-course feast featuring Rogan Josh, Rista (meatballs in saffron gravy), Gushtaba (velvety yogurt meatballs), and Tabak Maaz." },
      { name: "Kahwa", type: "Aromatic Tea", desc: "Traditional green tea infused with whole saffron strands, cardamom, cinnamon, and slivered almonds." },
      { name: "Dum Aloo & Nadru Yakhni", type: "Vegetarian Delights", desc: "Baby potatoes slow-cooked in fennel-ginger red gravy, and lotus stems simmered in fragrant yogurt broth." },
      { name: "Kalari Kulcha (Jammu)", type: "Street Snack", desc: "Traditional ripened artisan cheese patty pan-fried till crispy and stuffed in warm kulchas." }
    ],
    clothing: [
      { name: "Pheran & Kasaba", desc: "Long loose woollen gown worn over a Kangri (clay firepot) to keep warm in winter, paired with embroidered headscarves." },
      { name: "Pashmina Shawl", desc: "Ultra-fine, featherlight handwoven cashmere shawl spun from the downy undercoat of Changthangi goats." }
    ],
    crafts: [
      { name: "Paper Mâché Art", desc: "Handcrafted decorative boxes, vases, and ornaments painted with intricate floral motifs and gold dust." },
      { name: "Walnut Wood Carving", desc: "Exquisite furniture, screens, and trays intricately carved from seasoned Himalayan walnut wood." },
      { name: "Kani Shawl & Carpet Weaving", desc: "Intricate handwoven shawls woven using small wooden eyeless bobbins (Kani)." }
    ],
    heritage: [
      { name: "Dal Lake & Houseboats", desc: "Iconic jewel of Srinagar featuring floating vegetable markets and hand-carved cedar houseboats." },
      { name: "Vaishno Devi Shrine (Katra)", desc: "One of India's most visited sacred cave shrines located in the Trikuta Mountains." },
      { name: "Mughal Gardens (Shalimar & Nishat Bagh)", desc: "Terraced royal pleasure gardens laid out with cascading fountains and chinar trees." },
      { name: "Gulmarg Gondola", desc: "One of the highest cable cars in the world ascending to over 13,000 feet atop Apharwat Peak." }
    ],
    famousPlaces: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg", "Vaishno Devi (Katra)", "Jammu City of Temples", "Dal Lake"],
    didYouKnow: [
      "Kashmir produces the finest saffron (Kesar) in the world in the purple-flowered plateau fields of Pampore.",
      "The floating vegetable market on Dal Lake is unique in India, with vendors trading fresh produce boat-to-boat at dawn."
    ],
    keywords: ["jammu", "kashmir", "srinagar", "dal lake", "gulmarg", "wazwan", "kahwa", "pashmina", "rouf dance", "vaishno devi", "pheran"],
    page: "uts/jammu-kashmir.html"
  },

  {
    id: "ladakh",
    svgId: "IN-LA",
    name: "Ladakh",
    type: "Union Territory",
    capital: "Leh (Summer), Kargil (Winter)",
    region: "North India",
    tagline: "The Land of High Passes & Cold Desert Wonders",
    description: "Perched above 10,000 feet in the Trans-Himalayas, Ladakh is a stark, breathtaking high-altitude desert of cobalt blue glacial lakes (Pangong, Tso Moriri), ancient cliff-hanging Buddhist monasteries, and double-humped Bactrian camels in Nubra Valley.",
    languages: ["Ladakhi (Bhoti)", "Purigi", "Balti", "English", "Hindi"],
    formation: "31 October 2019",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Hemis Festival", desc: "Famous two-day festival at Hemis Monastery celebrating Guru Padmasambhava with vibrant sacred Cham mask dances." },
      { name: "Ladakh Festival", desc: "September cultural showcase featuring archery competitions, polo matches, and masked street processions." },
      { name: "Losar (Ladakhi New Year)", desc: "Winter festival celebrated with butter lamps, prayer flags, and ancestral rituals." },
      { name: "Sindhu Darshan", desc: "Celebration on the banks of the sacred Indus River symbolizing national integration." }
    ],
    dance: [
      { name: "Cham Mask Dance", type: "Monastic Ritual Dance", desc: "Sacred dance performed by monks wearing elaborate silk brocade costumes and fierce painted wooden masks to defeat evil spirits." },
      { name: "Jabro & Shondol Dance", type: "Folk Dance", desc: "Graceful slow community dance of nomadic Changpa nomads, and royal dance of the queens of Ladakh." },
      { name: "Spao (Warrior) Dance", type: "Martial Dance", desc: "Heroic sword dance performed during village celebrations." }
    ],
    music: [
      { name: "Daman & Surna Music", desc: "Resonant brass oboe and kettledrum music that accompanies archery, polo, and monastery festivals." },
      { name: "Monastic Chants", desc: "Deep multiphonic throat-singing of Buddhist scriptures by resident monks." }
    ],
    food: [
      { name: "Skyu & Chhutagi", type: "Traditional Pasta Soups", desc: "Hand-kneaded thumb-sized wheat pasta simmered with vegetables, root potatoes, and dried yak cheese." },
      { name: "Butter Tea (Gur Gur Chai)", type: "Warm Beverage", desc: "Savory warming tea churned with yak butter, salt, and tea leaves in wooden churners." },
      { name: "Thukpa & Tingmo", type: "Tibetan Staple", desc: "Hot noodle broth and soft steamed flower-shaped yeast buns." },
      { name: "Tsampa", type: "Nomadic Food", desc: "Nutritious roasted barley flour mixed with butter tea." }
    ],
    clothing: [
      { name: "Goncha & Perak", desc: "Heavy woollen belted robe (Goncha), and magnificent turquoise-encrusted leather headdress (Perak) passed down from mother to daughter." },
      { name: "Kosil Leather Boots", desc: "Traditional warm felt and embroidered leather boots designed for sub-zero snow." }
    ],
    crafts: [
      { name: "Thangka Painting", desc: "Sacred silk scroll paintings portraying Buddhist mandalas and deities." },
      { name: "Ladakhi Pashmina (Lena) Weaving", desc: "Ultra-fine raw cashmere hand-spun by the Changpa nomads of Changthang plateau." },
      { name: "Clay Sculpting & Metal Casting", desc: "Gigantic golden monastery statues and butter lamps crafted by skilled artisans." }
    ],
    heritage: [
      { name: "Pangong Tso & Tso Moriri Lakes", desc: "Endorheic saltwater lakes at 14,000+ feet changing colors from turquoise to deep indigo." },
      { name: "Hemis, Thiksey & Diskit Monasteries", desc: "Stunning multi-tiered whitewashed monastic complexes resembling Tibet's Potala Palace." },
      { name: "Khardung La Pass", desc: "One of the world's highest motorable mountain passes at 17,982 feet." },
      { name: "Leh Palace", desc: "9-story royal palace built in the 17th century by King Sengge Namgyal overlooking Leh town." }
    ],
    famousPlaces: ["Pangong Tso", "Nubra Valley (Hunder Sand Dunes)", "Leh Palace", "Thiksey Monastery", "Khardung La", "Magnetic Hill", "Zanskar Valley"],
    didYouKnow: [
      "Pangong Lake is 134 km long and extends all the way from India to Tibet, freezing completely solid in winter despite being saline.",
      "The Changthangi goat of Ladakh produces the world's finest grade of Pashmina (Cashmere) wool, surviving in temperatures down to -40°C."
    ],
    keywords: ["ladakh", "leh", "pangong tso", "nubra valley", "hemis", "khardung la", "cham dance", "butter tea", "pashmina", "thiksey", "zanskar"],
    page: "uts/ladakh.html"
  },

  {
    id: "lakshadweep",
    svgId: "IN-LD",
    name: "Lakshadweep",
    type: "Union Territory",
    capital: "Kavaratti",
    region: "Island Territory",
    tagline: "One Hundred Thousand Islands & Coral Paradise",
    description: "India's smallest Union Territory, Lakshadweep is an idyllic tropical archipelago of 36 coral atolls in the Arabian Sea, famous for crystal-clear turquoise lagoons, coral reefs, coconut groves, and rich maritime heritage.",
    languages: ["Jasheri (Malayalam dialect)", "Mahl", "English", "Hindi"],
    formation: "1 November 1956",
    heroImage: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Eid-ul-Fitr & Eid-ul-Adha", desc: "Celebrated with festive island prayers, community feasts, sweet dishes, and colorful boat races." },
      { name: "Milad-un-Nabi", desc: "Commemoration of the Prophet's birthday with religious sermons and traditional songs." },
      { name: "National Cleanliness Day", desc: "Island-wide eco-conservation drive preserving fragile coral reefs and beaches." }
    ],
    dance: [
      { name: "Kolkali Dance", type: "Folk Dance", desc: "Synchronized stick dance performed by men in pairs striking wooden sticks to rapidly escalating drum beats." },
      { name: "Lava Dance (Minicoy)", type: "Folk Dance", desc: "Spectacular energetic dance of Minicoy islanders wearing bright red trousers and white headscarves to the beat of drums." },
      { name: "Parichakali", type: "Martial Dance", desc: "Martial shield and wooden sword dance preserving ancient combat techniques." }
    ],
    music: [
      { name: "Mahl Folk Songs & Sea Chants", desc: "Maritime ballads praising sailors, ocean currents, and safe returns home." }
    ],
    food: [
      { name: "Tuna Fish Curry & Mas Huni", type: "Staple Dish", desc: "Fresh yellowfin tuna cooked in coconut milk, and shredded smoked tuna tossed with fresh coconut, lime, and chillies." },
      { name: "Mus Kavaab", type: "Delicacy", desc: "Spiced fish chunks simmered in a rich paste of coconut, coriander, and curry leaves." },
      { name: "Rayereha & Batla Appam", type: "Island Specialties", desc: "Fiery red tuna curry paired with steamed sweet rice and coconut cakes." },
      { name: "Coconut Jaggery & Halwa", type: "Sweet", desc: "Organic palm jaggery (Meera) tapped from fresh coconut sap." }
    ],
    clothing: [
      { name: "Kachi & Thattam", desc: "Traditional black or colorful wrap skirt with silver borders worn by women with an embroidered head veil (Thattam)." },
      { name: "Lungi & White Cotton Shirt", desc: "Comfortable breathable attire worn by island men." }
    ],
    crafts: [
      { name: "Coir & Coconut Husk Craft", desc: "World-renowned golden coir ropes, door mats, and fish nets spun from coconut fibers." },
      { name: "Minicoy Boat Modeling (Jahadhoni)", desc: "Intricately carved miniature traditional race boats crafted by master carpenters." },
      { name: "Tortoiseshell & Coral Craft", desc: "Traditional decorative showpieces crafted adhering to strict marine conservation laws." }
    ],
    heritage: [
      { name: "Agatti & Bangaram Lagoons", desc: "Pristine bioluminescent coral atolls renowned worldwide for scuba diving and marine biodiversity." },
      { name: "Minicoy Lighthouse", desc: "Historic 1885 British-built 300-foot lighthouse offering 360-degree panoramic views of the atoll." },
      { name: "Ujra Mosque (Kavaratti)", desc: "17th-century wooden mosque famed for intricate floral ceiling carvings crafted from driftwood." }
    ],
    famousPlaces: ["Agatti Island", "Bangaram Atoll", "Kavaratti", "Minicoy Island", "Kadmat Island", "Kalpeni Lagoon"],
    didYouKnow: [
      "Lakshadweep translates literally from Sanskrit and Malayalam to 'One Hundred Thousand Islands'.",
      "Minicoy Island has its own distinct language (Mahl) and matriarchal social structure closely related to the Maldives."
    ],
    keywords: ["lakshadweep", "kavaratti", "agatti", "bangaram", "minicoy", "tuna", "kolkali", "lava dance", "coral atoll", "scuba diving"],
    page: "uts/lakshadweep.html"
  },

  {
    id: "puducherry",
    svgId: "IN-PY",
    name: "Puducherry",
    type: "Union Territory",
    capital: "Puducherry",
    region: "South India",
    tagline: "The French Riviera of the East & Spiritual Haven",
    description: "A charming coastal enclave where French colonial heritage harmoniously blends with Tamil culture, Puducherry is celebrated for the mustard-yellow villas of White Town, the spiritual tranquility of Sri Aurobindo Ashram, the experimental township of Auroville, and the scenic Promenade Beach.",
    languages: ["Tamil", "French", "English", "Telugu", "Malayalam"],
    formation: "1 November 1954",
    heroImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
    festivals: [
      { name: "Bastille Day (14th July)", desc: "Commemoration of the French National Day with military parades, tricolor flags, and cultural balls." },
      { name: "International Yoga Festival", desc: "Annual gathering in January drawing yoga masters and practitioners from across the globe." },
      { name: "Villianur Temple Car Festival", desc: "Grand 10-day Chariot festival of Sri Gokilambal Thirukameshwara Temple." },
      { name: "Pondicherry Heritage Festival", desc: "Celebration of the town's unique Franco-Tamil architectural and culinary legacy." }
    ],
    dance: [
      { name: "Garadi Dance", type: "Mythological Folk Dance", desc: "Ancient victory dance originating from the Ramayana, performed by men wearing ten iron rings on each leg that chime like bells." },
      { name: "Bharatanatyam & Contemporary Dance", type: "Classical Dance", desc: "Nurtured deeply at Auroville and Sri Aurobindo cultural centers." }
    ],
    music: [
      { name: "Carnatic Concerts & French Chansons", desc: "Unique confluence of classical South Indian ragas and European acoustic performances." }
    ],
    food: [
      { name: "Franco-Tamil Fusion Cuisine", type: "Heritage Cooking", desc: "Delightful blend of French techniques with Tamil spices, such as Creole Fish Curry (Poisson à la Créole)." },
      { name: "Baguettes, Croissants & Quiche", type: "Bakery", desc: "Authentic French bakery items served with rich café au lait in colonial heritage cafés." },
      { name: "Prawn Balchao & Kadugu Yera", type: "Seafood", desc: "Prawns cooked in mustard paste, coconut milk, and aromatic curry leaves." }
    ],
    clothing: [
      { name: "Linen Chic & Traditional Kanjeevaram", desc: "Breezy French linen shirts and pastel dresses paired with traditional silk sarees." },
      { name: "French Kepi Hats", desc: "Iconic red-and-blue cylindrical caps worn by local Puducherry police officers." }
    ],
    crafts: [
      { name: "Auroville Handmade Paper & Incense", desc: "World-famous artisanal cotton rag paper, natural incense, and organic cosmetics." },
      { name: "Puducherry Terracotta Figurines", desc: "GI-tagged giant terracotta horses and decorative lamps crafted in Villianur." },
      { name: "Handmade Ceramic Stoneware", desc: "Contemporary glazed tableware and studio pottery crafted by Auroville potters." }
    ],
    heritage: [
      { name: "Auroville & Matrimandir", desc: "Universal experimental township founded by Mirra Alfassa ('The Mother'), featuring the golden sphere Matrimandir." },
      { name: "White Town (French Quarter)", desc: "Charming grid-patterned neighborhood of mustard-yellow colonial mansions, arched gates, and bougainvillea vines." },
      { name: "Sri Aurobindo Ashram", desc: "Renowned spiritual community founded in 1926 by philosopher Sri Aurobindo and The Mother." },
      { name: "Promenade (Rock) Beach", desc: "1.5 km scenic beachfront esplanade with statues of Mahatma Gandhi and Dupleix." }
    ],
    famousPlaces: ["Auroville (Matrimandir)", "White Town", "Promenade Beach", "Sri Aurobindo Ashram", "Paradise Beach", "Chunnambar Boat House"],
    didYouKnow: [
      "Puducherry was under French rule for nearly 300 years until 1954, and many residents still hold French citizenship.",
      "The Matrimandir in Auroville is covered with 1,414 gold-plated stainless steel discs and contains the world's largest optically perfect glass globe."
    ],
    keywords: ["puducherry", "pondicherry", "auroville", "white town", "matrimandir", "french quarter", "promenade beach", "garadi dance", "creole", "aurobindo"],
    page: "uts/puducherry.html"
  }
];

// Provide helper lookups
if (typeof window !== 'undefined') {
  window.BHARAT_DATA = BHARAT_DATA;
}

if (typeof module !== 'undefined') {
  module.exports = { BHARAT_DATA };
}
