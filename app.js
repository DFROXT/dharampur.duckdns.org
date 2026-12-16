const PLACES = [
  {
    id: "wilson-hills",
    name: "Wilson Hills",
    area: "Dharampur Taluka, Valsad",
    distance: "27 km from Dharampur",
    timing: "Open 24 hrs (Sunrise–Sunset best)",
    fee: "Free",
    duration: "3–4 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "oneday"],
    badge: "Hill Station",
    images: ["images/hilltop.jpg", "images/hero-hills.jpg"],
    desc: "Perched at ~750 m (~2,500 ft) in the forested Sahyadri range, Wilson Hills is one of the rare hill stations in India where you can glimpse the distant Arabian Sea on a clear day.",
    highlights: [
      "Marble Chhatri Point — iconic marble dome monument",
      "Sunrise, Sunset, Ozone Valley & Steep Valley viewpoints",
      "Thick monsoon fog and lush green valleys"
    ],
    mapQuery: "Wilson Hills Dharampur Valsad Gujarat"
  },
  {
    id: "lady-wilson-museum",
    name: "Lady Wilson Museum",
    area: "Dharampur Town, Valsad",
    distance: "In Dharampur Town",
    timing: "10:30 AM – 5:00 PM",
    fee: "₹1 – ₹10 approx.",
    duration: "1.5–2 hrs",
    season: "All Year",
    categories: ["heritage", "oneday"],
    badge: "Est. 1928",
    images: ["images/heritage.jpg"],
    desc: "Established in January 1928 by Maharana Vijayadevji, this historic museum preserves South Gujarat tribal culture, royal collectibles, and natural history specimens.",
    highlights: [
      "Massive 42-foot-long Blue Whale skeleton exhibit",
      "Tribal & Adivasi ornaments, tools, and crafts",
      "Coins, arms & armor, carvings & Shrimad Rajchandraji gallery"
    ],
    mapQuery: "Lady Wilson Museum Dharampur Valsad Gujarat"
  },
  {
    id: "shrimad-rajchandra-ashram",
    name: "Shrimad Rajchandra Ashram",
    area: "Shrimad Rajchandra Marg, Dharampur",
    distance: "3 km from Dharampur",
    timing: "Daytime (Check Ashram schedule)",
    fee: "Free",
    duration: "2–3 hrs",
    season: "All Year",
    categories: ["spiritual", "oneday"],
    badge: "Spiritual Landmark",
    images: ["images/real-raj-sabhagruh.jpg", "images/real-srmd-ashram.jpg", "images/spiritual.jpg"],
    desc: "International headquarters of SRMD set across a lush green hillock, famous for tranquil meditation spaces, architectural grandeur, and humanitarian service.",
    highlights: [
      "Raj Sabhagruh — 40-meter architectural landmark & meditation hall",
      "Peaceful hillside campus overlooking green valleys",
      "Yoga, satsangs & quiet reflection zones"
    ],
    mapQuery: "Shrimad Rajchandra Ashram Dharampur Valsad Gujarat"
  },
  {
    id: "tithal-beach",
    name: "Tithal Beach & Seaside Temples",
    area: "Valsad Coast, Gujarat",
    distance: "5 km from Valsad • 33 km from Dharampur",
    timing: "Open 24 hrs (Evenings best)",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Oct – Jun",
    categories: ["beaches", "spiritual", "oneday"],
    badge: "Black-Sand Coast",
    images: ["images/real-tithal.jpg", "images/real-tithal-sunset.jpg", "images/beaches.jpg"],
    desc: "Valsad's signature golden-black sand beach along the Arabian Sea, loved for breezy sunsets, coastal street food, and two peaceful seaside temples.",
    highlights: [
      "Intricately carved Swaminarayan Temple overlooking the sea",
      "Nearby Sai Baba Temple & coastal promenade",
      "Famous evening street snacks, camel & horse rides"
    ],
    mapQuery: "Tithal Beach Valsad Gujarat"
  },
  {
    id: "bilpudi-waterfalls",
    name: "Bilpudi Twin Waterfalls (Mavli Mata)",
    area: "Bilpudi, Dharampur",
    distance: "10–12 km from Dharampur",
    timing: "7:00 AM – 6:00 PM",
    fee: "Free",
    duration: "1.5–2 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "oneday", "hidden"],
    badge: "Twin Waterfall",
    images: ["images/waterfalls.jpg", "images/ghat-stream.jpg"],
    desc: "Twin cascading streams dropping into a rocky forest gorge near the local Mavli Mata shrine, offering raw monsoon beauty just outside Dharampur town.",
    highlights: [
      "Twin streams (also called Jhari / Jodiya Waterfall)",
      "Surrounded by dense green Sahyadri hills",
      "Easy half-day detour on the way to hills"
    ],
    mapQuery: "Bilpudi Waterfall Dharampur Valsad Gujarat"
  },
  {
    id: "parnera-hills",
    name: "Parnera Hill & Fort",
    area: "Parnera, near Valsad",
    distance: "8 km from Valsad",
    timing: "6:00 AM – 7:00 PM",
    fee: "Free",
    duration: "2–3 hrs",
    season: "All Year",
    categories: ["hills", "spiritual", "oneday"],
    badge: "Hill Fort & Trek",
    images: ["images/real-parnera-fort.jpg", "images/real-parnera-view.jpg"],
    desc: "A historic hilltop fort near Valsad offering a pleasant stone-step trek, ancient fortifications, revered temples, and sweeping views across Valsad city.",
    highlights: [
      "Family-friendly hilltop climb with scenic vistas",
      "Historic fort walls and hilltop shrines",
      "Panoramic view of Valsad and distant coastline"
    ],
    mapQuery: "Parnera Hill Valsad Gujarat"
  },
  {
    id: "district-science-centre",
    name: "District Science Centre",
    area: "Garden Road, Dharampur",
    distance: "In Dharampur (next to Museum)",
    timing: "10:00 AM – 5:30 PM",
    fee: "Nominal ticket (shows extra)",
    duration: "1.5–2 hrs",
    season: "All Year",
    categories: ["heritage", "oneday"],
    badge: "Est. 1984",
    images: ["images/science-centre.jpg"],
    desc: "Operating under the National Council of Science Museums (NCSM), featuring interactive galleries, a planetarium, 3D shows, and an outdoor Science Park.",
    highlights: [
      "Dedicated planetarium astronomy & 3D science shows",
      "Interactive popular science & perception galleries",
      "Lush outdoor Science Park with working models"
    ],
    mapQuery: "District Science Centre Dharampur Valsad Gujarat"
  },
  {
    id: "shankar-waterfall",
    name: "Shankar Waterfall (Shankar Dhod)",
    area: "Dharampur Ghat Belt",
    distance: "~20 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1–2 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden", "oneday"],
    badge: "Forest Cascade",
    images: ["images/ghat-stream.jpg", "images/waterfalls.jpg"],
    desc: "A scenic forest waterfall tucked along the winding tracks toward Wilson Hills that comes alive with roaring cascades during the rainy season.",
    highlights: [
      "Peaceful jungle trail and natural rock streams",
      "Easily combined with Wilson Hills ghat drive",
      "Quiet and uncommercialized nature spot"
    ],
    mapQuery: "Shankar Waterfall Dharampur Valsad Gujarat"
  },
  {
    id: "barumal-temple",
    name: "Barumal Mahadev Temple",
    area: "Dharampur – Wilson Hills Route",
    distance: "~14 km from Dharampur",
    timing: "6:00 AM – 8:00 PM",
    fee: "Free",
    duration: "45–60 mins",
    season: "All Year",
    categories: ["spiritual", "oneday"],
    badge: "Ancient Temple",
    images: ["images/shiva-temple.jpg"],
    desc: "A revered Lord Shiva temple nestled amid serene rural foothills along the route connecting Dharampur to Wilson Hills.",
    highlights: [
      "Calm spiritual stopover on the hill road",
      "Clean temple complex and walkthrough gallery",
      "Peaceful green surroundings"
    ],
    mapQuery: "Barumal Mahadev Temple Dharampur Valsad Gujarat"
  },
  {
    id: "pangarbari-vansda",
    name: "Vansda National Park & Pangarbari Forest",
    area: "Dharampur Foothills & Dang Border",
    distance: "~25–45 km from Dharampur",
    timing: "8:00 AM – 5:00 PM (Vansda)",
    fee: "Forest permit at gate",
    duration: "3–4 hrs",
    season: "Oct – Feb",
    categories: ["heritage", "hidden", "monsoon"],
    badge: "Wildlife & Forest",
    images: ["images/real-vansda.jpg", "images/real-vansda-2.jpg"],
    desc: "Protected Sahyadri forest corridors spanning Pangarbari near Wilson Hills, Vansda National Park, and Purna Sanctuary—rich in bamboo groves and birdlife.",
    highlights: [
      "Dense teak & bamboo forest drives",
      "Rich Western Ghats flora, fauna & birdwatching",
      "Tinasmal Three-States Viewpoint lies further south"
    ],
    mapQuery: "Vansda National Park Gujarat"
  },
  {
    id: "kaprada-waterfalls",
    name: "Kaprada Interior Waterfalls",
    area: "Kaprada Taluka, Valsad",
    distance: "~28–40 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "Half Day",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Cherrapunji of Gujarat",
    images: ["images/ghat-stream.jpg", "images/hero-hills.jpg"],
    desc: "Often called the Cherrapunji of Gujarat for heavy rainfall, Kaprada's deep forest pockets hide multi-tiered waterfalls and misty canopy roads.",
    highlights: [
      "Dense Sahyadri forest drives & stream crossings",
      "Untouched natural cascades for road-trippers",
      "Vibrant tribal countryside during rains"
    ],
    mapQuery: "Kaprada Valsad Gujarat"
  },
  {
    id: "chichozar-cascades",
    name: "Chichozar, Panch Pavli & Ghat Cascades",
    area: "Wilson Hills Ghat Roads, Dharampur",
    distance: "20–35 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Hidden Cascades",
    images: ["images/waterfalls.jpg"],
    desc: "Lesser-known seasonal waterfalls — including Chichozar, Panch Pavli, Khanda, Hanmatmal, Ganesh, and Khoba — tucked along the hill roads.",
    highlights: [
      "Favorite route for monsoon bike & car trips",
      "Raw offbeat scenery away from crowds",
      "Carry offline maps and drinking water"
    ],
    mapQuery: "Chichozar Waterfall Dharampur Valsad Gujarat"
  },
  {
    id: "nargol-beach",
    name: "Nargol Beach",
    area: "South Valsad Coast",
    distance: "~58 km from Valsad",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Oct – May",
    categories: ["beaches", "hidden"],
    badge: "Quiet Beach",
    images: ["images/beaches.jpg", "images/real-tithal-sunset.jpg"],
    desc: "A peaceful, uncrowded coastal village beach lined with dense Casuarina groves and swaying palm trees—ideal for quiet seaside walks.",
    highlights: [
      "Calm shoreline away from city crowds",
      "Shaded Casuarina and palm tree belt",
      "Pairs well with Udvada heritage visit"
    ],
    mapQuery: "Nargol Beach Valsad Gujarat"
  },
  {
    id: "udvada",
    name: "Udvada Atash Behram",
    area: "Udvada, Valsad District",
    distance: "~22 km south of Valsad",
    timing: "Daytime (Town open all day)",
    fee: "Free (Inner sanctum Parsis only)",
    duration: "1.5–2 hrs",
    season: "All Year",
    categories: ["spiritual", "heritage"],
    badge: "Global Heritage",
    images: ["images/heritage.jpg"],
    desc: "Spiritual capital of the Zoroastrian (Parsi) community, home to the world's oldest continually burning sacred fire and charming heritage lanes.",
    highlights: [
      "Historic Parsi colonial-era bungalows & quiet lanes",
      "Renowned for traditional Parsi cuisine & bakeries",
      "Note: Inner fire temple entry is restricted to Parsis"
    ],
    mapQuery: "Udvada Atash Behram Valsad Gujarat"
  },
  {
    id: "tadkeshwar-temple",
    name: "Tadkeshwar Mahadev Temple",
    area: "Valsad Town",
    distance: "In Valsad • 32 km from Dharampur",
    timing: "6:00 AM – 8:30 PM",
    fee: "Free",
    duration: "45 mins",
    season: "All Year",
    categories: ["spiritual", "oneday"],
    badge: "Historic Temple",
    images: ["images/shiva-temple.jpg", "images/spiritual.jpg"],
    desc: "One of Valsad's oldest and most revered Lord Shiva temples, admired for its open-sky architectural heritage and peaceful devotion.",
    highlights: [
      "Prominent spiritual landmark in Valsad city",
      "Easy to combine with Tithal Beach & Parnera Hill"
    ],
    mapQuery: "Tadkeshwar Mahadev Temple Valsad Gujarat"
  },
  {
    id: "don-hill-station",
    name: "Don Hill Station",
    area: "Dang District (Beyond Dharampur/Ahwa)",
    distance: "~75 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "Half / Full Day",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Offbeat Plateau",
    images: ["images/don-plateau.jpg", "images/hero-hills.jpg"],
    desc: "A remote, uncommercialized tableland hill station higher in the Dang forests—offering rugged valleys, cool mountain winds, and deep tranquility.",
    highlights: [
      "Sweeping valley viewpoints & plateau terrain",
      "Nearby Anjani / Pandava Caves",
      "Authentic tribal forest atmosphere"
    ],
    mapQuery: "Don Hill Station Dang Gujarat"
  },
  {
    id: "girmal-gira-falls",
    name: "Girmal & Gira Waterfalls",
    area: "Dang Forest Belt",
    distance: "~50–85 km from Dharampur",
    timing: "7:00 AM – 6:00 PM",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Jul – Nov",
    categories: ["waterfalls", "monsoon"],
    badge: "Mega Falls",
    images: ["images/waterfalls.jpg"],
    desc: "Two of South Gujarat's grandest waterfalls—Gira Falls near Waghai and the taller, less-crowded Girmal Waterfall plunging into a deep canyon.",
    highlights: [
      "Thunderous monsoon flow & misty cliffs",
      "Girmal offers a dramatic, quieter canyon view",
      "Great pairing with Vansda National Park"
    ],
    mapQuery: "Girmal Waterfall Dang Gujarat"
  },
  {
    id: "velvach-balram-dams",
    name: "Velvach & Balram Dams",
    area: "Dharampur – Valsad Countryside",
    distance: "~15–25 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1–2 hrs",
    season: "Aug – Jan",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Scenic Reservoir",
    images: ["images/dam-lake.jpg"],
    desc: "Calm countryside water reservoirs surrounded by rolling green Sahyadri hills—ideal for peaceful picnics and post-monsoon photography.",
    highlights: [
      "Serene lakeside views & cool breeze",
      "Scenic rural roads right after the rains"
    ],
    mapQuery: "Velvach Dam Valsad Gujarat"
  },
  {
    id: "saputara-hill-station",
    name: "Saputara Hill Station",
    area: "Dang District (Sahyadri Border)",
    distance: "~85 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free (Boating/Ropeway extra)",
    duration: "1–2 Days",
    season: "Jul – Feb",
    categories: ["hills", "monsoon"],
    badge: "Gujarat's Top Hill Station",
    images: ["images/hero-hills.jpg", "images/hilltop.jpg"],
    desc: "Gujarat's most famous plateau hill station nestled in the Dang Sahyadris, offering misty viewpoints, Saputara Lake boating, ropeway rides, and tribal heritage.",
    highlights: [
      "Sunset Point, Sunrise Point & Table Point plateau views",
      "Saputara Lake boating & cable car ropeway",
      "Step Garden, Rose Garden & Tribal Museum"
    ],
    mapQuery: "Saputara Hill Station Gujarat"
  },
  {
    id: "daman-beaches-fort",
    name: "Daman (Jampore & Moti Daman Fort)",
    area: "Daman (UT)",
    distance: "~45 km from Dharampur",
    timing: "Open 24 hrs (Fort 8 AM – 6 PM)",
    fee: "Free",
    duration: "Half – Full Day",
    season: "Oct – Mar",
    categories: ["beaches", "heritage", "oneday"],
    badge: "Coastal Heritage",
    images: ["images/beaches.jpg", "images/real-tithal-sunset.jpg"],
    desc: "A quick coastal getaway from Dharampur featuring Portuguese-era forts, lighthouse views, and wide sandy shores at Jampore and Devka beaches.",
    highlights: [
      "Moti Daman Fort, Lighthouse & Bom Jesus Church",
      "Jampore Beach — calm waters & camel/horse rides",
      "Devka Beach & coastal promenade"
    ],
    mapQuery: "Moti Daman Fort Jampore Beach Daman"
  },
  {
    id: "unai-mata-hot-springs",
    name: "Unai Mata Temple & Hot Springs",
    area: "Unai, Navsari District",
    distance: "~50 km from Dharampur",
    timing: "6:00 AM – 8:00 PM",
    fee: "Free",
    duration: "1.5–2 hrs",
    season: "All Year (Best in Winter)",
    categories: ["spiritual", "oneday"],
    badge: "Natural Hot Springs",
    images: ["images/spiritual.jpg", "images/shiva-temple.jpg"],
    desc: "Sacred temple dedicated to Goddess Unai Mata, famous for its natural geothermal hot water springs believed to have healing properties.",
    highlights: [
      "Natural hot water kunds right beside the temple",
      "Rich mythological connection to Lord Rama",
      "Easy stopover en route to Vansda & Saputara"
    ],
    mapQuery: "Unai Mata Temple Navsari Gujarat"
  },
  {
    id: "waghai-botanical-garden",
    name: "Waghai Botanical Garden",
    area: "Waghai, Dang District",
    distance: "~55 km from Dharampur",
    timing: "8:00 AM – 6:00 PM",
    fee: "₹20 – ₹30 approx.",
    duration: "1.5–2 hrs",
    season: "Jul – Feb",
    categories: ["hidden", "monsoon", "oneday"],
    badge: "1,400+ Plant Species",
    images: ["images/real-vansda.jpg", "images/real-vansda-2.jpg"],
    desc: "Spread over 24 hectares near Vansda National Park, this lush botanical garden showcases rare medicinal plants, bamboo groves, orchids, and forest trails.",
    highlights: [
      "Over 1,400 varieties of indigenous & exotic flora",
      "Dedicated bamboo, cactus, and medicinal plant zones",
      "Peaceful shaded walking paths"
    ],
    mapQuery: "Waghai Botanical Garden Dang Gujarat"
  },
  {
    id: "madhuban-dam",
    name: "Madhuban Dam (Daman Ganga)",
    area: "Silvassa / Valsad Border",
    distance: "~40 km from Dharampur",
    timing: "9:00 AM – 6:00 PM",
    fee: "Free",
    duration: "1.5–2 hrs",
    season: "Jul – Jan",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Mega Reservoir",
    images: ["images/dam-lake.jpg", "images/ghat-stream.jpg"],
    desc: "Massive earthen-and-masonry dam built across the Daman Ganga river, surrounded by forested hills and breathtaking spillway views during monsoon.",
    highlights: [
      "Dramatic monsoon overflow & panoramic reservoir views",
      "Quiet lakeside picnic spots near Silvassa border",
      "Lush green hills all around"
    ],
    mapQuery: "Madhuban Dam Daman Ganga"
  },
  {
    id: "padamdungari-eco-camp",
    name: "Padamdungari Eco-Tourism Camp",
    area: "Vyara – Tapi Forest Belt",
    distance: "~60 km from Dharampur",
    timing: "Daytime / Overnight Camp",
    fee: "Entry nominal (Tents extra)",
    duration: "Half Day – Overnight",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Forest Eco-Camp",
    images: ["images/real-vansda-2.jpg", "images/hilltop.jpg"],
    desc: "Nestled along the Ambika river in dense Sahyadri forest, Padamdungari offers riverside nature trails, tribal cuisine, and serene eco-camping.",
    highlights: [
      "Riverside forest trekking & birdwatching",
      "Authentic local Adivasi food & eco-tents",
      "Unspoiled green valley far from city crowds"
    ],
    mapQuery: "Padamdungari Eco Tourism Gujarat"
  },
  {
    id: "barpuda-waterfall",
    name: "Barpuda Waterfall",
    area: "Kaprada – Dharampur Border",
    distance: "~32 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Hidden Trek Cascade",
    images: ["images/waterfalls.jpg", "images/ghat-stream.jpg"],
    desc: "A lesser-known monsoon cascade tucked deep inside the green Kaprada-Dharampur forest belt, reached via a scenic village and forest trail.",
    highlights: [
      "Untouched jungle waterfall away from tourist crowds",
      "Short scenic trek through tribal hamlets & streams",
      "Best experienced at peak monsoon"
    ],
    mapQuery: "Barpuda Waterfall Kaprada Valsad Gujarat"
  },
  {
    id: "koshmal-anjani-waterfalls",
    name: "Koshmal & Anjani Waterfalls",
    area: "Dang Forest Interior",
    distance: "~75 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free (Local guide recommended)",
    duration: "3–4 hrs",
    season: "Jul – Nov",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Deep Forest Gems",
    images: ["images/ghat-stream.jpg", "images/waterfalls.jpg"],
    desc: "Twin offbeat waterfalls hidden deep inside the Dang forests, requiring an off-road trail walk through dense bamboo and teak canopy.",
    highlights: [
      "Raw, untouched Sahyadri forest cascades",
      "30-minute nature trail walk through Dang hills",
      "Crystal-clear post-monsoon pools"
    ],
    mapQuery: "Koshmal Waterfall Dang Gujarat"
  },
  {
    id: "bhav-bhaveshwar-mahadev",
    name: "Shri Bhav Bhaveshwar Mahadev",
    area: "Barumal, Dharampur Taluka",
    distance: "~12 km from Dharampur",
    timing: "6:00 AM – 8:00 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["spiritual", "oneday"],
    badge: "Valley Shrine",
    images: ["images/shiva-temple.jpg", "images/spiritual.jpg"],
    desc: "Ancient and deeply revered Shiva temple set in a peaceful valley near Barumal, surrounded by green hills and close to Bilpudi waterfalls.",
    highlights: [
      "Serene valley setting ideal for quiet darshan",
      "Easy combo stop with Bilpudi Twin Waterfalls",
      "Vibrant Shravan month celebrations"
    ],
    mapQuery: "Bhav Bhaveshwar Mahadev Temple Barumal Valsad"
  },
  {
    id: "dharampur-jain-tirth",
    name: "Shri Dharampur Tirth (Jain Mandir)",
    area: "Dharampur Town, Valsad",
    distance: "In Dharampur Town",
    timing: "6:00 AM – 8:00 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["spiritual", "heritage", "oneday"],
    badge: "Architectural Marvel",
    images: ["images/spiritual.jpg", "images/heritage.jpg"],
    desc: "A tranquil Jain temple in the heart of Dharampur known for its intricate marble carvings, peaceful courtyards, and spiritual ambiance.",
    highlights: [
      "Finely carved marble pillars and sanctum",
      "Calm, meditative atmosphere right in town",
      "Walking distance from Lady Wilson Museum"
    ],
    mapQuery: "Dharampur Jain Tirth Valsad Gujarat"
  },
  {
    id: "moti-korval-forest",
    name: "Moti Korval Forest & Trek",
    area: "Kaprada – Dharampur Range",
    distance: "~28 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Canopy Trek",
    images: ["images/real-vansda.jpg", "images/hilltop.jpg"],
    desc: "Dense forest pocket in the Kaprada-Dharampur range famous for misty ridge walks, micro-waterfalls, and rich Sahyadri biodiversity.",
    highlights: [
      "Thick teak and bamboo forest canopy",
      "Seasonal streams & hidden viewpoints",
      "Great for monsoon trekking & photography"
    ],
    mapQuery: "Moti Korval Kaprada Valsad Gujarat"
  },
  {
    id: "purna-wildlife-sanctuary",
    name: "Purna Wildlife Sanctuary",
    area: "Dang District",
    distance: "~70 km from Dharampur",
    timing: "6:00 AM – 5:00 PM",
    fee: "Entry permit required",
    duration: "3–4 hrs",
    season: "Oct – Mar",
    categories: ["hidden", "oneday"],
    badge: "Protected Forest",
    images: ["images/real-vansda-2.jpg", "images/real-vansda.jpg"],
    desc: "Part of the Western Ghats, Purna Sanctuary is home to dense bamboo forests, barking deer, giant squirrels, and the roaring Girmal Waterfall.",
    highlights: [
      "Dense bamboo & moist deciduous forest drives",
      "Rich birdwatching & wildlife spotting",
      "Includes Girmal Waterfall & Mahal campsite"
    ],
    mapQuery: "Purna Wildlife Sanctuary Dang Gujarat"
  },
  {
    id: "mahal-eco-campsite",
    name: "Mahal Eco-Tourism Campsite",
    area: "Mahal, Dang Forest",
    distance: "~72 km from Dharampur",
    timing: "Daytime / Overnight",
    fee: "Nominal entry (Tents extra)",
    duration: "Half Day – Overnight",
    season: "Aug – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Riverside Forest Camp",
    images: ["images/ghat-stream.jpg", "images/real-vansda-2.jpg"],
    desc: "Set on the banks of the Purna River inside deep Dang forest, Mahal offers riverside tents, hanging bridges, and starry jungle nights.",
    highlights: [
      "Purna River flowing right beside the camp",
      "Forest trails & tribal cultural evenings",
      "Gateway to Girmal Waterfall"
    ],
    mapQuery: "Mahal Eco Tourism Campsite Dang Gujarat"
  },
  {
    id: "dandi-beach-memorial",
    name: "Dandi Beach & Salt Satyagraha Memorial",
    area: "Dandi, Navsari District",
    distance: "~58 km from Dharampur",
    timing: "9:00 AM – 6:00 PM (Beach 24 hrs)",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "heritage", "oneday"],
    badge: "Historic Landmark",
    images: ["images/real-tithal.jpg", "images/beaches.jpg"],
    desc: "The historic coastal site of Mahatma Gandhi's 1930 Salt March, featuring a grand modern memorial museum, sculptures, and a quiet Arabian Sea beach.",
    highlights: [
      "National Salt Satyagraha Memorial & crystal tower",
      "Life-size bronze sculptures of the Dandi March",
      "Peaceful, clean shoreline for sunset walks"
    ],
    mapQuery: "National Salt Satyagraha Memorial Dandi Navsari"
  },
  {
    id: "umbergaon-beach",
    name: "Umbergaon Beach & Coast",
    area: "Umbergaon, Valsad District",
    distance: "~68 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "oneday"],
    badge: "Quiet Coastal Town",
    images: ["images/real-tithal-sunset.jpg", "images/beaches.jpg"],
    desc: "A serene, less-crowded beach town on the southern tip of Valsad, famous for golden sunsets, coastal breezes, and nearby Vrindavan Studio.",
    highlights: [
      "Wide, peaceful shoreline with minimal crowd",
      "Scenic sunset views over the Arabian Sea",
      "Close to Nargol & Sanjan coastal belt"
    ],
    mapQuery: "Umbergaon Beach Valsad Gujarat"
  },
  {
    id: "vanganga-lake-garden",
    name: "Vanganga Lake Garden",
    area: "Dadra & Nagar Haveli (Silvassa)",
    distance: "~42 km from Dharampur",
    timing: "9:00 AM – 7:00 PM",
    fee: "₹20 approx.",
    duration: "1.5–2 hrs",
    season: "All Year",
    categories: ["hidden", "oneday"],
    badge: "Island Garden",
    images: ["images/dam-lake.jpg", "images/real-vansda.jpg"],
    desc: "A picturesque lake garden in Dadra featuring Japanese-style wooden bridges, island pavilions, paddle boating, and manicured lawns.",
    highlights: [
      "Charming wooden bridges connecting lake islands",
      "Paddle boating & family picnic lawns",
      "Popular Bollywood filming spot"
    ],
    mapQuery: "Vanganga Lake Garden Dadra Silvassa"
  },
  {
    id: "dudhani-lake-silvassa",
    name: "Dudhani Lake & Water Sports",
    area: "Dudhani, Silvassa",
    distance: "~52 km from Dharampur",
    timing: "9:00 AM – 6:00 PM",
    fee: "Free (Boating extra)",
    duration: "2–3 hrs",
    season: "Jul – Feb",
    categories: ["waterfalls", "monsoon", "oneday"],
    badge: "Mini Kashmir of DNH",
    images: ["images/dam-lake.jpg", "images/hero-hills.jpg"],
    desc: "The expansive backwaters of Madhuban Dam surrounded by rolling green hills, offering shikara rides, speedboats, and jet-skiing.",
    highlights: [
      "Shikara & speedboat rides across vast backwaters",
      "Hilltop viewpoints overlooking the reservoir",
      "Great weekend picnic destination"
    ],
    mapQuery: "Dudhani Lake Silvassa"
  },
  {
    id: "nakshatra-van-silvassa",
    name: "Nakshatra Van & Butterfly Park",
    area: "Khanvel / Silvassa",
    distance: "~46 km from Dharampur",
    timing: "9:00 AM – 6:00 PM",
    fee: "₹20 approx.",
    duration: "1.5 hrs",
    season: "All Year",
    categories: ["hidden", "oneday"],
    badge: "Eco Park",
    images: ["images/real-vansda.jpg", "images/real-vansda-2.jpg"],
    desc: "A themed botanical and eco-park designed around astrological Nakshatra trees, paired with a colorful butterfly garden and riverfront paths.",
    highlights: [
      "27 Nakshatra-themed medicinal & sacred trees",
      "Vibrant butterfly conservatory & nature trails",
      "Easy to pair with Vanganga & Dudhani"
    ],
    mapQuery: "Nakshatra Van Silvassa"
  },
  {
    id: "sanjan-stambh",
    name: "Sanjan Stambh (Parsi Memorial)",
    area: "Sanjan, Valsad District",
    distance: "~65 km from Dharampur",
    timing: "8:00 AM – 6:00 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["heritage", "oneday"],
    badge: "Historic Pillar",
    images: ["images/heritage.jpg"],
    desc: "A 50-foot granite memorial column marking the historic landing of Zoroastrian Parsis in India in 936 AD, symbolizing harmony and heritage.",
    highlights: [
      "50-foot granite pillar with eternal flame motif",
      "Key Parsi heritage landmark in South Gujarat",
      "Easy stop near Umbergaon & Nargol"
    ],
    mapQuery: "Sanjan Stambh Valsad Gujarat"
  },
  {
    id: "tithal-swaminarayan-temple",
    name: "BAPS Swaminarayan Temple, Tithal",
    area: "Tithal Coast, Valsad",
    distance: "~30 km from Dharampur",
    timing: "6:00 AM – 8:30 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["spiritual", "beaches", "oneday"],
    badge: "Seaside Mandir",
    images: ["images/spiritual.jpg", "images/real-tithal.jpg"],
    desc: "Magnificent carved stone Swaminarayan temple right on the Tithal seafront, offering cool ocean breezes alongside peaceful darshan.",
    highlights: [
      "Intricate pink-stone architecture facing the Arabian Sea",
      "Serene sunset views from the temple complex",
      "Walking distance from Tithal Beach"
    ],
    mapQuery: "BAPS Swaminarayan Temple Tithal Valsad"
  },
  {
    id: "tithal-sai-baba-temple",
    name: "Shirdi Sai Baba Temple, Tithal",
    area: "Tithal Beach Road, Valsad",
    distance: "~30 km from Dharampur",
    timing: "5:30 AM – 9:30 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["spiritual", "beaches", "oneday"],
    badge: "Coastal Shrine",
    images: ["images/spiritual.jpg", "images/real-tithal-sunset.jpg"],
    desc: "A famous coastal Sai Baba shrine near Tithal Beach, attracting devotees from across South Gujarat for its calm atmosphere and seaside setting.",
    highlights: [
      "Peaceful darshan just steps from the beach",
      "Vibrant Thursday & festival aartis",
      "Great evening stop with Tithal promenade"
    ],
    mapQuery: "Sai Baba Temple Tithal Valsad"
  },
  {
    id: "dharampur-rajwada",
    name: "Dharampur Rajwada (Rajah's Palace)",
    area: "Dharampur Town, Valsad",
    distance: "In Dharampur Town",
    timing: "Exterior view anytime",
    fee: "Free",
    duration: "30–45 mins",
    season: "All Year",
    categories: ["heritage", "oneday"],
    badge: "Royal Heritage",
    images: ["images/heritage.jpg"],
    desc: "Historic royal palace complex of the erstwhile Dharampur Princely State, reflecting classic colonial-Indian architecture and royal history.",
    highlights: [
      "Heritage facade of the former Dharampur State",
      "Located right in the heart of Dharampur town",
      "Pairs well with Lady Wilson Museum"
    ],
    mapQuery: "Dharampur Palace Valsad Gujarat"
  },
  {
    id: "somnath-mahadev-bilimora",
    name: "Somnath Mahadev Temple, Bilimora",
    area: "Bilimora, Navsari District",
    distance: "~38 km from Dharampur",
    timing: "6:00 AM – 8:30 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["spiritual", "oneday"],
    badge: "Ancient Shiva Shrine",
    images: ["images/shiva-temple.jpg", "images/spiritual.jpg"],
    desc: "One of South Gujarat's most revered Shiva temples on the banks of the Ambica River, famous for its grand Shravan fair and peaceful ghats.",
    highlights: [
      "Sacred Shiva lingam & riverside temple complex",
      "Massive annual Shravan Mela",
      "Serene Ambica riverfront nearby"
    ],
    mapQuery: "Somnath Mahadev Temple Bilimora Gujarat"
  },
  {
    id: "khatalwada-beach",
    name: "Khatalwada Beach",
    area: "Khatalwada, Valsad Coast",
    distance: "~62 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "1.5–2 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "hidden"],
    badge: "Untouched Coast",
    images: ["images/beaches.jpg", "images/real-tithal-sunset.jpg"],
    desc: "A quiet, unspoiled stretch of Arabian Sea coastline near Nargol and Sanjan, ideal for peaceful walks away from commercial beaches.",
    highlights: [
      "Clean, secluded sandy shoreline",
      "Golden hour views & fishing boats",
      "Close to Nargol & Sanjan Stambh"
    ],
    mapQuery: "Khatalwada Beach Valsad Gujarat"
  },
  {
    id: "ahwa-dang-town",
    name: "Ahwa (Dang Tribal HQ)",
    area: "Ahwa, Dang District",
    distance: "~68 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Jul – Feb",
    categories: ["hills", "heritage", "oneday"],
    badge: "Heart of Dang",
    images: ["images/hero-hills.jpg", "images/don-plateau.jpg"],
    desc: "The scenic hill headquarters of Dang district, famous for its vibrant Dangi Darbar tribal festival, misty roads, and gateway access to Don & Girmal.",
    highlights: [
      "Authentic Dangi tribal markets & handicrafts",
      "Cool plateau climate surrounded by forest",
      "Base hub for Don Hill Station & Shabari Dham"
    ],
    mapQuery: "Ahwa Dang Gujarat"
  },
  {
    id: "shabari-dham-dang",
    name: "Shabari Dham & Pampa Sarovar",
    area: "Subir, Dang District",
    distance: "~95 km from Dharampur",
    timing: "6:00 AM – 7:00 PM",
    fee: "Free",
    duration: "2 hrs",
    season: "All Year",
    categories: ["spiritual", "hills"],
    badge: "Ramayana Heritage",
    images: ["images/spiritual.jpg", "images/hero-hills.jpg"],
    desc: "Revered hilltop temple at Chamak Dungar in Dang where Shabari is believed to have offered berries to Lord Rama, paired with scenic Pampa Sarovar.",
    highlights: [
      "Panoramic 360-degree views of Dang hills",
      "Pampa Sarovar lake nestled in the forest below",
      "Peaceful spiritual hilltop atmosphere"
    ],
    mapQuery: "Shabari Dham Subir Dang Gujarat"
  },
  {
    id: "satmalia-deer-park",
    name: "Satmalia Deer Park",
    area: "Khanvel Road, Silvassa",
    distance: "~48 km from Dharampur",
    timing: "9:00 AM – 5:00 PM (Closed Mon)",
    fee: "₹20 – ₹50 approx.",
    duration: "1.5 hrs",
    season: "Oct – Mar",
    categories: ["hidden", "oneday"],
    badge: "Wildlife Sanctuary",
    images: ["images/real-vansda.jpg", "images/real-vansda-2.jpg"],
    desc: "A lush forest sanctuary near Khanvel where spotted deer, blackbucks, sambar, and peacocks roam freely in their natural habitat.",
    highlights: [
      "Watchtower views of Madhuban Dam backwaters",
      "Spotting chital, blackbuck & nilgai in open forest",
      "Great family nature stop near Silvassa"
    ],
    mapQuery: "Satmalia Deer Park Silvassa"
  },
  {
    id: "vasona-lion-safari",
    name: "Vasona Lion Safari",
    area: "Vasona, Silvassa",
    distance: "~44 km from Dharampur",
    timing: "9:00 AM – 5:00 PM (Closed Mon)",
    fee: "₹50 – ₹100 approx.",
    duration: "1–1.5 hrs",
    season: "Oct – Mar",
    categories: ["hidden", "oneday"],
    badge: "Gir Lion Reserve",
    images: ["images/real-vansda-2.jpg", "images/real-vansda.jpg"],
    desc: "A 20-hectare forested wildlife park in Silvassa offering guided bus safaris to spot Asiatic lions in a natural woodland setting.",
    highlights: [
      "Guided safari ride through lion habitat",
      "Part of Dadra & Nagar Haveli wildlife circuit",
      "Easy to combine with Satmalia Deer Park"
    ],
    mapQuery: "Vasona Lion Safari Silvassa"
  },
  {
    id: "hirwa-van-garden",
    name: "Hirwa Van Garden",
    area: "Piparia, Silvassa",
    distance: "~40 km from Dharampur",
    timing: "9:00 AM – 7:00 PM",
    fee: "₹20 approx.",
    duration: "1 hr",
    season: "All Year",
    categories: ["hidden", "oneday"],
    badge: "Waterfall Garden",
    images: ["images/waterfalls.jpg", "images/dam-lake.jpg"],
    desc: "A lush green garden in Silvassa featuring cascading artificial waterfalls, stone arches, flowerbeds, and shaded family picnic spots.",
    highlights: [
      "Refreshing man-made waterfalls & misty walkways",
      "Well-maintained lawns & kids play areas",
      "Popular stop on the Silvassa day-trip route"
    ],
    mapQuery: "Hirwa Van Garden Silvassa"
  },
  {
    id: "devka-beach-daman",
    name: "Devka Beach & Amusement Park",
    area: "Nani Daman",
    distance: "~43 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "1.5–2 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "oneday"],
    badge: "Rocky Seafront",
    images: ["images/real-tithal.jpg", "images/beaches.jpg"],
    desc: "Nani Daman's iconic rocky-and-sandy seafront promenade lined with fountains, food stalls, and breezy sunset viewpoints.",
    highlights: [
      "Scenic coastal promenade & musical fountain",
      "Lively evening street food & sea breeze",
      "Pairs with Moti Daman Fort & Jampore Beach"
    ],
    mapQuery: "Devka Beach Daman"
  },
  {
    id: "st-jerome-fort-daman",
    name: "St. Jerome Fort (Nani Daman)",
    area: "Nani Daman",
    distance: "~44 km from Dharampur",
    timing: "8:00 AM – 6:00 PM",
    fee: "Free",
    duration: "1 hr",
    season: "Oct – Mar",
    categories: ["heritage", "oneday"],
    badge: "Portuguese Fort",
    images: ["images/real-parnera-fort.jpg", "images/heritage.jpg"],
    desc: "17th-century Portuguese fort overlooking the Daman Ganga river mouth, featuring massive stone gateways, ramparts, and the Church of Our Lady of the Sea.",
    highlights: [
      "Historic Portuguese bastions & riverfront views",
      "Church of Our Lady of the Sea inside the fort",
      "Great photography spot at golden hour"
    ],
    mapQuery: "St Jerome Fort Nani Daman"
  },
  {
    id: "gandevi-heritage-town",
    name: "Gandevi Heritage & Ambica Riverfront",
    area: "Gandevi, Navsari District",
    distance: "~36 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "All Year",
    categories: ["heritage", "hidden", "oneday"],
    badge: "Orchard Belt",
    images: ["images/heritage.jpg", "images/ghat-stream.jpg"],
    desc: "A charming heritage town famous for Alphonso mango & chikoo orchards, historic wooden havelis, and peaceful Ambica riverbanks.",
    highlights: [
      "Lush mango & chikoo orchards in summer/monsoon",
      "Traditional South Gujarat wooden architecture",
      "Close to Bilimora & Somnath Mahadev"
    ],
    mapQuery: "Gandevi Navsari Gujarat"
  },
  {
    id: "pangarbari-eco-trail",
    name: "Pangarbari Forest & Eco Trail",
    area: "Dharampur – Vansda Border",
    distance: "~22 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Forest Trail",
    images: ["images/real-vansda.jpg", "images/hilltop.jpg"],
    desc: "Lush green forest corridor between Dharampur and Vansda, known for peaceful canopy drives, birdwatching, and seasonal monsoon streams.",
    highlights: [
      "Dense teak & bamboo woodland",
      "Quiet nature walks away from traffic",
      "Rich birdlife in winter & monsoon"
    ],
    mapQuery: "Pangarbari Dharampur Valsad Gujarat"
  },
  {
    id: "malan-river-dam",
    name: "Malan River Check Dam",
    area: "Dharampur Countryside",
    distance: "~14 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1–1.5 hrs",
    season: "Aug – Jan",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Rural Reservoir",
    images: ["images/dam-lake.jpg", "images/ghat-stream.jpg"],
    desc: "Scenic countryside check dam surrounded by green paddy fields and low Sahyadri hills, ideal for peaceful evening picnics.",
    highlights: [
      "Calm overflowing weir during monsoon",
      "Sunset reflections on still water",
      "Easy short drive from Dharampur"
    ],
    mapQuery: "Dharampur Valsad Check Dam Gujarat"
  },
  {
    id: "sidhumber-temple-dharampur",
    name: "Sidhumber Mahadev & Forest",
    area: "Sidhumber, Dharampur",
    distance: "~16 km from Dharampur",
    timing: "6:00 AM – 7:00 PM",
    fee: "Free",
    duration: "1–1.5 hrs",
    season: "All Year",
    categories: ["spiritual", "hidden"],
    badge: "Village Shrine",
    images: ["images/shiva-temple.jpg", "images/spiritual.jpg"],
    desc: "A quiet rural Shiva shrine nestled amidst green fields and hills in Dharampur taluka, offering a serene spiritual retreat.",
    highlights: [
      "Peaceful village temple atmosphere",
      "Surrounded by lush green countryside",
      "Traditional rural Gujarat vibes"
    ],
    mapQuery: "Sidhumber Dharampur Valsad Gujarat"
  },
  {
    id: "nana-pondha-river",
    name: "Nana Pondha & Par Riverfront",
    area: "Nana Pondha, Kaprada",
    distance: "~24 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1–2 hrs",
    season: "Jul – Feb",
    categories: ["waterfalls", "hidden", "oneday"],
    badge: "Riverfront",
    images: ["images/ghat-stream.jpg", "images/dam-lake.jpg"],
    desc: "Scenic riverbanks along the Par River near Nana Pondha, famous for rocky riverbeds, monsoon currents, and lush green ghats.",
    highlights: [
      "Rocky Par River bends & clear pools",
      "Gateway to Kaprada's interior waterfalls",
      "Great stop for monsoon photography"
    ],
    mapQuery: "Nana Pondha Kaprada Valsad Gujarat"
  },
  {
    id: "kumbhghat-viewpoint",
    name: "Kumbhghat Mountain Pass",
    area: "Kaprada – Nashik Ghat",
    distance: "~38 km from Dharampur",
    timing: "Open 24 hrs (Daylight best)",
    fee: "Free",
    duration: "1–2 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Misty Ghat",
    images: ["images/hero-hills.jpg", "images/hilltop.jpg"],
    desc: "Winding Sahyadri mountain pass on the Gujarat–Maharashtra border offering dramatic valley drops, low-hanging clouds, and roadside cascades.",
    highlights: [
      "Hairpin bends wrapped in monsoon fog",
      "Multiple seasonal roadside waterfalls",
      "Panoramic views of the Western Ghats"
    ],
    mapQuery: "Kumbhghat Kaprada Valsad Gujarat"
  },
  {
    id: "sutharpada-dam",
    name: "Sutharpada Scenic Bend",
    area: "Sutharpada, Kaprada",
    distance: "~30 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Aug – Jan",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "River U-Turn",
    images: ["images/ghat-stream.jpg", "images/waterfalls.jpg"],
    desc: "A striking natural U-turn of the local hill river carving through dark basalt rocks, surrounded by dense Kaprada greenery.",
    highlights: [
      "Dramatic river bend & rocky formations",
      "Quiet offbeat picnic spot",
      "Lush green hills on all sides"
    ],
    mapQuery: "Sutharpada Kaprada Valsad Gujarat"
  },
  {
    id: "atgam-rural-hills",
    name: "Atgam Hillocks & Countryside",
    area: "Atgam, Valsad",
    distance: "~18 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1–2 hrs",
    season: "Jul – Feb",
    categories: ["hills", "hidden"],
    badge: "Countryside",
    images: ["images/hilltop.jpg", "images/hero-hills.jpg"],
    desc: "Rolling green hillocks and mango orchards between Valsad and Dharampur, perfect for morning cycling and peaceful sunset views.",
    highlights: [
      "Scenic rural roads lined with mango trees",
      "Gentle hillocks for short walks",
      "Zero tourist crowd"
    ],
    mapQuery: "Atgam Valsad Gujarat"
  },
  {
    id: "auranga-river-valsad",
    name: "Auranga Riverfront, Valsad",
    area: "Valsad Town",
    distance: "~26 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["hidden", "oneday"],
    badge: "Riverfront",
    images: ["images/dam-lake.jpg", "images/real-tithal.jpg"],
    desc: "Calm riverfront along the Auranga River as it winds past Valsad toward the Arabian Sea, offering breezy evening walks.",
    highlights: [
      "Peaceful riverside views & bridges",
      "Close to Parnera Hill & Tithal Road",
      "Great for sunset photography"
    ],
    mapQuery: "Auranga River Valsad Gujarat"
  },
  {
    id: "pardi-swaminarayan-temple",
    name: "Swaminarayan Mandir, Pardi",
    area: "Pardi, Valsad District",
    distance: "~28 km from Dharampur",
    timing: "6:00 AM – 8:30 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["spiritual", "oneday"],
    badge: "Stone Mandir",
    images: ["images/spiritual.jpg", "images/heritage.jpg"],
    desc: "Beautifully carved Swaminarayan temple in Pardi town, known for its peaceful courtyards, traditional architecture, and evening aarti.",
    highlights: [
      "Intricate stone pillars & serene sanctum",
      "Clean, well-maintained temple gardens",
      "Easy highway access"
    ],
    mapQuery: "Swaminarayan Temple Pardi Valsad"
  },
  {
    id: "killa-pardi-fort",
    name: "Killa Pardi Historic Fort",
    area: "Killa Pardi, Valsad",
    distance: "~30 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "Oct – Mar",
    categories: ["heritage", "hidden"],
    badge: "Old Fort",
    images: ["images/real-parnera-fort.jpg", "images/heritage.jpg"],
    desc: "Remnants of an old coastal-inland fort in Killa Pardi, offering a glimpse into South Gujarat's Maratha and colonial-era history.",
    highlights: [
      "Historic stone walls & bastions",
      "Quiet heritage walk in Pardi",
      "Pairs with Parnera Hill Fort"
    ],
    mapQuery: "Killa Pardi Fort Valsad Gujarat"
  },
  {
    id: "bhilad-dam-reservoir",
    name: "Bhilad & Talasari Lake",
    area: "Bhilad, Valsad Border",
    distance: "~50 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1–1.5 hrs",
    season: "Jul – Feb",
    categories: ["waterfalls", "hidden"],
    badge: "Border Lake",
    images: ["images/dam-lake.jpg", "images/ghat-stream.jpg"],
    desc: "Tranquil water body near the Gujarat–Maharashtra border at Bhilad, surrounded by green fields and distant Sahyadri peaks.",
    highlights: [
      "Calm lakeside atmosphere",
      "Migratory birds in winter",
      "Easy stopover on NH-48"
    ],
    mapQuery: "Bhilad Valsad Gujarat"
  },
  {
    id: "maroli-beach",
    name: "Maroli Beach",
    area: "Maroli, Valsad Coast",
    distance: "~54 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "1.5–2 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "hidden"],
    badge: "Quiet Beach",
    images: ["images/beaches.jpg", "images/real-tithal.jpg"],
    desc: "A peaceful, lesser-known beach between Udvada and Nargol, dotted with casuarina trees and gentle Arabian Sea waves.",
    highlights: [
      "Shaded casuarina groves along the sand",
      "Uncrowded, clean coastline",
      "Great for quiet family picnics"
    ],
    mapQuery: "Maroli Beach Valsad Gujarat"
  },
  {
    id: "ubhrat-beach",
    name: "Ubhrat Beach",
    area: "Ubhrat, Navsari District",
    distance: "~62 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "2 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "oneday"],
    badge: "Palm-Lined Beach",
    images: ["images/real-tithal-sunset.jpg", "images/beaches.jpg"],
    desc: "A scenic palm-lined beach in Navsari district known for its wide sandy expanse, cool sea breeze, and vibrant weekend stalls.",
    highlights: [
      "Long sandy stretch ideal for beach walks",
      "Shady palm trees & sunset views",
      "Popular weekend getaway from Navsari & Surat"
    ],
    mapQuery: "Ubhrat Beach Navsari Gujarat"
  },
  {
    id: "onjal-machhiwad-beach",
    name: "Onjal & Machhiwad Beach",
    area: "Jalalpore, Navsari Coast",
    distance: "~56 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "hidden"],
    badge: "Fishing Coast",
    images: ["images/beaches.jpg", "images/real-tithal.jpg"],
    desc: "Traditional coastal fishing village beach near Dandi, offering colorful boats, fresh sea breeze, and untouched natural shoreline.",
    highlights: [
      "Authentic coastal fishing village vibe",
      "Peaceful sunrise & sunset views",
      "Close to Dandi Memorial"
    ],
    mapQuery: "Onjal Beach Navsari Gujarat"
  },
  {
    id: "chikhli-riverfront",
    name: "Chikhli Kaveri Riverfront",
    area: "Chikhli, Navsari District",
    distance: "~28 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "Jul – Feb",
    categories: ["hidden", "oneday"],
    badge: "River Town",
    images: ["images/ghat-stream.jpg", "images/dam-lake.jpg"],
    desc: "Scenic town on the banks of the Kaveri River (Gujarat), serving as the main gateway to Vansda, Saputara, and Dharampur.",
    highlights: [
      "Kaveri River bridge & green banks",
      "Famous for local South Gujarat snacks",
      "Quick stopover en route to Dang"
    ],
    mapQuery: "Chikhli Navsari Gujarat"
  },
  {
    id: "devghat-waterfall-vyara",
    name: "Devghat & Padamdungari Falls",
    area: "Vyara – Songadh Belt",
    distance: "~65 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Nov",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Forest Cascade",
    images: ["images/waterfalls.jpg", "images/ghat-stream.jpg"],
    desc: "Seasonal forest waterfall and rocky stream near Padamdungari, surrounded by dense Tapi-Dang border greenery.",
    highlights: [
      "Refreshing monsoon cascade in forest",
      "Rocky pools & bamboo groves",
      "Pairs with Padamdungari Eco-Camp"
    ],
    mapQuery: "Padamdungari Vyara Gujarat"
  },
  {
    id: "songadh-fort",
    name: "Songadh Fort (Gaekwad Fort)",
    area: "Songadh, Tapi District",
    distance: "~82 km from Dharampur",
    timing: "8:00 AM – 6:00 PM",
    fee: "Free",
    duration: "2 hrs",
    season: "Oct – Mar",
    categories: ["heritage", "hills"],
    badge: "18th Century Fort",
    images: ["images/real-parnera-fort.jpg", "images/real-parnera-view.jpg"],
    desc: "Historic hilltop fort built by Pillaji Rao Gaekwad in 1721, offering commanding views of the Tapi valley and Ukai backwaters.",
    highlights: [
      "Ancient stone ramparts, gates & Mahakali temple",
      "Panoramic hilltop views of Tapi forest",
      "Rich Maratha Gaekwad history"
    ],
    mapQuery: "Songadh Fort Tapi Gujarat"
  },
  {
    id: "ukai-dam-resort",
    name: "Ukai Dam (Vallabh Sagar)",
    area: "Ukai, Tapi District",
    distance: "~90 km from Dharampur",
    timing: "9:00 AM – 6:00 PM",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Aug – Feb",
    categories: ["waterfalls", "monsoon", "oneday"],
    badge: "Gujarat's Largest Dam",
    images: ["images/dam-lake.jpg", "images/hero-hills.jpg"],
    desc: "One of Gujarat's largest reservoirs built across the Tapi River, featuring massive spillway gates, lakeside gardens, and sunset points.",
    highlights: [
      "Spectacular monsoon gate openings",
      "Vast Vallabh Sagar backwaters",
      "Close to Songadh Fort"
    ],
    mapQuery: "Ukai Dam Tapi Gujarat"
  },
  {
    id: "waghai-bamboo-crafts",
    name: "Waghai Bamboo Craft Centre",
    area: "Waghai, Dang District",
    distance: "~56 km from Dharampur",
    timing: "9:30 AM – 5:30 PM",
    fee: "Free",
    duration: "45 mins",
    season: "All Year",
    categories: ["heritage", "oneday"],
    badge: "Tribal Art",
    images: ["images/heritage.jpg", "images/real-vansda.jpg"],
    desc: "A vibrant hub showcasing traditional Dangi bamboo weaving, lamps, baskets, and eco-friendly tribal handicrafts.",
    highlights: [
      "Handmade bamboo lamps, furniture & decor",
      "Support local Dang tribal artisans",
      "Right next to Waghai Botanical Garden"
    ],
    mapQuery: "Waghai Dang Gujarat"
  },
  {
    id: "saputara-tribal-museum",
    name: "Saputara Tribal Museum",
    area: "Saputara, Dang District",
    distance: "~85 km from Dharampur",
    timing: "10:00 AM – 5:30 PM",
    fee: "₹10 – ₹20 approx.",
    duration: "1 hr",
    season: "All Year",
    categories: ["heritage", "hills"],
    badge: "Dang Culture",
    images: ["images/heritage.jpg"],
    desc: "Compact cultural museum in Saputara preserving the lifestyle, musical instruments, masks, and ornaments of the Bhil, Kunbi, and Warli tribes.",
    highlights: [
      "Traditional Warli paintings & tribal masks",
      "Authentic Dangi musical instruments",
      "Great educational stop in Saputara"
    ],
    mapQuery: "Saputara Tribal Museum Dang Gujarat"
  },
  {
    id: "saputara-lake-garden",
    name: "Saputara Lake & Step Garden",
    area: "Saputara, Dang District",
    distance: "~85 km from Dharampur",
    timing: "8:00 AM – 8:00 PM",
    fee: "Nominal entry",
    duration: "2 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "oneday"],
    badge: "Hilltop Lake",
    images: ["images/dam-lake.jpg", "images/hero-hills.jpg"],
    desc: "Man-made scenic lake at the center of Saputara surrounded by terraced Step Gardens, paddle boats, and misty Sahyadri ridges.",
    highlights: [
      "Pedal boating & lakeside promenade",
      "Terraced flowerbeds at Step Garden",
      "Cool evening mist & street food"
    ],
    mapQuery: "Saputara Lake Dang Gujarat"
  },
  {
    id: "swaminarayan-mandir-silvassa",
    name: "BAPS Swaminarayan Temple, Silvassa",
    area: "Silvassa, DNH",
    distance: "~40 km from Dharampur",
    timing: "7:00 AM – 8:30 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["spiritual", "oneday"],
    badge: "Carved Stone Mandir",
    images: ["images/spiritual.jpg", "images/heritage.jpg"],
    desc: "Grand sandstone temple in Silvassa featuring intricate carvings, peaceful gardens, and a serene prayer hall.",
    highlights: [
      "Stunning traditional stone architecture",
      "Peaceful evening aarti & gardens",
      "Central location in Silvassa"
    ],
    mapQuery: "BAPS Swaminarayan Temple Silvassa"
  },
  {
    id: "silvassa-tribal-museum",
    name: "Silvassa Tribal Cultural Museum",
    area: "Silvassa, DNH",
    distance: "~40 km from Dharampur",
    timing: "9:30 AM – 5:30 PM (Closed Mon)",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["heritage", "oneday"],
    badge: "Cultural Museum",
    images: ["images/heritage.jpg"],
    desc: "Showcases the rich heritage of Warli, Kokna, and Dhodia tribes of Dadra & Nagar Haveli through life-size exhibits, crafts, and tools.",
    highlights: [
      "Authentic Warli art & hunting/farming tools",
      "Traditional tribal ornaments & masks",
      "Easy city-center stop in Silvassa"
    ],
    mapQuery: "Tribal Cultural Museum Silvassa"
  },
  {
    id: "mirasol-lake-daman",
    name: "Mirasol Lake Garden",
    area: "Kadaiya, Nani Daman",
    distance: "~45 km from Dharampur",
    timing: "9:00 AM – 7:00 PM",
    fee: "₹20 approx.",
    duration: "1.5 hrs",
    season: "All Year",
    categories: ["hidden", "oneday"],
    badge: "Island Park",
    images: ["images/dam-lake.jpg", "images/beaches.jpg"],
    desc: "A man-made island lake garden in Daman connected by bridges, offering toy train rides, boating, and family picnic lawns.",
    highlights: [
      "Twin islands connected by scenic bridges",
      "Boating & family-friendly park",
      "Close to Devka Beach"
    ],
    mapQuery: "Mirasol Lake Garden Daman"
  },
  {
    id: "church-bom-jesus-daman",
    name: "Church of Bom Jesus, Moti Daman",
    area: "Moti Daman Fort",
    distance: "~46 km from Dharampur",
    timing: "8:00 AM – 6:00 PM",
    fee: "Free",
    duration: "45 mins",
    season: "All Year",
    categories: ["heritage", "spiritual", "oneday"],
    badge: "1603 Heritage Church",
    images: ["images/heritage.jpg", "images/real-parnera-fort.jpg"],
    desc: "Consecrated in 1603 inside Moti Daman Fort, this historic Portuguese church is renowned for its gilded wooden altar and high vaulted ceilings.",
    highlights: [
      "Over 400-year-old Portuguese architecture",
      "Ornate carved wooden altars & statues",
      "Located inside peaceful Moti Daman Fort"
    ],
    mapQuery: "Church of Bom Jesus Moti Daman"
  },
  {
    id: "moti-daman-lighthouse",
    name: "Moti Daman Lighthouse",
    area: "Moti Daman Fort",
    distance: "~46 km from Dharampur",
    timing: "4:00 PM – 6:00 PM",
    fee: "Nominal",
    duration: "45 mins",
    season: "Oct – Mar",
    categories: ["heritage", "beaches", "oneday"],
    badge: "Seafront Beacon",
    images: ["images/real-tithal.jpg", "images/heritage.jpg"],
    desc: "Historic coastal lighthouse perched on the Moti Daman Fort ramparts, offering sweeping views of the Arabian Sea and Daman Ganga mouth.",
    highlights: [
      "Panoramic ocean & fort wall views",
      "Iconic sunset photography spot",
      "Steps away from Bom Jesus Church"
    ],
    mapQuery: "Moti Daman Lighthouse Daman"
  },
  {
    id: "somnath-mahadev-daman",
    name: "Somnath Mahadev Temple, Daman",
    area: "Dabhel, Nani Daman",
    distance: "~42 km from Dharampur",
    timing: "6:00 AM – 8:30 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["spiritual", "oneday"],
    badge: "19th Century Shrine",
    images: ["images/shiva-temple.jpg", "images/spiritual.jpg"],
    desc: "A famous 19th-century Shiva temple in Dabhel, Daman, renowned for its carved domes, peaceful courtyard, and Ganga Ji fair.",
    highlights: [
      "Intricately sculpted temple spire",
      "Serene spiritual atmosphere",
      "Easy stopover entering Daman"
    ],
    mapQuery: "Somnath Mahadev Temple Dabhel Daman"
  },
  {
    id: "kadaiya-lake-garden",
    name: "Kadaiya Lake Garden",
    area: "Kadaiya, Nani Daman",
    distance: "~44 km from Dharampur",
    timing: "9:00 AM – 7:00 PM",
    fee: "₹20 approx.",
    duration: "1 hr",
    season: "All Year",
    categories: ["hidden", "oneday"],
    badge: "Family Park",
    images: ["images/dam-lake.jpg"],
    desc: "Quiet lakeside park near Devka Beach with shaded walkways, boating, and manicured lawns.",
    highlights: [
      "Relaxing lakeside benches & paths",
      "Good evening family hangout",
      "Close to Mirasol Lake"
    ],
    mapQuery: "Kadaiya Lake Garden Daman"
  },
  {
    id: "khanvel-riverfront",
    name: "Khanvel Sakartod Riverfront",
    area: "Khanvel, Silvassa",
    distance: "~48 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Green Valley",
    images: ["images/ghat-stream.jpg", "images/real-vansda.jpg"],
    desc: "Lush green valley in Dadra & Nagar Haveli along the Sakartod River, dotted with resorts, bamboo groves, and hillocks.",
    highlights: [
      "Scenic river bridges & valley views",
      "Gateway to Dudhani & Satmalia",
      "Peaceful monsoon drives"
    ],
    mapQuery: "Khanvel Silvassa"
  },
  {
    id: "bindrabin-temple-silvassa",
    name: "Bindrabin (Tadkeshwar) Temple",
    area: "Khanvel, Silvassa",
    distance: "~50 km from Dharampur",
    timing: "6:00 AM – 7:00 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["spiritual", "hidden"],
    badge: "Forest Shrine",
    images: ["images/shiva-temple.jpg", "images/spiritual.jpg"],
    desc: "Peaceful Shiva temple surrounded by tall trees along the Sakartod River near Khanvel, offering a quiet spiritual halt.",
    highlights: [
      "Serene riverside temple setting",
      "Shaded by old banyan & teak trees",
      "Popular local picnic & darshan spot"
    ],
    mapQuery: "Bindrabin Temple Khanvel Silvassa"
  },
  {
    id: "luhari-eco-resort-trail",
    name: "Luhari Forest & Nature Trail",
    area: "Luhari, Silvassa",
    distance: "~47 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Jul – Feb",
    categories: ["hills", "hidden"],
    badge: "Nature Walk",
    images: ["images/real-vansda-2.jpg", "images/hilltop.jpg"],
    desc: "Quiet forested pocket near Khanvel with undulating hills, rural tribal hamlets, and fresh Sahyadri air.",
    highlights: [
      "Lush green hills in monsoon",
      "Offbeat cycling & walking routes",
      "Zero city noise"
    ],
    mapQuery: "Luhari Silvassa"
  },
  {
    id: "valsad-ramji-mandir",
    name: "Ramji Mandir, Valsad",
    area: "Valsad Town",
    distance: "~26 km from Dharampur",
    timing: "6:00 AM – 8:30 PM",
    fee: "Free",
    duration: "45 mins",
    season: "All Year",
    categories: ["spiritual", "heritage"],
    badge: "Old Town Temple",
    images: ["images/spiritual.jpg"],
    desc: "Historic temple in old Valsad town known for traditional wooden carvings, Ram Navami celebrations, and community heritage.",
    highlights: [
      "Classic Gujarati temple architecture",
      "Lively festival atmosphere",
      "Heart of old Valsad"
    ],
    mapQuery: "Ramji Mandir Valsad Gujarat"
  },
  {
    id: "dungri-hill-valsad",
    name: "Dungri Hill & Viewpoint",
    area: "Dungri, Valsad District",
    distance: "~24 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "Jul – Feb",
    categories: ["hills", "hidden"],
    badge: "Quick Hilltop",
    images: ["images/hilltop.jpg", "images/real-parnera-view.jpg"],
    desc: "A small scenic hillock near Dungri off NH-48 offering breezy sunset views over Valsad's mango orchards and plains.",
    highlights: [
      "Easy short climb with wide views",
      "Surrounded by green orchards",
      "Great quick sunset spot"
    ],
    mapQuery: "Dungri Valsad Gujarat"
  },
  {
    id: "tadgam-beach-valsad",
    name: "Tadgam Beach",
    area: "Tadgam, Valsad Coast",
    distance: "~58 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "hidden"],
    badge: "Secluded Shore",
    images: ["images/beaches.jpg", "images/real-tithal-sunset.jpg"],
    desc: "A quiet, uncommercialized coastal stretch near Nargol and Maroli, ideal for solitude and golden-hour photography.",
    highlights: [
      "Untouched sandy shore",
      "Peaceful Arabian Sea waves",
      "Zero crowds"
    ],
    mapQuery: "Tadgam Beach Valsad Gujarat"
  },
  {
    id: "bhagdawada-beach",
    name: "Bhagdawada Beach",
    area: "Bhagdawada, Valsad",
    distance: "~36 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "hidden"],
    badge: "Local Coast",
    images: ["images/beaches.jpg", "images/real-tithal.jpg"],
    desc: "Quiet coastal village beach south of Valsad, offering a raw, peaceful alternative to busy Tithal.",
    highlights: [
      "Calm evening sea breeze",
      "Traditional fishing boats on shore",
      "Short drive from Pardi & Valsad"
    ],
    mapQuery: "Bhagdawada Beach Valsad Gujarat"
  },
  {
    id: "kalgam-beach",
    name: "Kalgam Beach",
    area: "Kalgam, Valsad Coast",
    distance: "~50 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "hidden"],
    badge: "Quiet Coastline",
    images: ["images/real-tithal-sunset.jpg", "images/beaches.jpg"],
    desc: "Serene beach near Udvada with wide open sands, casuarina trees, and gentle tides.",
    highlights: [
      "Peaceful sunset walks",
      "Close to Udvada Atash Behram",
      "Clean, uncrowded sands"
    ],
    mapQuery: "Kalgam Beach Valsad Gujarat"
  },
  {
    id: "amli-lake-valsad",
    name: "Amli & Kaprada Check Dams",
    area: "Kaprada Interior",
    distance: "~35 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Aug – Jan",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Monsoon Weirs",
    images: ["images/dam-lake.jpg", "images/ghat-stream.jpg"],
    desc: "Series of picturesque check dams across Kaprada's hill streams that turn into mini waterfalls during the monsoon.",
    highlights: [
      "Refreshing monsoon overflow weirs",
      "Surrounded by green tribal farmlands",
      "Offbeat photography spots"
    ],
    mapQuery: "Kaprada Valsad Gujarat"
  },
  {
    id: "lavkar-ghat-dharampur",
    name: "Lavkar & Bopi Ghat",
    area: "Dharampur – Kaprada Belt",
    distance: "~25 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1–2 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Misty Drive",
    images: ["images/hero-hills.jpg", "images/ghat-stream.jpg"],
    desc: "Winding forest ghat roads in the Dharampur-Kaprada interior, famous for thick monsoon mist and roadside streams.",
    highlights: [
      "Lush green valley curves",
      "Cool fog & monsoon drizzle",
      "Great bike & car drive"
    ],
    mapQuery: "Dharampur Kaprada Ghat Valsad"
  },
  {
    id: "vansda-palace-heritage",
    name: "Vansda Rajwada (Pratap Vilas)",
    area: "Vansda, Navsari District",
    distance: "~35 km from Dharampur",
    timing: "Daylight hours (Exterior)",
    fee: "Free",
    duration: "45 mins",
    season: "All Year",
    categories: ["heritage", "oneday"],
    badge: "Royal Palace",
    images: ["images/heritage.jpg"],
    desc: "Historic palace of the erstwhile Vansda Princely State, showcasing grand colonial-era arches and royal South Gujarat heritage.",
    highlights: [
      "Heritage palace architecture",
      "Gateway to Vansda National Park",
      "Rich local royal history"
    ],
    mapQuery: "Vansda Palace Navsari Gujarat"
  },
  {
    id: "kankai-mata-vansda",
    name: "Kankai Mata & Forest Shrine",
    area: "Vansda Forest, Navsari",
    distance: "~40 km from Dharampur",
    timing: "6:00 AM – 7:00 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["spiritual", "hidden"],
    badge: "Jungle Temple",
    images: ["images/spiritual.jpg", "images/real-vansda.jpg"],
    desc: "Peaceful forest shrine in the Vansda belt, surrounded by tall teak trees and quiet woodland paths.",
    highlights: [
      "Tranquil forest temple atmosphere",
      "Surrounded by greenery",
      "Easy add-on with Vansda Park"
    ],
    mapQuery: "Vansda Navsari Gujarat"
  },
  {
    id: "juj-dam-navsari",
    name: "Juj Dam (Kaveri River)",
    area: "Vansda – Chikhli Belt",
    distance: "~34 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Aug – Jan",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Scenic Dam",
    images: ["images/dam-lake.jpg", "images/ghat-stream.jpg"],
    desc: "Calm irrigation dam built across the Kaveri River near Vansda, offering wide water views and green hill backdrops.",
    highlights: [
      "Peaceful reservoir & spillway",
      "Great for post-monsoon picnics",
      "Close to Vansda National Park"
    ],
    mapQuery: "Juj Dam Vansda Gujarat"
  },
  {
    id: "keliya-dam-navsari",
    name: "Keliya Dam",
    area: "Vansda Taluka, Navsari",
    distance: "~38 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Aug – Jan",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Quiet Reservoir",
    images: ["images/dam-lake.jpg"],
    desc: "Lesser-known earthen dam in Vansda taluka surrounded by lush green fields and distant Sahyadri ridges.",
    highlights: [
      "Serene lakeside views",
      "Zero tourist rush",
      "Beautiful golden hour reflections"
    ],
    mapQuery: "Keliya Dam Vansda Gujarat"
  },
  {
    id: "dholumber-waterfall",
    name: "Dholumber Forest Waterfall",
    area: "Vansda – Dang Border",
    distance: "~48 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Monsoon Gem",
    images: ["images/waterfalls.jpg", "images/ghat-stream.jpg"],
    desc: "Seasonal rocky cascade tucked near the Vansda–Dang forest border, roaring to life during peak monsoon rains.",
    highlights: [
      "Natural rock-step waterfall",
      "Surrounded by dense bamboo forest",
      "Offbeat monsoon trek"
    ],
    mapQuery: "Dholumber Dang Gujarat"
  },
  {
    id: "subir-bamboo-forest",
    name: "Subir Bamboo Forest",
    area: "Subir, Dang District",
    distance: "~90 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Jul – Feb",
    categories: ["hills", "hidden"],
    badge: "Bamboo Canopy",
    images: ["images/real-vansda.jpg", "images/real-vansda-2.jpg"],
    desc: "Towering natural bamboo groves along the Subir–Shabari Dham route in Dang, creating cool green tunnels.",
    highlights: [
      "Dense bamboo arches over forest roads",
      "Cool shade & birdcalls",
      "En route to Shabari Dham"
    ],
    mapQuery: "Subir Dang Gujarat"
  },
  {
    id: "pimpri-ghat-dang",
    name: "Pimpri Ghat & Valley View",
    area: "Pimpri, Dang District",
    distance: "~64 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "Jul – Feb",
    categories: ["hills", "monsoon"],
    badge: "Scenic Pass",
    images: ["images/hero-hills.jpg", "images/hilltop.jpg"],
    desc: "Scenic mountain pass between Waghai and Ahwa offering sweeping views of Dang's forested valleys.",
    highlights: [
      "Misty morning valley views",
      "Lush green Sahyadri slopes",
      "Classic Dang road-trip stretch"
    ],
    mapQuery: "Pimpri Dang Gujarat"
  },
  {
    id: "chankhal-waterfall-dang",
    name: "Chankhal Waterfall",
    area: "Dang Forest",
    distance: "~78 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Hidden Cascade",
    images: ["images/waterfalls.jpg", "images/ghat-stream.jpg"],
    desc: "Offbeat monsoon waterfall in Dang's interior hills, known for its roaring white-water drop and rocky pools.",
    highlights: [
      "Untouched jungle waterfall",
      "Great for adventure seekers",
      "Lush green surroundings"
    ],
    mapQuery: "Chankhal Dang Gujarat"
  },
  {
    id: "hatgad-fort-saputara",
    name: "Hatgad Fort (Saputara Border)",
    area: "Saputara – Nashik Border",
    distance: "~90 km from Dharampur",
    timing: "7:00 AM – 6:00 PM",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Feb",
    categories: ["heritage", "hills", "oneday"],
    badge: "3,600 ft Hill Fort",
    images: ["images/real-parnera-fort.jpg", "images/hero-hills.jpg"],
    desc: "Perched at 3,600 ft just 5 km from Saputara, this Maratha hill fort offers jaw-dropping views of Surgana valley and Sahyadri peaks.",
    highlights: [
      "Ancient stone gateways & rock-cut water cisterns",
      "360-degree valley & cloud views",
      "Easy 30-minute trek from base"
    ],
    mapQuery: "Hatgad Fort Saputara"
  },
  {
    id: "rose-garden-saputara",
    name: "Rose Garden & Sunset Point, Saputara",
    area: "Saputara, Dang District",
    distance: "~86 km from Dharampur",
    timing: "8:00 AM – 7:00 PM",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Jul – Feb",
    categories: ["hills", "oneday"],
    badge: "Sunset Ridge",
    images: ["images/hilltop.jpg", "images/hero-hills.jpg"],
    desc: "Colorful hilltop rose garden leading to Saputara's famous Sunset Point, where clouds drift right across the viewing deck.",
    highlights: [
      "Vibrant rose varieties in bloom",
      "Dramatic Sahyadri sunset views",
      "Ropeway & camel rides nearby"
    ],
    mapQuery: "Sunset Point Saputara Gujarat"
  },
  {
    id: "bhatkui-hill-dharampur",
    name: "Bhatkui & Bhavada Hillocks",
    area: "Dharampur – Kaprada",
    distance: "~20 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Jul – Feb",
    categories: ["hills", "hidden"],
    badge: "Offbeat Ridge",
    images: ["images/hilltop.jpg", "images/don-plateau.jpg"],
    desc: "Quiet green ridges and tribal farmlands in the Dharampur-Kaprada belt, offering peaceful sunrise walks and panoramic hill views.",
    highlights: [
      "Untouched rural hillock trails",
      "Cool morning breeze & mist",
      "Authentic South Gujarat countryside"
    ],
    mapQuery: "Bhavada Dharampur Valsad Gujarat"
  },
  {
    id: "navsari-dudhia-talav",
    name: "Dudhia Talav & Asha Puri Temple",
    area: "Navsari Town",
    distance: "~50 km from Dharampur",
    timing: "6:00 AM – 8:30 PM",
    fee: "Free",
    duration: "1.5 hrs",
    season: "All Year",
    categories: ["spiritual", "heritage", "oneday"],
    badge: "Historic Lake & Shrine",
    images: ["images/dam-lake.jpg", "images/spiritual.jpg"],
    desc: "Historic lakefront and revered Asha Puri Mata Temple in Navsari, known for its peaceful ghats and cultural significance.",
    highlights: [
      "Sacred Asha Puri Mata darshan",
      "Scenic Dudhia Talav promenade",
      "Easy stopover on Navsari–Dandi route"
    ],
    mapQuery: "Dudhia Talav Navsari Gujarat"
  },
  {
    id: "mayadevi-temple-dang",
    name: "Mayadevi Temple & Cave Waterfall",
    area: "Dang Forest",
    distance: "~74 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Feb",
    categories: ["spiritual", "waterfalls", "hidden"],
    badge: "Cave Shrine",
    images: ["images/spiritual.jpg", "images/waterfalls.jpg"],
    desc: "Remote forest temple in Dang tucked beside a natural cave opening and a gentle monsoon stream.",
    highlights: [
      "Peaceful cave temple in deep forest",
      "Seasonal stream & waterfall nearby",
      "True off-the-beaten-path trek"
    ],
    mapQuery: "Mayadevi Temple Dang Gujarat"
  },
  {
    id: "doswada-dam-songadh",
    name: "Doswada Dam",
    area: "Songadh, Tapi District",
    distance: "~80 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Aug – Feb",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Quiet Reservoir",
    images: ["images/dam-lake.jpg", "images/hero-hills.jpg"],
    desc: "Peaceful, lesser-visited dam near Songadh backed by rolling green hills, ideal for birdwatching and quiet picnics.",
    highlights: [
      "Calm reservoir surrounded by hills",
      "Great for birdwatching & photography",
      "Zero commercial crowd"
    ],
    mapQuery: "Doswada Dam Songadh Tapi Gujarat"
  },
  {
    id: "chimer-waterfall-songadh",
    name: "Chimer Waterfall",
    area: "Songadh Forest, Tapi",
    distance: "~88 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2.5 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Wilderness Drop",
    images: ["images/waterfalls.jpg", "images/ghat-stream.jpg"],
    desc: "Isolated monsoon waterfall deep inside Songadh taluka's forests, rewarding trekkers with an untouched wilderness drop.",
    highlights: [
      "Pristine jungle waterfall",
      "Scenic green forest trail",
      "Best visited during peak monsoon"
    ],
    mapQuery: "Chimer Waterfall Songadh Tapi Gujarat"
  },
  {
    id: "gaumukh-waterfall-songadh",
    name: "Gaumukh Waterfall",
    area: "Songadh, Tapi District",
    distance: "~84 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5–2 hrs",
    season: "Jul – Nov",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Rocky Cascade",
    images: ["images/ghat-stream.jpg", "images/waterfalls.jpg"],
    desc: "Scenic rocky waterfall near Songadh tied to local folklore, roaring with clear hill water during the rainy season.",
    highlights: [
      "Natural rock formations & clear stream",
      "Local cultural folklore",
      "Pairs with Songadh Fort"
    ],
    mapQuery: "Gaumukh Waterfall Songadh Gujarat"
  },
  {
    id: "thuti-mini-goa-ukai",
    name: "Thuti Ukai Backwaters (Mini Goa)",
    area: "Songadh – Ukai Belt, Tapi",
    distance: "~92 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "hidden", "oneday"],
    badge: "Lake Peninsula",
    images: ["images/dam-lake.jpg", "images/real-tithal-sunset.jpg"],
    desc: "Remote backwater stretch of Ukai Dam near Thuti resembling a coastal peninsula with calm blue waters and sunset views.",
    highlights: [
      "Expansive lakefront views",
      "Uncrowded sunset photography spot",
      "Peaceful lakeside camping vibes"
    ],
    mapQuery: "Thuti Ukai Backwaters Tapi Gujarat"
  },
  {
    id: "kakrapar-dam-tapi",
    name: "Kakrapar Dam & Weir",
    area: "Kakrapar, Tapi District",
    distance: "~75 km from Dharampur",
    timing: "9:00 AM – 6:00 PM",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Aug – Feb",
    categories: ["waterfalls", "monsoon", "oneday"],
    badge: "Tapi River Weir",
    images: ["images/dam-lake.jpg", "images/waterfalls.jpg"],
    desc: "Scenic masonry weir across the Tapi River downstream of Ukai, famous for wide cascading water sheets during monsoon.",
    highlights: [
      "Wide roaring weir overflow in rains",
      "Lush riverside gardens",
      "Easy stop on Vyara–Mandvi route"
    ],
    mapQuery: "Kakrapar Dam Tapi Gujarat"
  },
  {
    id: "zankhari-dam-vyara",
    name: "Zankhari Dam",
    area: "Vyara, Tapi District",
    distance: "~66 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Aug – Jan",
    categories: ["waterfalls", "hidden"],
    badge: "Peaceful Dam",
    images: ["images/dam-lake.jpg"],
    desc: "Quiet irrigation reservoir near Vyara surrounded by green agricultural plains and gentle hills.",
    highlights: [
      "Calm water views & cool breeze",
      "Offbeat evening picnic spot",
      "Zero crowd"
    ],
    mapQuery: "Zankhari Dam Vyara Gujarat"
  },
  {
    id: "dabhosa-waterfall-jawhar",
    name: "Dabhosa Waterfall",
    area: "Jawhar (Sahyadri Border)",
    distance: "~95 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "3 hrs",
    season: "Jul – Dec",
    categories: ["waterfalls", "monsoon", "hills"],
    badge: "300 ft Plunge",
    images: ["images/waterfalls.jpg", "images/hero-hills.jpg"],
    desc: "One of the tallest perennial waterfalls in the northern Sahyadris near Jawhar, plunging 300 feet into a lush green gorge.",
    highlights: [
      "Massive 300-foot waterfall drop",
      "Kayaking & valley-crossing in season",
      "Dramatic Sahyadri cliff views"
    ],
    mapQuery: "Dabhosa Waterfall Jawhar"
  },
  {
    id: "suryamal-peak-sahyadri",
    name: "Suryamal Hilltop",
    area: "Mokhada – Jawhar Border",
    distance: "~98 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Highest Peak Nearby",
    images: ["images/hero-hills.jpg", "images/hilltop.jpg"],
    desc: "The highest point in the Palghar-Sahyadri range just across the Kaprada border, offering sweeping cloud-level views.",
    highlights: [
      "Cool mountain air & thick monsoon fog",
      "Panoramic views of Sahyadri valleys",
      "Great extension from Kaprada"
    ],
    mapQuery: "Suryamal Hill Station"
  },
  {
    id: "dumas-beach-surat",
    name: "Dumas Beach",
    area: "Dumas, Surat Coast",
    distance: "~85 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "2 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "oneday"],
    badge: "Black-Sand Coast",
    images: ["images/real-tithal.jpg", "images/beaches.jpg"],
    desc: "Famous dark-sand beach near Surat known for its lively evening food stalls, sea breeze, and coastal promenade.",
    highlights: [
      "Distinctive dark-sand shoreline",
      "Famous Surat street food & bhajiya",
      "Lively sunset promenade"
    ],
    mapQuery: "Dumas Beach Surat Gujarat"
  },
  {
    id: "suvali-beach-surat",
    name: "Suvali Beach",
    area: "Hazira, Surat Coast",
    distance: "~95 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "2 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "hidden"],
    badge: "Clean Black-Sand Beach",
    images: ["images/beaches.jpg", "images/real-tithal-sunset.jpg"],
    desc: "Cleaner, quieter cousin of Dumas Beach near Hazira, offering wide open sands and peaceful Arabian Sea sunsets.",
    highlights: [
      "Wide, uncrowded coastline",
      "Great for long walks & photography",
      "Peaceful sunset views"
    ],
    mapQuery: "Suvali Beach Surat Gujarat"
  },
  {
    id: "gavier-lake-surat",
    name: "Gavier Lake & Bird Sanctuary",
    area: "Dumas Road, Surat",
    distance: "~80 km from Dharampur",
    timing: "7:00 AM – 6:00 PM",
    fee: "Nominal",
    duration: "1.5 hrs",
    season: "Nov – Feb",
    categories: ["hidden", "oneday"],
    badge: "Birding Wetland",
    images: ["images/dam-lake.jpg", "images/real-vansda.jpg"],
    desc: "Protected wetland lake near Dumas Road attracting migratory waterbirds, flamingos, and nature photographers every winter.",
    highlights: [
      "Rich migratory birdlife in winter",
      "Quiet walking trails around the lake",
      "Easy pair with Dumas Beach"
    ],
    mapQuery: "Gavier Lake Surat Gujarat"
  },
  {
    id: "sneh-rashmi-botanical-surat",
    name: "Sneh Rashmi Botanical Garden",
    area: "Ugath, Surat",
    distance: "~78 km from Dharampur",
    timing: "9:00 AM – 6:00 PM",
    fee: "₹20 approx.",
    duration: "1.5 hrs",
    season: "All Year",
    categories: ["hidden", "oneday"],
    badge: "Riverfront Garden",
    images: ["images/real-vansda.jpg", "images/dam-lake.jpg"],
    desc: "Sprawling botanical garden along the Tapi River featuring rose gardens, rare trees, and a miniature toy train.",
    highlights: [
      "Lush riverside lawns & themed gardens",
      "Family-friendly toy train & walkways",
      "Peaceful green escape"
    ],
    mapQuery: "Sneh Rashmi Botanical Garden Surat"
  },
  {
    id: "baps-swaminarayan-navsari",
    name: "BAPS Swaminarayan Mandir, Navsari",
    area: "Navsari Town",
    distance: "~50 km from Dharampur",
    timing: "6:00 AM – 8:30 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["spiritual", "oneday"],
    badge: "Sandstone Mandir",
    images: ["images/spiritual.jpg", "images/heritage.jpg"],
    desc: "Grand carved sandstone temple in Navsari offering peaceful darshan, manicured gardens, and evening aarti.",
    highlights: [
      "Intricate traditional stone carvings",
      "Calm, spiritual atmosphere",
      "Easy highway access"
    ],
    mapQuery: "BAPS Swaminarayan Mandir Navsari"
  },
  {
    id: "andheshwar-mahadev-amalsad",
    name: "Andheshwar Mahadev Temple",
    area: "Amalsad, Navsari District",
    distance: "~42 km from Dharampur",
    timing: "6:00 AM – 8:00 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["spiritual", "heritage"],
    badge: "Ancient Shrine",
    images: ["images/shiva-temple.jpg", "images/spiritual.jpg"],
    desc: "Historic Shiva temple near Amalsad and Bilimora, revered by locals for its peaceful rural setting and ancient lingam.",
    highlights: [
      "Quiet village temple complex",
      "Surrounded by chikoo orchards",
      "Close to Bilimora & Gandevi"
    ],
    mapQuery: "Andheshwar Mahadev Amalsad Navsari"
  },
  {
    id: "vapi-daman-ganga-riverfront",
    name: "Daman Ganga Riverfront, Vapi",
    area: "Vapi Taluka, Valsad",
    distance: "~36 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["hidden", "oneday"],
    badge: "Vapi Taluka",
    images: ["images/dam-lake.jpg", "images/ghat-stream.jpg"],
    desc: "Scenic riverbanks of the Daman Ganga flowing between Vapi and Daman, offering breezy evening walks and bridge views.",
    highlights: [
      "Calm riverfront views near Vapi–Silvassa road",
      "Easy access from Vapi town",
      "Great sunset stop"
    ],
    mapQuery: "Daman Ganga River Vapi Valsad"
  },
  {
    id: "vapi-janseva-park",
    name: "Janseva Park & Lake, Vapi",
    area: "Vapi Taluka, Valsad",
    distance: "~35 km from Dharampur",
    timing: "6:00 AM – 9:00 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["hidden", "oneday"],
    badge: "Vapi Green Hub",
    images: ["images/dam-lake.jpg"],
    desc: "Popular green lung and jogging park in Vapi featuring manicured lawns, walking tracks, and family-friendly spaces.",
    highlights: [
      "Lush green lawns in the heart of Vapi",
      "Evening hangout & walking track",
      "Clean, well-maintained park"
    ],
    mapQuery: "Vapi Valsad Gujarat"
  },
  {
    id: "vrindavan-studio-umbergaon",
    name: "Vrindavan Studio, Umbergaon",
    area: "Umbergaon Taluka, Valsad",
    distance: "~68 km from Dharampur",
    timing: "9:00 AM – 6:00 PM (Permission)",
    fee: "Entry/Tour varies",
    duration: "1.5 hrs",
    season: "All Year",
    categories: ["heritage", "oneday"],
    badge: "Umbergaon Taluka",
    images: ["images/heritage.jpg"],
    desc: "Iconic film & television studio in Umbergaon where classic Indian epics like Ramayan and Mahabharat were filmed.",
    highlights: [
      "Historic filming sets & gardens",
      "Close to Umbergaon Beach",
      "Landmark of Umbergaon taluka"
    ],
    mapQuery: "Vrindavan Studio Umbergaon Valsad"
  },
  {
    id: "sanjan-creek-umbergaon",
    name: "Sanjan Creek & Coastal Belt",
    area: "Umbergaon Taluka, Valsad",
    distance: "~66 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "heritage", "hidden"],
    badge: "Umbergaon Coast",
    images: ["images/beaches.jpg", "images/real-tithal-sunset.jpg"],
    desc: "Historic coastal creek near Sanjan where ancient trading ships once anchored, surrounded by quiet mangroves and salt pans.",
    highlights: [
      "Peaceful mangrove & creek views",
      "Rich ancient Parsi landing history",
      "Pairs with Sanjan Stambh"
    ],
    mapQuery: "Sanjan Umbergaon Valsad Gujarat"
  },
  {
    id: "pardi-par-river-bridge",
    name: "Par Riverfront, Pardi",
    area: "Pardi Taluka, Valsad",
    distance: "~28 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "Jul – Feb",
    categories: ["waterfalls", "hidden"],
    badge: "Pardi Taluka",
    images: ["images/ghat-stream.jpg", "images/dam-lake.jpg"],
    desc: "Scenic stretch of the Par River passing through Pardi taluka, swelling with monsoon waters and framed by green banks.",
    highlights: [
      "Wide river views in monsoon",
      "Close to Killa Pardi & Udvada",
      "Quiet evening breeze"
    ],
    mapQuery: "Par River Pardi Valsad Gujarat"
  },
  {
    id: "kaprada-forest-range",
    name: "Kaprada Forest & Tribal Hills",
    area: "Kaprada Taluka, Valsad",
    distance: "~32 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Kaprada Taluka",
    images: ["images/hero-hills.jpg", "images/real-vansda.jpg"],
    desc: "Gujarat's greenest southern taluka, famous for rolling Sahyadri hills, dense teak forests, and dozens of seasonal monsoon cascades.",
    highlights: [
      "Untouched Sahyadri mountain roads",
      "Gateway to Barpuda & Kumbhghat",
      "Authentic Adivasi culture"
    ],
    mapQuery: "Kaprada Valsad Gujarat"
  },
  {
    id: "karanjveri-hills-dharampur",
    name: "Karanjveri & Huda Forest Hills",
    area: "Dharampur Taluka, Valsad",
    distance: "~18 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5–2 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Dharampur Taluka",
    images: ["images/hilltop.jpg", "images/hero-hills.jpg"],
    desc: "Quiet forested hillocks in Dharampur taluka offering misty morning trails and panoramic views of the surrounding valleys.",
    highlights: [
      "Offbeat monsoon ridge walks",
      "Lush green countryside",
      "Zero tourist crowd"
    ],
    mapQuery: "Karanjveri Dharampur Valsad Gujarat"
  },
  {
    id: "untdi-kosamba-beach",
    name: "Untdi & Kosamba Beach",
    area: "Valsad Taluka, Valsad",
    distance: "~32 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "hidden"],
    badge: "Valsad Taluka",
    images: ["images/beaches.jpg", "images/real-tithal.jpg"],
    desc: "Quiet coastal stretch north of Tithal in Valsad taluka, offering clean sands, fishing boats, and peaceful sunsets.",
    highlights: [
      "Uncrowded alternative to Tithal",
      "Calm Arabian Sea breeze",
      "Great for evening walks"
    ],
    mapQuery: "Kosamba Beach Valsad Gujarat"
  },
  {
    id: "mohan-gadh-dharampur",
    name: "Mohangadh & Avdha Hills",
    area: "Dharampur Taluka, Valsad",
    distance: "~22 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5–2 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Dharampur Taluka",
    images: ["images/hero-hills.jpg", "images/hilltop.jpg"],
    desc: "Scenic tribal hillocks and forest trails in Dharampur taluka, offering misty monsoon views and peaceful rural landscapes.",
    highlights: [
      "Lush green Sahyadri foothills",
      "Quiet offbeat trekking paths",
      "Authentic Adivasi hamlets"
    ],
    mapQuery: "Avdha Dharampur Valsad Gujarat"
  },
  {
    id: "tutarkhed-waterfall-dharampur",
    name: "Tutarkhed Forest Stream",
    area: "Dharampur Taluka, Valsad",
    distance: "~19 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Jul – Nov",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Dharampur Taluka",
    images: ["images/ghat-stream.jpg", "images/waterfalls.jpg"],
    desc: "Clear seasonal forest stream and rocky cascade in Dharampur's interior, ideal for monsoon nature walks.",
    highlights: [
      "Refreshing monsoon hill stream",
      "Surrounded by dense greenery",
      "Uncrowded local spot"
    ],
    mapQuery: "Tutarkhed Dharampur Valsad Gujarat"
  },
  {
    id: "mandva-hill-kaprada",
    name: "Mandva & Vadkhambha Hills",
    area: "Kaprada Taluka, Valsad",
    distance: "~36 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Kaprada Taluka",
    images: ["images/hilltop.jpg", "images/real-vansda.jpg"],
    desc: "High forested ridges in Kaprada taluka with sweeping valley vistas and seasonal monsoon mist.",
    highlights: [
      "Panoramic Sahyadri ridge views",
      "Dense teak & bamboo forest",
      "Great for monsoon drives"
    ],
    mapQuery: "Mandva Kaprada Valsad Gujarat"
  },
  {
    id: "ozar-waterfall-kaprada",
    name: "Ozar & Bhenskhet Falls",
    area: "Kaprada Taluka, Valsad",
    distance: "~40 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Kaprada Taluka",
    images: ["images/waterfalls.jpg", "images/ghat-stream.jpg"],
    desc: "Interior monsoon cascades in Kaprada taluka, flowing over dark basalt rocks amidst lush green hills.",
    highlights: [
      "Untouched seasonal waterfalls",
      "Rocky pools & forest trails",
      "Zero tourist crowd"
    ],
    mapQuery: "Ozar Kaprada Valsad Gujarat"
  },
  {
    id: "segvi-lake-valsad",
    name: "Segvi & Abrama Lakefront",
    area: "Valsad Taluka, Valsad",
    distance: "~25 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["hidden", "oneday"],
    badge: "Valsad Taluka",
    images: ["images/dam-lake.jpg"],
    desc: "Peaceful village lakefront near Valsad town, popular for morning walks and quiet sunset reflections.",
    highlights: [
      "Calm water views",
      "Easy access from Valsad",
      "Peaceful evening spot"
    ],
    mapQuery: "Abrama Valsad Gujarat"
  },
  {
    id: "dandi-pardi-valsad",
    name: "Gundlav & Ronvel Countryside",
    area: "Valsad Taluka, Valsad",
    distance: "~22 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["hidden"],
    badge: "Valsad Taluka",
    images: ["images/hilltop.jpg"],
    desc: "Green mango-orchard belt between Valsad and Dharampur, ideal for cycling and rural photography.",
    highlights: [
      "Lush Alphonso mango orchards",
      "Quiet country roads",
      "Fresh rural air"
    ],
    mapQuery: "Gundlav Valsad Gujarat"
  },
  {
    id: "sukhlav-dam-pardi",
    name: "Sukhlav & Chival Check Dam",
    area: "Pardi Taluka, Valsad",
    distance: "~30 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "Aug – Jan",
    categories: ["waterfalls", "hidden"],
    badge: "Pardi Taluka",
    images: ["images/dam-lake.jpg", "images/ghat-stream.jpg"],
    desc: "Quiet countryside check dam in Pardi taluka, surrounded by green fields and gentle streams.",
    highlights: [
      "Refreshing monsoon overflow",
      "Calm picnic spot",
      "Close to Pardi town"
    ],
    mapQuery: "Chival Pardi Valsad Gujarat"
  },
  {
    id: "bagwada-fort-pardi",
    name: "Bagwada Coastal Belt",
    area: "Pardi Taluka, Valsad",
    distance: "~34 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "hidden"],
    badge: "Pardi Taluka",
    images: ["images/beaches.jpg", "images/real-tithal.jpg"],
    desc: "Quiet coastal stretch in Pardi taluka between Valsad and Udvada, offering serene Arabian Sea views.",
    highlights: [
      "Uncrowded shoreline",
      "Peaceful sunset views",
      "Close to Udvada"
    ],
    mapQuery: "Bagwada Pardi Valsad Gujarat"
  },
  {
    id: "chharwada-lake-vapi",
    name: "Chharwada & Dungra Lake",
    area: "Vapi Taluka, Valsad",
    distance: "~36 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["hidden"],
    badge: "Vapi Taluka",
    images: ["images/dam-lake.jpg"],
    desc: "Calm local lake and green park area in Vapi taluka, offering a quiet break from the industrial town.",
    highlights: [
      "Peaceful lakeside walk",
      "Evening breeze",
      "Easy local access"
    ],
    mapQuery: "Chharwada Vapi Valsad Gujarat"
  },
  {
    id: "karvad-river-vapi",
    name: "Karvad Daman Ganga Banks",
    area: "Vapi Taluka, Valsad",
    distance: "~38 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "Jul – Feb",
    categories: ["hidden", "waterfalls"],
    badge: "Vapi Taluka",
    images: ["images/ghat-stream.jpg"],
    desc: "Scenic riverbanks near Karvad in Vapi taluka along the Daman Ganga river, lush green after the rains.",
    highlights: [
      "Quiet riverside views",
      "Green monsoon foliage",
      "Close to Vapi–Silvassa border"
    ],
    mapQuery: "Karvad Vapi Valsad Gujarat"
  },
  {
    id: "bhilad-kalai-umbergaon",
    name: "Kalai & Solsumba Coast",
    area: "Umbergaon Taluka, Valsad",
    distance: "~66 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "hidden"],
    badge: "Umbergaon Taluka",
    images: ["images/beaches.jpg", "images/real-tithal-sunset.jpg"],
    desc: "Quiet coastal belt near Umbergaon with sandy shores, fishing boats, and peaceful sea breeze.",
    highlights: [
      "Clean, uncrowded beach",
      "Golden hour views",
      "Close to Umbergaon town"
    ],
    mapQuery: "Solsumba Umbergaon Valsad Gujarat"
  },
  {
    id: "palgam-umbergaon",
    name: "Palgam & Dahad Countryside",
    area: "Umbergaon Taluka, Valsad",
    distance: "~64 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "Jul – Feb",
    categories: ["hidden"],
    badge: "Umbergaon Taluka",
    images: ["images/hilltop.jpg"],
    desc: "Green rural belt in Umbergaon taluka dotted with coconut palms, paddy fields, and quiet village roads.",
    highlights: [
      "Lush coastal countryside",
      "Peaceful cycling & drives",
      "Zero crowds"
    ],
    mapQuery: "Palgam Umbergaon Valsad Gujarat"
  },
  {
    id: "bopi-waterfall-dharampur",
    name: "Bopi Monsoon Cascade",
    area: "Dharampur Taluka, Valsad",
    distance: "~21 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Dharampur Taluka",
    images: ["images/waterfalls.jpg", "images/ghat-stream.jpg"],
    desc: "Seasonal rocky cascade in Dharampur's forest belt, flowing briskly during monsoon rains.",
    highlights: [
      "Natural forest stream",
      "Quiet monsoon trek",
      "Zero crowds"
    ],
    mapQuery: "Bopi Dharampur Valsad Gujarat"
  },
  {
    id: "bamti-hills-dharampur",
    name: "Bamti & Tiskari Hillocks",
    area: "Dharampur Taluka, Valsad",
    distance: "~15 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1–1.5 hrs",
    season: "Jul – Feb",
    categories: ["hills", "hidden"],
    badge: "Dharampur Taluka",
    images: ["images/hilltop.jpg"],
    desc: "Rolling green hillocks near Dharampur offering peaceful sunrise views and rural trails.",
    highlights: [
      "Easy morning walk",
      "Green valley views",
      "Close to Dharampur town"
    ],
    mapQuery: "Tiskari Dharampur Valsad Gujarat"
  },
  {
    id: "vavar-forest-kaprada",
    name: "Vavar & Arnai Forest",
    area: "Kaprada Taluka, Valsad",
    distance: "~34 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Kaprada Taluka",
    images: ["images/real-vansda.jpg", "images/hero-hills.jpg"],
    desc: "Dense forest pocket in Kaprada taluka with winding ghat roads and seasonal hill streams.",
    highlights: [
      "Thick teak forest canopy",
      "Misty monsoon drives",
      "Offbeat nature escape"
    ],
    mapQuery: "Vavar Kaprada Valsad Gujarat"
  },
  {
    id: "dabhadi-dam-kaprada",
    name: "Dabhadi Check Dam",
    area: "Kaprada Taluka, Valsad",
    distance: "~33 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "Aug – Jan",
    categories: ["waterfalls", "hidden"],
    badge: "Kaprada Taluka",
    images: ["images/dam-lake.jpg", "images/ghat-stream.jpg"],
    desc: "Small scenic check dam in Kaprada surrounded by green hills and quiet tribal hamlets.",
    highlights: [
      "Calm water reflections",
      "Peaceful picnic spot",
      "Green hill backdrop"
    ],
    mapQuery: "Dabhadi Kaprada Valsad Gujarat"
  },
  {
    id: "mograwadi-lake-valsad",
    name: "Mograwadi & Jujwa Lakefront",
    area: "Valsad Taluka, Valsad",
    distance: "~27 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["hidden"],
    badge: "Valsad Taluka",
    images: ["images/dam-lake.jpg"],
    desc: "Quiet local lakefront near Valsad town, ideal for evening walks and birdwatching.",
    highlights: [
      "Peaceful lakeside benches",
      "Easy access from Valsad",
      "Calm sunset spot"
    ],
    mapQuery: "Mograwadi Valsad Gujarat"
  },
  {
    id: "dhanori-river-valsad",
    name: "Dhanori Auranga Riverbend",
    area: "Valsad Taluka, Valsad",
    distance: "~20 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "Jul – Feb",
    categories: ["hidden", "waterfalls"],
    badge: "Valsad Taluka",
    images: ["images/ghat-stream.jpg"],
    desc: "Scenic bend of the Auranga River near Dhanori with green orchards and quiet banks.",
    highlights: [
      "Peaceful riverfront",
      "Surrounded by mango orchards",
      "Great for cycling"
    ],
    mapQuery: "Dhanori Valsad Gujarat"
  },
  {
    id: "orwad-coast-pardi",
    name: "Orwad & Motiwada Coast",
    area: "Pardi Taluka, Valsad",
    distance: "~32 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "hidden"],
    badge: "Pardi Taluka",
    images: ["images/beaches.jpg"],
    desc: "Quiet coastal village stretch in Pardi taluka with clean sands and gentle sea breeze.",
    highlights: [
      "Uncrowded beach",
      "Peaceful evening walk",
      "Close to Pardi"
    ],
    mapQuery: "Orwad Pardi Valsad Gujarat"
  },
  {
    id: "sonwada-lake-pardi",
    name: "Sonwada & Rohina Lake",
    area: "Pardi Taluka, Valsad",
    distance: "~29 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["hidden"],
    badge: "Pardi Taluka",
    images: ["images/dam-lake.jpg"],
    desc: "Serene village lake in Pardi taluka surrounded by green fields and palm trees.",
    highlights: [
      "Calm water views",
      "Quiet rural atmosphere",
      "Great for morning walks"
    ],
    mapQuery: "Rohina Pardi Valsad Gujarat"
  },
  {
    id: "kachigam-park-vapi",
    name: "Kachigam Green Belt",
    area: "Vapi – Daman Border",
    distance: "~39 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["hidden"],
    badge: "Vapi Taluka",
    images: ["images/real-vansda.jpg"],
    desc: "Green rural-border stretch between Vapi and Daman with quiet roads and palm groves.",
    highlights: [
      "Quick green escape near Vapi",
      "Easy route to Daman",
      "Peaceful morning drive"
    ],
    mapQuery: "Kachigam Vapi Valsad Gujarat"
  },
  {
    id: "namdha-river-vapi",
    name: "Namdha Riverfront, Vapi",
    area: "Vapi Taluka, Valsad",
    distance: "~37 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "Jul – Feb",
    categories: ["hidden"],
    badge: "Vapi Taluka",
    images: ["images/ghat-stream.jpg"],
    desc: "Quiet riverfront pocket near Namdha in Vapi taluka, green and breezy after monsoon.",
    highlights: [
      "Calm riverside views",
      "Close to Vapi–Silvassa road",
      "Zero crowd"
    ],
    mapQuery: "Namdha Vapi Valsad Gujarat"
  },
  {
    id: "dehri-beach-umbergaon",
    name: "Dehri & Govada Coast",
    area: "Umbergaon Taluka, Valsad",
    distance: "~67 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Oct – Mar",
    categories: ["beaches", "hidden"],
    badge: "Umbergaon Taluka",
    images: ["images/beaches.jpg", "images/real-tithal-sunset.jpg"],
    desc: "Secluded coastal stretch near Umbergaon with wide sands and peaceful Arabian Sea sunsets.",
    highlights: [
      "Untouched sandy shore",
      "Quiet sunset views",
      "Close to Umbergaon Beach"
    ],
    mapQuery: "Dehri Umbergaon Valsad Gujarat"
  },
  {
    id: "manda-hills-umbergaon",
    name: "Manda & Zaroli Hillocks",
    area: "Umbergaon Taluka, Valsad",
    distance: "~60 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "Jul – Feb",
    categories: ["hills", "hidden"],
    badge: "Umbergaon Taluka",
    images: ["images/hilltop.jpg"],
    desc: "Gentle green hillocks near Zaroli in Umbergaon taluka, lush during monsoon.",
    highlights: [
      "Scenic countryside views",
      "Quiet morning walk",
      "Close to NH-48"
    ],
    mapQuery: "Zaroli Umbergaon Valsad Gujarat"
  },
  {
    id: "bhensdara-dang-falls",
    name: "Bhensdara Forest Stream",
    area: "Dang Forest",
    distance: "~70 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Jul – Nov",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Dang Forest",
    images: ["images/ghat-stream.jpg", "images/waterfalls.jpg"],
    desc: "Clear mountain stream in Dang's interior forest, ideal for post-monsoon nature walks.",
    highlights: [
      "Pristine forest water",
      "Dense bamboo surroundings",
      "Offbeat Dang trail"
    ],
    mapQuery: "Dang Forest Gujarat"
  },
  {
    id: "kalibel-forest-dang",
    name: "Kalibel Forest & Eco Trail",
    area: "Kalibel, Dang District",
    distance: "~76 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Feb",
    categories: ["hills", "hidden"],
    badge: "Dang Forest",
    images: ["images/real-vansda-2.jpg", "images/hero-hills.jpg"],
    desc: "Deep forest village in Dang near Purna Sanctuary, famous for tall teak trees and quiet jungle roads.",
    highlights: [
      "Untouched Sahyadri woodland",
      "Rich birdlife",
      "Gateway to Mahal & Girmal"
    ],
    mapQuery: "Kalibel Dang Gujarat"
  },
  {
    id: "khergam-hills-navsari",
    name: "Khergam & Bahej Hillocks",
    area: "Khergam, Navsari District",
    distance: "~16 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1 hr",
    season: "Jul – Feb",
    categories: ["hills", "hidden"],
    badge: "Dharampur Border",
    images: ["images/hilltop.jpg"],
    desc: "Green hillocks and orchard-lined roads on the Dharampur–Khergam border, scenic during monsoon and winter.",
    highlights: [
      "Quick 20-min drive from Dharampur",
      "Lush green countryside",
      "Peaceful evening views"
    ],
    mapQuery: "Khergam Navsari Gujarat"
  },
  {
    id: "amdha-hill-kaprada",
    name: "Amdha Hill Viewpoint",
    area: "Kaprada Taluka, Valsad",
    distance: "~36 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5–2 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Kaprada Taluka",
    images: ["images/hero-hills.jpg", "images/hilltop.jpg"],
    desc: "Emerging tribal hill-tourism spot in Kaprada taluka surrounded by deep green valleys and monsoon mist.",
    highlights: [
      "Panoramic valley views in Kaprada",
      "Lush green Sahyadri slopes",
      "Quiet offbeat hill drive"
    ],
    mapQuery: "Amdha Kaprada Valsad Gujarat"
  },
  {
    id: "matuniya-waterfall-kaprada",
    name: "Matuniya Waterfall",
    area: "Matuniya, Kaprada Taluka",
    distance: "~38 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Kaprada Taluka",
    images: ["images/waterfalls.jpg", "images/ghat-stream.jpg"],
    desc: "Pristine and accessible natural cascade in Matuniya village of Kaprada, surrounded by deep green valley views.",
    highlights: [
      "Safe, scenic monsoon waterfall",
      "Surrounded by lush Kaprada hills",
      "Great for nature photography"
    ],
    mapQuery: "Matuniya Waterfall Kaprada Valsad"
  },
  {
    id: "mandva-waterfall-kaprada",
    name: "Mandva Waterfall",
    area: "Mandva, Kaprada Taluka",
    distance: "~37 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon"],
    badge: "Kaprada Taluka",
    images: ["images/waterfalls.jpg", "images/ghat-stream.jpg"],
    desc: "Popular cascading waterfall in Mandva, Kaprada, drawing monsoon nature lovers for its roaring white-water drop.",
    highlights: [
      "Strong monsoon cascade",
      "Green forest backdrop",
      "Pairs with Mandva Hills"
    ],
    mapQuery: "Mandva Waterfall Kaprada Valsad"
  },
  {
    id: "chandra-panchal-waterfalls-kaprada",
    name: "Chandra & Panchal Waterfalls",
    area: "Kaprada Taluka, Valsad",
    distance: "~42 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Kaprada Taluka",
    images: ["images/ghat-stream.jpg", "images/waterfalls.jpg"],
    desc: "Hidden jungle cascades in the Kaprada interior (Cherrapunji of Gujarat), offering raw, untouched monsoon beauty.",
    highlights: [
      "Offbeat interior forest waterfalls",
      "Crystal-clear hill streams",
      "Zero commercial crowd"
    ],
    mapQuery: "Kaprada Waterfalls Valsad Gujarat"
  },
  {
    id: "vadoli-waterfall-kaprada",
    name: "Vadoli Waterfall",
    area: "Vadoli, Kaprada Taluka",
    distance: "~41 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Kaprada Taluka",
    images: ["images/waterfalls.jpg"],
    desc: "Lesser-known monsoon waterfall near Vadoli in Kaprada, tucked inside dense green forest trails.",
    highlights: [
      "Untouched rural waterfall",
      "Refreshing monsoon mist",
      "Quiet nature escape"
    ],
    mapQuery: "Vadoli Kaprada Valsad Gujarat"
  },
  {
    id: "dandval-hill-dharampur",
    name: "Dandval Hill Station (Tale Hill)",
    area: "Dharampur Taluka, Valsad",
    distance: "~24 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Mini Mahabaleshwar",
    images: ["images/hero-hills.jpg", "images/hilltop.jpg"],
    desc: "Emerging, lesser-known misty hill pocket near Dharampur offering rugged Sahyadri ridges, thick monsoon fog, and mini-Mahabaleshwar vibes.",
    highlights: [
      "Misty mountain ridges & valley views",
      "Offbeat alternative to Wilson Hills",
      "Lush green monsoon trails"
    ],
    mapQuery: "Dandval Dharampur Valsad Gujarat"
  },
  {
    id: "devli-madi-cave-temple",
    name: "Devli Madi Cave Temple",
    area: "Dharampur – Dang Belt",
    distance: "~30 km from Dharampur",
    timing: "6:00 AM – 7:00 PM",
    fee: "Free",
    duration: "1–1.5 hrs",
    season: "All Year",
    categories: ["spiritual", "hidden"],
    badge: "Natural Cave Shrine",
    images: ["images/spiritual.jpg", "images/heritage.jpg"],
    desc: "A unique local spiritual site featuring a revered shrine nestled directly inside a natural rock cave structure.",
    highlights: [
      "Authentic natural cave temple (Gufa Mandir)",
      "Peaceful forest surroundings",
      "Deeply revered by local communities"
    ],
    mapQuery: "Devli Madi Temple Dharampur Gujarat"
  },
  {
    id: "faladhra-jalaram-dham",
    name: "Faladhra Jalaram Dham",
    area: "Faladhra, Dharampur Taluka",
    distance: "~14 km from Dharampur",
    timing: "6:00 AM – 8:00 PM",
    fee: "Free",
    duration: "1 hr",
    season: "All Year",
    categories: ["spiritual", "hidden", "oneday"],
    badge: "Riverside Mandir",
    images: ["images/spiritual.jpg", "images/ghat-stream.jpg"],
    desc: "A serene Jalaram Bapa temple uniquely positioned right beside and amidst a flowing river stream in Dharampur taluka.",
    highlights: [
      "Scenic river-stream temple setting",
      "Calm, meditative atmosphere",
      "Easy short drive from Dharampur"
    ],
    mapQuery: "Faladhra Jalaram Dham Dharampur Valsad"
  },
  {
    id: "sisumal-waterfall-dharampur",
    name: "Sisumal Forest Waterfall",
    area: "Dharampur – Pangarbari",
    distance: "~23 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5–2 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Dharampur Taluka",
    images: ["images/waterfalls.jpg", "images/ghat-stream.jpg"],
    desc: "Lesser-known forest stream and seasonal monsoon waterfall hidden inside the Dharampur–Pangarbari green belt.",
    highlights: [
      "Untouched jungle cascade",
      "Surrounded by dense teak forest",
      "Great for monsoon exploration"
    ],
    mapQuery: "Sisumal Dharampur Valsad Gujarat"
  },
  {
    id: "pandava-caves-dang",
    name: "Pandava Caves (Pandav Gufa)",
    area: "Dang Forest",
    distance: "~75 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1.5 hrs",
    season: "Oct – Mar",
    categories: ["heritage", "hidden"],
    badge: "Ancient Rock Caves",
    images: ["images/heritage.jpg", "images/real-vansda-2.jpg"],
    desc: "Rock-cut shelters and natural caves deep in the Dang forests, linked by local legend to the exile period of the Pandavas.",
    highlights: [
      "Historic rock-cut cave shelters",
      "Deep forest trek & mythological lore",
      "Offbeat heritage stop in Dang"
    ],
    mapQuery: "Pandava Caves Dang Gujarat"
  }
];

const VISUAL_CATS = [
  { id: "all", img: "images/hero-hills.jpg", en: "All Places", gu: "બધા સ્થળો", hi: "सभी स्थान" },
  { id: "hills", img: "images/hilltop.jpg", en: "Hill Stations", gu: "હિલ સ્ટેશન", hi: "हिल स्टेशन" },
  { id: "waterfalls", img: "images/waterfalls.jpg", en: "Waterfalls & Dams", gu: "ધોધ અને ડેમ", hi: "झरने और डैम" },
  { id: "beaches", img: "images/real-tithal.jpg", en: "Beaches", gu: "દરિયાકિનારા", hi: "समुद्र तट" },
  { id: "spiritual", img: "images/real-raj-sabhagruh.jpg", en: "Temples & Ashrams", gu: "મંદિરો અને આશ્રમ", hi: "मंदिर और आश्रम" },
  { id: "heritage", img: "images/heritage.jpg", en: "Museums & Wildlife", gu: "મ્યુઝિયમ અને જંગલ", hi: "म्यूज़ियम और जंगल" }
];

const FILTERS = [
  { id: "all", en: "All Places", gu: "બધા સ્થળો", hi: "सभी स्थान" },
  { id: "hills", en: "Hills & Views", gu: "હિલ સ્ટેશન", hi: "पहाड़ और व्यू" },
  { id: "waterfalls", en: "Waterfalls & Dams", gu: "ધોધ અને ડેમ", hi: "झरने और डैम" },
  { id: "beaches", en: "Beaches", gu: "દરિયાકિનારા", hi: "समुद्र तट" },
  { id: "spiritual", en: "Temples & Spiritual", gu: "મંદિરો અને આધ્યાત્મિક", hi: "मंदिर और आध्यात्मिक" },
  { id: "heritage", en: "Heritage & Wildlife", gu: "વારસો અને વન્યજીવન", hi: "विरासत और वन्यजीव" },
  { id: "monsoon", en: "Monsoon Special", gu: "ચોમાસા સ્પેશિયલ", hi: "मानसून स्पेशल" },
  { id: "oneday", en: "1-Day Trip", gu: "૧ દિવસની ટ્રિપ", hi: "1-दिन की ट्रिप" },
  { id: "hidden", en: "Hidden Gems", gu: "ઓફબીટ સ્થળો", hi: "ऑफबीट जगहें" }
];

const GALLERY_SHOWCASE = [
  { placeId: "tithal-beach", img: "images/real-tithal.jpg", caption: "Tithal Beach, Valsad" },
  { placeId: "shrimad-rajchandra-ashram", img: "images/real-raj-sabhagruh.jpg", caption: "Raj Sabhagruh, Dharampur" },
  { placeId: "parnera-hills", img: "images/real-parnera-fort.jpg", caption: "Parnera Hill Fort, Valsad" },
  { placeId: "wilson-hills", img: "images/hilltop.jpg", caption: "Wilson Hills Chhatri" },
  { placeId: "bilpudi-waterfalls", img: "images/waterfalls.jpg", caption: "Monsoon Waterfalls, Dharampur" },
  { placeId: "pangarbari-vansda", img: "images/real-vansda.jpg", caption: "Vansda Forest Reserve" },
  { placeId: "district-science-centre", img: "images/science-centre.jpg", caption: "District Science Centre" },
  { placeId: "tithal-beach", img: "images/real-tithal-sunset.jpg", caption: "Sunset at Tithal Coast" }
];

const I18N = {
  en: {
    navExplore: "Categories",
    navPlaces: "Top Places",
    navDharampurPage: "Dharampur Story",
    navGallery: "Photo Gallery",
    navItineraries: "Trip Plans",
    myTrip: "Saved Trip",
    eyebrow: "South Gujarat • Sahyadri Hills & Arabian Coast",
    heroTitle: "Explore the Best Places in Dharampur & Valsad",
    heroDesc: "Misty Wilson Hills, cascading monsoon waterfalls in Bilpudi & Kaprada, black-sand sunsets at Tithal Beach, royal heritage at Lady Wilson Museum, and tranquil temples — complete with photos, timings, distances & travel plans.",
    ctaExplore: "Browse 160 Places",
    statHills: "Wilson Hills Altitude",
    statDist: "Valsad to Dharampur",
    statPlaces: "Hills, Falls, Beaches & Temples",
    statSeason: "Monsoon & Winter Best",
    catTitle: "Explore by Experience",
    catSub: "Pick a travel vibe to filter destinations below.",
    placesTitle: "Top Tourist Places Around Dharampur & Valsad",
    placesSub: "Real photos, visiting hours, entry fees, and distances at a glance.",
    galleryTitle: "Photo Showcase — Dharampur & Valsad",
    gallerySub: "Click any photo to view full size and place details.",
    sortFeatured: "Sort: Must-Visit First",
    sortMonsoon: "Sort: Monsoon Special",
    sortOneDay: "Sort: Quick 1-Day Trip",
    searchPlaceholder: "Search Wilson Hills, Tithal Beach, Waterfall, Museum...",
    emptyState: 'No matching places found. Try clearing your search or choosing "All Places".',
    itinTitle: "Curated 1-Day & Weekend Itineraries",
    itinSub: "Time-tested routes starting from Valsad or Dharampur.",
    itin1Title: "Wilson Hills, Waterfalls & Town Heritage",
    itin1Body: "7:30 AM drive to Wilson Hills (Marble Chhatri & viewpoints) → Monsoon stop at Bilpudi or Shankar Waterfall → Barumal Mahadev Temple → Afternoon visit to Lady Wilson Museum (10:30 AM–5 PM), District Science Centre & Shrimad Rajchandra Ashram.",
    itin2Title: "Hills + Coastal Valsad & Udvada",
    itin2Body: "Day 1: Lady Wilson Museum, Shrimad Rajchandra Ashram, waterfalls & Wilson Hills sunset. Day 2: Morning trek at Parnera Hill Fort, afternoon at Tadkeshwar Temple & Tithal Beach sunset, or coastal drive to Udvada & Nargol Beach.",
    itin3Title: "Kaprada, Vansda & Dang Falls Trail",
    itin3Body: 'Explore Kaprada’s lush forest canopy ("Cherrapunji of Gujarat"), hidden ghat cascades (Chichozar & Panch Pavli), Vansda National Park forest drive, and continue to Don Hill Station or Gira / Girmal Waterfalls.',
    guideTitle: "Distance Matrix & Essential Travel Info",
    guideSub: "Verified distances, connectivity, and seasonal tips.",
    tip1Title: "How to Reach",
    tip1Body: "Valsad Railway Station (Western Railway Mumbai–Ahmedabad route) is the main railhead. From Valsad, frequent buses, shared jeeps, and taxis connect to Dharampur (~45 min). For Wilson Hills and interior waterfalls, a car or two-wheeler is best.",
    tip2Title: "Best Season to Visit",
    tip2Body: "Monsoon (July–October) transforms Wilson Hills, Bilpudi, Kaprada, and Dang into misty green valleys with flowing waterfalls. Winter (November–February) offers clear skies for viewpoints, Parnera trek, museums, and beaches.",
    tip3Title: "Smart Travel Tips",
    tip3Body: "Carry cash and drinking water when entering Kaprada or Dang forest roads where mobile network drops. Check Lady Wilson Museum timings (10:30 AM–5 PM) before visiting, wear grip footwear at waterfalls, and respect local tribal & temple etiquette.",
    footerText: "Dharampur & Valsad Travel Guide — dharampur.work.gd",
    highlightsHeading: "Top Things to See & Do",
    drawerTitle: "Saved Trip Planner",
    copyTrip: "Copy Trip Plan",
    copiedTrip: "Copied!",
    clearTrip: "Clear",
    emptyTrip: "No places saved yet. Click \"+ Save\" on any place card to build your custom trip.",
    exploreBtn: "View Photos & Guide",
    saveBtn: "+ Save",
    savedBtn: "✓ Saved",
    openGoogleMaps: "Get Directions on Google Maps",
    lblTiming: "Timings",
    lblFee: "Entry Fee",
    lblDuration: "Duration",
    lblDistance: "Distance",
    bestSeason: "Best:",
    showing: (n) => `Showing ${n} place${n === 1 ? "" : "s"}`,
    countLabel: (n) => `${n} places`,
    photosLabel: (n) => `${n} photo${n > 1 ? "s" : ""}`,
    tripCountText: (n) => `${n} place${n === 1 ? "" : "s"} in your trip`
  },
  gu: {
    navExplore: "કેટેગરી",
    navPlaces: "ટોચના સ્થળો",
    navDharampurPage: "ધરમપુર પરિચય",
    navGallery: "ફોટો ગેલેરી",
    navItineraries: "ટ્રિપ પ્લાન",
    myTrip: "સેવ કરેલ ટ્રિપ",
    eyebrow: "દક્ષિણ ગુજરાત • સહ્યાદ્રિ પર્વતો અને અરબી સમુદ્ર",
    heroTitle: "ધરમપુર અને વલસાડના શ્રેષ્ઠ પ્રવાસન સ્થળો",
    heroDesc: "વિલ્સન હિલ્સની ધુમ્મસભરી ખીણો, બિલપુડી અને કપરાડાના ધોધ, તિથલ બીચનો સૂર્યાસ્ત, લેડી વિલ્સન મ્યુઝિયમ અને શાંત મંદિરો — ફોટા, સમય, ફી અને અંતરની સંપૂર્ણ માહિતી સાથે.",
    ctaExplore: "૧૬૦ સ્થળો જુઓ",
    statHills: "વિલ્સન હિલ્સ ઊંચાઈ",
    statDist: "વલસાડથી ધરમપુર",
    statPlaces: "હિલ્સ, ધોધ, બીચ અને મંદિરો",
    statSeason: "ચોમાસું અને શિયાળો શ્રેષ્ઠ",
    catTitle: "અનુભવ મુજબ શોધો",
    catSub: "નીચેથી તમારી પસંદગીની કેટેગરી પસંદ કરો.",
    placesTitle: "ધરમપુર અને વલસાડના મુખ્ય પ્રવાસન સ્થળો",
    placesSub: "વાસ્તવિક ફોટા, સમય, એન્ટ્રી ફી અને અંતરની માહિતી એક નજરે.",
    galleryTitle: "ફોટો ગેલેરી — ધરમપુર અને વલસાડ",
    gallerySub: "ફોટો મોટો જોવા અને સ્થળની વિગત માટે ક્લિક કરો.",
    sortFeatured: "ક્રમ: મુખ્ય સ્થળો",
    sortMonsoon: "ક્રમ: ચોમાસા સ્પેશિયલ",
    sortOneDay: "ક્રમ: ૧ દિવસની ટ્રિપ",
    searchPlaceholder: "વિલ્સન હિલ્સ, તિથલ બીચ, ધોધ, મ્યુઝિયમ શોધો...",
    emptyState: "કોઈ સ્થળ મળ્યું નથી. શોધ બદલો અથવા 'બધા સ્થળો' પસંદ કરો.",
    itinTitle: "૧ દિવસ અને વીકએન્ડ ટ્રિપ પ્લાન",
    itinSub: "વલસાડ અથવા ધરમપુરથી સરળ પ્રવાસ રૂટ.",
    itin1Title: "વિલ્સન હિલ્સ, ધોધ અને હેરિટેજ (૧ દિવસ)",
    itin1Body: "સવારે વિલ્સન હિલ્સ → બિલપુડી અથવા શંકર ધોધ → બરુમાળ મહાદેવ મંદિર → બપોરે લેડી વિલ્સન મ્યુઝિયમ (૧૦:૩૦–૫), સાયન્સ સેન્ટર અને શ્રીમદ રાજચંદ્ર આશ્રમ.",
    itin2Title: "હિલ્સ + વલસાડ બીચ અને ઉદવાડા (૨ દિવસ)",
    itin2Body: "દિવસ ૧: ધરમપુર મ્યુઝિયમ, આશ્રમ, ધોધ અને વિલ્સન હિલ્સ સનસેટ. દિવસ ૨: પારનેરા હિલ કિલ્લો, તડકેશ્વર મંદિર, તિથલ બીચ અથવા ઉદવાડા અને નારગોલ બીચ.",
    itin3Title: "કપરાડા, વાંસદા અને ડાંગ ફોરેસ્ટ ટ્રેઇલ",
    itin3Body: "ગુજરાતનું ચેરાપૂંજી કપરાડા, ચિચોઝર અને પાંચ પાવલી ધોધ, વાંસદા નેશનલ પાર્ક અને ડોન હિલ સ્ટેશન અથવા ગિરમાળ/ગીરા ધોધ.",
    guideTitle: "અંતર અને જરૂરી ટ્રાવેલ માહિતી",
    guideSub: "મુખ્ય શહેરોથી અંતર અને ઉપયોગી ટિપ્સ.",
    tip1Title: "કેવી રીતે પહોંચવું",
    tip1Body: "વલસાડ રેલવે સ્ટેશન મુખ્ય જંકશન છે. અહીંથી ધરમપુર (~૪૫ મિનિટ) માટે બસ અને ટેક્સી મળે છે; અંદરના ધોધ જોવા પોતાનું વાહન વધુ સારું રહે છે.",
    tip2Title: "ફરવાનો શ્રેષ્ઠ સમય",
    tip2Body: "ચોમાસામાં (જુલાઈ–ઓક્ટોબર) હરિયાળી અને ધોધ ખીલી ઉઠે છે. શિયાળામાં (નવેમ્બર–ફેબ્રુઆરી) સાફ આકાશ અને સુખદ વાતાવરણ રહે છે.",
    tip3Title: "ઉપયોગી ટિપ્સ",
    tip3Body: "કપરાડા કે ડાંગના જંગલમાં નેટવર્ક ન હોવાથી રોકડ અને પાણી સાથે રાખો. મ્યુઝિયમનો સમય (૧૦:૩૦–૫) ચેક કરીને જાઓ.",
    footerText: "ધરમપુર અને વલસાડ ટ્રાવેલ ગાઈડ — dharampur.work.gd",
    highlightsHeading: "જોવા અને કરવા જેવું",
    drawerTitle: "સેવ કરેલ ટ્રિપ પ્લાનર",
    copyTrip: "ટ્રિપ પ્લાન કોપી કરો",
    copiedTrip: "કોપી થઈ ગયું!",
    clearTrip: "સાફ કરો",
    emptyTrip: "હજુ કોઈ સ્થળ સેવ કર્યું નથી. કોઈપણ કાર્ડ પર '+ સેવ' દબાવો.",
    exploreBtn: "ફોટા અને વિગતો જુઓ",
    saveBtn: "+ સેવ",
    savedBtn: "✓ સેવ",
    openGoogleMaps: "Google Maps માં રસ્તો જુઓ",
    lblTiming: "સમય",
    lblFee: "એન્ટ્રી ફી",
    lblDuration: "સમયગાળો",
    lblDistance: "અંતર",
    bestSeason: "શ્રેષ્ઠ:",
    showing: (n) => `${n} સ્થળો બતાવે છે`,
    countLabel: (n) => `${n} સ્થળો`,
    photosLabel: (n) => `${n} ફોટા`,
    tripCountText: (n) => `${n} સ્થળો પસંદ કર્યા`
  },
  hi: {
    navExplore: "कैटेगरी",
    navPlaces: "प्रमुख स्थान",
    navDharampurPage: "धरमपुर परिचय",
    navGallery: "फोटो गैलरी",
    navItineraries: "ट्रिप प्लान",
    myTrip: "सेव की गई ट्रिप",
    eyebrow: "दक्षिण गुजरात • सह्याद्रि पहाड़ियाँ और अरब सागर तट",
    heroTitle: "धरमपुर और वलसाड की बेहतरीन घूमने की जगहें",
    heroDesc: "विल्सन हिल्स की धुंध भरी पहाड़ियाँ, बिलपुडी और कपराडा के झरने, तीथल बीच का सनसेट, लेडी विल्सन म्यूज़ियम और शांत मंदिर — फोटो, समय, एंट्री फीस और दूरी की पूरी जानकारी के साथ।",
    ctaExplore: "160 जगहें देखें",
    statHills: "विल्सन हिल्स ऊँचाई",
    statDist: "वलसाड से धरमपुर",
    statPlaces: "हिल्स, झरने, बीच और मंदिर",
    statSeason: "मानसून और सर्दी बेस्ट",
    catTitle: "एक्सपीरियंस के हिसाब से चुनें",
    catSub: "नीचे अपनी पसंद की कैटेगरी पर क्लिक करें।",
    placesTitle: "धरमपुर और वलसाड के प्रमुख पर्यटन स्थल",
    placesSub: "असली फोटो, खुलने का समय, एंट्री फीस और दूरी एक नज़र में।",
    galleryTitle: "फोटो शोकेस — धरमपुर और वलसाड",
    gallerySub: "फोटो बड़ा देखने और पूरी जानकारी के लिए क्लिक करें।",
    sortFeatured: "क्रम: प्रमुख स्थान",
    sortMonsoon: "क्रम: मानसून स्पेशल",
    sortOneDay: "क्रम: 1-दिन की ट्रिप",
    searchPlaceholder: "विल्सन हिल्स, तीथल बीच, झरना, म्यूज़ियम खोजें...",
    emptyState: 'कोई जगह नहीं मिली। सर्च साफ़ करें या "सभी स्थान" चुनें।',
    itinTitle: "1-दिन और वीकेंड ट्रिप प्लान",
    itinSub: "वलसाड या धरमपुर से शुरू होने वाले आसान रूट।",
    itin1Title: "विल्सन हिल्स, झरने और हेरिटेज (1 दिन)",
    itin1Body: "सुबह विल्सन हिल्स → बिलपुडी या शंकर झरना → बरुमाल महादेव मंदिर → दोपहर में लेडी विल्सन म्यूज़ियम (10:30 AM–5 PM), साइंस सेंटर और श्रीमद राजचंद्र आश्रम।",
    itin2Title: "हिल्स + वलसाड बीच और उदवाड़ा (2 दिन)",
    itin2Body: "दिन 1: लेडी विल्सन म्यूज़ियम, आश्रम, झरने और विल्सन हिल्स सनसेट। दिन 2: पारनेरा हिल किला, तड़केश्वर मंदिर, तीथल बीच या उदवाड़ा और नारगोल बीच।",
    itin3Title: "कपराडा, वांसदा और डांग फॉल्स ट्रेल",
    itin3Body: "गुजरात का चेरापूंजी कपराडा, चिचोज़र और पांच पावली झरने, वांसदा नेशनल पार्क और डॉन हिल स्टेशन या गिरमाल/गीरा झरना।",
    guideTitle: "दूरी और ज़रूरी ट्रैवल जानकारी",
    guideSub: "प्रमुख शहरों से दूरी, ट्रांसपोर्ट और मौसम की जानकारी।",
    tip1Title: "कैसे पहुँचें",
    tip1Body: "वलसाड रेलवे स्टेशन मुख्य रेल जंक्शन है। यहाँ से धरमपुर (~45 मिनट) के लिए बस व टैक्सी आसानी से मिलती हैं; अंदरूनी झरनों के लिए अपनी गाड़ी बेहतर रहती है।",
    tip2Title: "घूमने का सबसे अच्छा समय",
    tip2Body: "मानसून (जुलाई–अक्टूबर) में हरियाली और झरने अपने चरम पर होते हैं। सर्दी (नवंबर–फरवरी) में मौसम सुहावना और नज़ारे बिल्कुल साफ़ रहते हैं।",
    tip3Title: "स्मार्ट ट्रैवल टिप्स",
    tip3Body: "कपराडा या डांग के जंगल में नेटवर्क कम रहता है, इसलिए कैश और पानी साथ रखें। म्यूज़ियम का समय (10:30 AM–5 PM) देखकर निकलें।",
    footerText: "धरमपुर और वलसाड ट्रैवल गाइड — dharampur.work.gd",
    highlightsHeading: "देखने और करने लायक खास बातें",
    drawerTitle: "सेव की गई ट्रिप प्लानर",
    copyTrip: "ट्रिप प्लान कॉपी करें",
    copiedTrip: "कॉपी हो गया!",
    clearTrip: "साफ़ करें",
    emptyTrip: "अभी कोई जगह सेव नहीं की गई। किसी भी कार्ड पर '+ सेव' दबाएं।",
    exploreBtn: "फोटो और गाइड देखें",
    saveBtn: "+ सेव",
    savedBtn: "✓ सेव",
    openGoogleMaps: "Google Maps पर रास्ता देखें",
    lblTiming: "समय",
    lblFee: "एंट्री फीस",
    lblDuration: "अवधि",
    lblDistance: "दूरी",
    bestSeason: "बेस्ट:",
    showing: (n) => `${n} जगहें दिख रही हैं`,
    countLabel: (n) => `${n} जगहें`,
    photosLabel: (n) => `${n} फोटो`,
    tripCountText: (n) => `${n} जगहें आपकी ट्रिप में हैं`
  }
};

let currentLang = "en";
let activeFilter = "all";
let searchQuery = "";
let sortMode = "featured";
let visibleLimit = 24;
let savedIds = JSON.parse(localStorage.getItem("dharampur_trip_ids") || "[]");
let activeModalPlace = null;

const visualCatsEl = document.getElementById("visualCats");
const filterBar = document.getElementById("filterBar");
const placesGrid = document.getElementById("placesGrid");
const loadMoreWrap = document.getElementById("loadMoreWrap");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const photoGalleryEl = document.getElementById("photoGallery");
const heroSearchInput = document.getElementById("heroSearchInput");
const sortSelect = document.getElementById("sortSelect");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

const placeModal = document.getElementById("placeModal");
const tripDrawer = document.getElementById("tripDrawer");
const tripCountBadge = document.getElementById("tripCountBadge");
const tripList = document.getElementById("tripList");
const drawerSub = document.getElementById("drawerSub");
const copyTripBtn = document.getElementById("copyTripBtn");

function mapUrlFor(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`;
}

function saveTripStorage() {
  localStorage.setItem("dharampur_trip_ids", JSON.stringify(savedIds));
  tripCountBadge.textContent = String(savedIds.length);
  renderTripDrawer();
}

function toggleTripId(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((x) => x !== id);
  } else {
    savedIds.push(id);
  }
  saveTripStorage();
  renderCards();
  if (activeModalPlace && activeModalPlace.id === id) {
    updateModalTripButton(activeModalPlace);
  }
}

function getFilteredPlaces() {
  const q = searchQuery.trim().toLowerCase();
  const list = PLACES.filter((p) => {
    const matchesFilter = activeFilter === "all" || p.categories.includes(activeFilter);
    if (!matchesFilter) return false;
    if (!q) return true;
    const blob = `${p.name} ${p.area} ${p.badge} ${p.desc} ${p.highlights.join(" ")}`.toLowerCase();
    return blob.includes(q);
  });

  if (sortMode === "monsoon") {
    return [...list].sort((a, b) => Number(b.categories.includes("monsoon")) - Number(a.categories.includes("monsoon")));
  }
  if (sortMode === "oneday") {
    return [...list].sort((a, b) => Number(b.categories.includes("oneday")) - Number(a.categories.includes("oneday")));
  }
  return list;
}

function renderVisualCats() {
  const dict = I18N[currentLang];
  visualCatsEl.innerHTML = "";
  VISUAL_CATS.forEach((vc) => {
    const count = vc.id === "all" ? PLACES.length : PLACES.filter((p) => p.categories.includes(vc.id)).length;
    const card = document.createElement("div");
    card.className = `vcat${activeFilter === vc.id ? " active" : ""}`;
    card.innerHTML = `
      <img src="${vc.img}" alt="${vc[currentLang]}" loading="lazy" />
      <div class="vcat-overlay">
        <strong>${vc[currentLang]}</strong>
        <span>${dict.countLabel(count)}</span>
      </div>
    `;
    card.addEventListener("click", () => {
      activeFilter = vc.id;
      visibleLimit = 24;
      renderVisualCats();
      renderFilters();
      renderCards();
      document.getElementById("places").scrollIntoView({ behavior: "smooth" });
    });
    visualCatsEl.appendChild(card);
  });
}

function renderFilters() {
  filterBar.innerHTML = "";
  FILTERS.forEach((f) => {
    const btn = document.createElement("button");
    btn.className = `filter-btn${f.id === activeFilter ? " active" : ""}`;
    btn.textContent = f[currentLang];
    btn.addEventListener("click", () => {
      activeFilter = f.id;
      visibleLimit = 24;
      renderVisualCats();
      renderFilters();
      renderCards();
    });
    filterBar.appendChild(btn);
  });
}

function renderCards() {
  const dict = I18N[currentLang];
  const filtered = getFilteredPlaces();
  const visible = filtered.slice(0, visibleLimit);
  placesGrid.innerHTML = "";
  const frag = document.createDocumentFragment();

  visible.forEach((p) => {
    const isSaved = savedIds.includes(p.id);
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-media" data-open-modal="${p.id}">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy" decoding="async" />
        <div class="card-media-badges">
          <span class="tag">${p.badge}</span>
          <span class="tag warm">${dict.bestSeason} ${p.season}</span>
        </div>
        ${p.images.length > 1 ? `<span class="photo-count">${dict.photosLabel(p.images.length)}</span>` : ""}
      </div>
      <div class="card-content">
        <div>
          <h3 data-open-modal="${p.id}">${p.name}</h3>
          <div class="card-area">${p.area}</div>
        </div>
        <p>${p.desc}</p>
        <div class="card-meta-grid">
          <div class="meta-cell"><small>${dict.lblDistance}</small><strong>${p.distance}</strong></div>
          <div class="meta-cell"><small>${dict.lblTiming}</small><strong>${p.timing}</strong></div>
          <div class="meta-cell"><small>${dict.lblFee}</small><strong>${p.fee}</strong></div>
          <div class="meta-cell"><small>${dict.lblDuration}</small><strong>${p.duration}</strong></div>
        </div>
        <ul class="highlights">
          ${p.highlights.slice(0, 2).map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <div class="card-foot">
          <button class="explore-btn" type="button" data-open-modal="${p.id}">${dict.exploreBtn} &rarr;</button>
          <button class="save-btn${isSaved ? " saved" : ""}" type="button" data-toggle-trip="${p.id}">
            ${isSaved ? dict.savedBtn : dict.saveBtn}
          </button>
        </div>
      </div>
    `;

    card.querySelectorAll("[data-open-modal]").forEach((el) => {
      el.addEventListener("click", () => openModal(p));
    });
    card.querySelector("[data-toggle-trip]").addEventListener("click", () => toggleTripId(p.id));
    frag.appendChild(card);
  });

  placesGrid.appendChild(frag);
  if (loadMoreWrap && loadMoreBtn) {
    const remaining = filtered.length - visible.length;
    loadMoreWrap.classList.toggle("hidden", remaining <= 0);
    if (remaining > 0) {
      loadMoreBtn.textContent = `Show More Places (${remaining} remaining)`;
    }
  }
  resultCount.textContent = dict.showing(filtered.length);
  emptyState.classList.toggle("hidden", filtered.length > 0);
}

function renderGalleryShowcase() {
  photoGalleryEl.innerHTML = "";
  GALLERY_SHOWCASE.forEach((item) => {
    const place = PLACES.find((p) => p.id === item.placeId);
    const tile = document.createElement("div");
    tile.className = "gallery-tile";
    tile.innerHTML = `
      <img src="${item.img}" alt="${item.caption}" loading="lazy" />
      <div class="gallery-cap">
        <strong>${item.caption}</strong>
        <span>${place ? place.area : "Dharampur & Valsad"}</span>
      </div>
    `;
    tile.addEventListener("click", () => {
      if (place) openModal(place, item.img);
    });
    photoGalleryEl.appendChild(tile);
  });
}

function updateModalTripButton(place) {
  const dict = I18N[currentLang];
  const btn = document.getElementById("modalTripBtn");
  const isSaved = savedIds.includes(place.id);
  btn.textContent = isSaved ? dict.savedBtn : dict.saveBtn;
  btn.classList.toggle("saved", isSaved);
}

function openModal(place, initialImg) {
  activeModalPlace = place;
  const dict = I18N[currentLang];
  const modalImg = document.getElementById("modalImg");
  const thumbsEl = document.getElementById("modalThumbs");
  const activeSrc = initialImg || place.images[0];

  modalImg.src = activeSrc;
  modalImg.alt = place.name;

  thumbsEl.innerHTML = "";
  if (place.images.length > 1) {
    place.images.forEach((src) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `modal-thumb${src === activeSrc ? " active" : ""}`;
      btn.innerHTML = `<img src="${src}" alt="${place.name}" />`;
      btn.addEventListener("click", () => {
        modalImg.src = src;
        thumbsEl.querySelectorAll(".modal-thumb").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
      thumbsEl.appendChild(btn);
    });
  }

  document.getElementById("modalBadge").textContent = place.badge;
  document.getElementById("modalSeason").textContent = `${dict.bestSeason} ${place.season}`;
  document.getElementById("modalTitle").textContent = place.name;
  document.getElementById("modalArea").textContent = place.area;
  document.getElementById("modalTiming").textContent = place.timing;
  document.getElementById("modalFee").textContent = place.fee;
  document.getElementById("modalDuration").textContent = place.duration;
  document.getElementById("modalDistance").textContent = place.distance;
  document.getElementById("modalDesc").textContent = place.desc;
  document.getElementById("modalHighlights").innerHTML = place.highlights.map((h) => `<li>${h}</li>`).join("");

  const mapLink = document.getElementById("modalMapLink");
  mapLink.href = mapUrlFor(place);
  mapLink.textContent = `${dict.openGoogleMaps} ↗`;
  updateModalTripButton(place);
  placeModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  activeModalPlace = null;
  placeModal.classList.add("hidden");
  document.body.style.overflow = "";
}

function renderTripDrawer() {
  const dict = I18N[currentLang];
  const selected = PLACES.filter((p) => savedIds.includes(p.id));
  drawerSub.textContent = dict.tripCountText(selected.length);
  if (!selected.length) {
    tripList.innerHTML = `<p class="empty-state">${dict.emptyTrip}</p>`;
    return;
  }
  tripList.innerHTML = "";
  selected.forEach((p, idx) => {
    const item = document.createElement("div");
    item.className = "trip-item";
    item.innerHTML = `
      <img src="${p.images[0]}" alt="${p.name}" />
      <div class="trip-item-info">
        <strong>${idx + 1}. ${p.name}</strong>
        <span>${p.distance} • ${p.duration}</span>
      </div>
      <button class="trip-remove" type="button" aria-label="Remove">&times;</button>
    `;
    item.querySelector(".trip-remove").addEventListener("click", () => toggleTripId(p.id));
    tripList.appendChild(item);
  });
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  heroSearchInput.placeholder = dict.searchPlaceholder;
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  renderVisualCats();
  renderFilters();
  renderCards();
  renderTripDrawer();
  if (activeModalPlace) openModal(activeModalPlace);
}

heroSearchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  visibleLimit = 24;
  renderCards();
});

sortSelect.addEventListener("change", (e) => {
  sortMode = e.target.value;
  visibleLimit = 24;
  renderCards();
});

if (loadMoreBtn) {
  loadMoreBtn.addEventListener("click", () => {
    visibleLimit += 24;
    renderCards();
  });
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeModal);
});

document.getElementById("modalTripBtn").addEventListener("click", () => {
  if (activeModalPlace) toggleTripId(activeModalPlace.id);
});

document.getElementById("tripToggleBtn").addEventListener("click", () => {
  tripDrawer.classList.remove("hidden");
  renderTripDrawer();
});

document.querySelectorAll("[data-close-drawer]").forEach((el) => {
  el.addEventListener("click", () => tripDrawer.classList.add("hidden"));
});

document.getElementById("clearTripBtn").addEventListener("click", () => {
  savedIds = [];
  saveTripStorage();
  renderCards();
});

copyTripBtn.addEventListener("click", async () => {
  const selected = PLACES.filter((p) => savedIds.includes(p.id));
  if (!selected.length) return;
  const text = selected
    .map((p, i) => `${i + 1}. ${p.name} (${p.distance}, ${p.timing}) - ${mapUrlFor(p)}`)
    .join("\n");
  try {
    await navigator.clipboard.writeText(`My Dharampur & Valsad Trip:\n${text}`);
    copyTripBtn.textContent = I18N[currentLang].copiedTrip;
    setTimeout(() => { copyTripBtn.textContent = I18N[currentLang].copyTrip; }, 1600);
  } catch (_) {}
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    tripDrawer.classList.add("hidden");
  }
});

const mobileTripBtn = document.getElementById("mobileTripBtn");
if (mobileTripBtn) {
  mobileTripBtn.addEventListener("click", () => {
    tripDrawer.classList.remove("hidden");
    renderTripDrawer();
  });
}

const backToTopBtn = document.getElementById("backToTopBtn");
if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    backToTopBtn.classList.toggle("hidden", window.scrollY < 450);
  }, { passive: true });
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

saveTripStorage();
renderGalleryShowcase();
applyLanguage("en");
