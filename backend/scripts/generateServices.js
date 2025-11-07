const fs = require('fs');
const path = require('path');

const services = [
  'Alexandra Sea Lounge',
  'Abu Dhabi City Tour with Russian Speaking Guide',
  'AYA Universe Dubai',
  'Fishing in Dubai',
  'Formula 1 Abu Dhabi Grand Prix – Lotus Mega Yacht Hospitality',
  'House of Hype',
  'Modern Dubai City Tour with a Sightseeing Cruise',
  'Night Dubai City Tour with Dinner Cruise',
  '5 Emirates + Indian Ocean Tour',
  'Abu Dhabi City Tour',
  'Abu Dhabi Emirates Park Zoo',
  'Ain Dubai',
  'Aquarium and Underwater Zoo at the Dubai Mall',
  'Aquaventure Waterpark',
  'Buggy & Quad Bike Safari in Dubai',
  'Burj Khalifa - At The Top',
  'Butterfly Garden',
  'Cabrio Tour',
  'Deep Dive Dubai',
  'Deep Sea Fishing in Abu Dhabi',
  'Desert Safari + Heritage Village Camp',
  'Desert Safari in Abu Dhabi',
  'Desert Safari in Dubai + Noble Safari Camp',
  'Desert Safari in Dubai + Red Sands Camp',
  'Desert Safari in Ras Al-Khaimah & Fujeirah',
  'Dinner in the Sky',
  'Dolphin Bay at Atlantis the Palm',
  'Dubai Dolphinarium',
  'Dubai Frame',
  'Dubai Miracle Garden',
  'Dubai Safari Park',
  'Ferrari World Abu Dhabi Theme Park',
  'Global Village',
  'Helicopter Flight Abu Dhabi',
  'Helicopter Flight from Dubai Police Academy by HeliDubai',
  'Helicopter flight from the Palm Island, Dubai',
  'Heritage Safari',
  'Hot Air Ballon Flight in Dubai',
  'IMG Worlds of Adventure theme park',
  'Inside Burj Al Arab',
  'Kidzania Dubai',
  'La Perle show',
  'LEGOLAND Dubai Theme Park',
  'LEGOLAND Water Park',
  'Lost World Aquarium',
  'Lotus Royale Dinner Cruise',
  'Louvre Museum Abu Dhabi',
  'Madame Tussauds Dubai',
  'Morning Desert Safari Dubai',
  'Morning Dubai City Tour',
  'Motion Gate Dubai Theme Park',
  'Musandam Day Trip',
  'Museum of the Future',
  'National Aquarium Abu Dhabi',
  'Ocean Empress Dinner Cruise',
  'Qasr Al Watan, Royal Palace',
  'Real Madrid World',
  'Sea World Abu Dhabi',
  'Shared Luxury Yacht Tour with Breakfast or BBQ',
  'Shindhaga Museum',
  'Ski Dubai',
  'Sky Dive Dubai',
  'Sky View Dubai',
  'Sonara Camp',
  'Speed Boat Tour Dubai',
  'TeamLab Phenomena',
  'The Green Planet',
  'The Palm Monorail',
  'The View Palm Jumeirah',
  'Warner Bros. World Abu Dhabi Theme Park',
  'Wild Wadi Waterpark',
  'Yas Island Multi Day, Multi Park Ticket (Ferrari, Warner, Yas & Seaworld)',
  'Yas Waterworld, Abu Dhabi',
  'Zipline Dubai Marina',
];

const categoryConfig = {
  desertSafari: {
    label: 'Desert Safari',
    duration: 'Evening Adventure (6 hours)',
    basePrice: 350,
    short: 'Premium desert safari with dune bashing, entertainment and dinner under the stars.',
    narrative:
      'includes expert dune bashing, camel rides, falcon encounters and a lavish BBQ buffet beneath the stars',
    highlights: [
      '4x4 hotel transfers',
      'Dune bashing & camel rides',
      'BBQ dinner with live entertainment',
    ],
    images: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  cityTour: {
    label: 'City Tour',
    duration: 'Half-Day City Discovery',
    basePrice: 420,
    short: 'Guided city tour covering iconic landmarks with premium transportation.',
    narrative:
      'covers the city’s architectural icons, historic neighborhoods and waterfront highlights with multilingual guides',
    highlights: [
      'Licensed tour guide',
      'Comfortable transportation',
      'Photo stops at key landmarks',
    ],
    images: [
      'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1498496294664-79f0ca9221c5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1526481280695-3c4697d87ea9?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  themePark: {
    label: 'Theme Park',
    duration: 'Full-Day Access',
    basePrice: 330,
    short: 'Full-day theme park access with thrilling rides, shows and dining.',
    narrative:
      'delivers fast-track entry, curated ride recommendations and concierge support for dining and transfers',
    highlights: ['Flexible entry timings', 'Family-friendly attractions', 'Concierge support'],
    images: [
      'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517638851339-a711cfcf3276?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1516744096550-9bb2d44c9ab2?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  cruise: {
    label: 'Luxury Cruise',
    duration: '2-3 Hour Cruise',
    basePrice: 490,
    short: 'Elegant cruise with gourmet dining and panoramic skyline views.',
    narrative:
      'features curated menus, live entertainment and signature skyline photo moments from the water',
    highlights: ['Fine dining onboard', 'Panoramic skyline views', 'Live entertainment'],
    images: [
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  cultural: {
    label: 'Cultural Experience',
    duration: 'Cultural Journey',
    basePrice: 360,
    short: 'Immersive cultural experience with heritage sites and storytelling.',
    narrative:
      'immerses you in Emirati heritage, architecture and traditions with knowledgeable local experts',
    highlights: [
      'Guided heritage access',
      'Insightful storytelling',
      'Boutique group sizes',
    ],
    images: [
      'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1469827160215-9d29e96e72f4?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  adventure: {
    label: 'Adventure Experience',
    duration: 'Adrenaline Session',
    basePrice: 520,
    short: 'High-energy adventure with premium gear and expert instructors.',
    narrative:
      'pairs expert instructors with premium equipment for an adrenaline-filled experience tailored to your pace',
    highlights: ['Professional instructors', 'Premium safety gear', 'Photo & video add-ons'],
    images: [
      'https://images.unsplash.com/photo-1473625247510-8ceb1760943f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  family: {
    label: 'Family Experience',
    duration: 'Family Adventure Day',
    basePrice: 310,
    short: 'Family-friendly attraction with interactive zones and activities.',
    narrative:
      'focuses on memorable moments for families with dedicated child-friendly zones and activities',
    highlights: [
      'Interactive family zones',
      'Hassle-free access',
      'Dining & retail discounts',
    ],
    images: [
      'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  waterExperience: {
    label: 'Aquatic Experience',
    duration: 'Aquatic Adventure',
    basePrice: 440,
    short: 'Water-based adventure blending relaxation with marine thrills.',
    narrative:
      'combines turquoise waters, marine encounters and premium amenities for a refreshing escape',
    highlights: ['Access to water activities', 'Locker & towel service', 'On-site dining options'],
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544552866-d3ed42536c86?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  entertainment: {
    label: 'Entertainment Experience',
    duration: 'Evening Entertainment',
    basePrice: 470,
    short: 'Immersive entertainment with world-class staging and hospitality.',
    narrative:
      'delivers dramatic staging, premium seating and concierge-hosted hospitality for a flawless evening',
    highlights: ['Premium seating options', 'Pre-show concierge assistance', 'Optional dining add-ons'],
    images: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505238680356-667803448bb6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  museum: {
    label: 'Museum Experience',
    duration: 'Curated Visit',
    basePrice: 280,
    short: 'Boutique museum experience with curated storytelling.',
    narrative:
      'delves into visionary architecture, immersive exhibits and curated storytelling with knowledgeable hosts',
    highlights: ['Skip-the-line access', 'Curated audio guide', 'Boutique gift privileges'],
    images: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1459603677915-a62079ffd002?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  sky: {
    label: 'Sky Experience',
    duration: 'Skyline Experience',
    basePrice: 890,
    short: 'High-altitude thrill with unmatched skyline views and safety briefings.',
    narrative:
      'offers breathtaking aerial perspectives with expert pilots, safety briefings and optional media packages',
    highlights: [
      'Certified pilots & instructors',
      'Panoramic skyline views',
      'Professional photos & video',
    ],
    images: [
      'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524678714210-9917a6c619c1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  signature: {
    label: 'Signature Experience',
    duration: 'Signature Programme',
    basePrice: 400,
    short: 'Signature UAE experience with bespoke concierge enhancements.',
    narrative:
      'pairs bespoke concierge assistance with memorable highlights for an effortless premium experience',
    highlights: [
      'Personal concierge support',
      'Flexible scheduling',
      'Premium add-on options',
    ],
    images: [
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80',
    ],
  },
};

const detectCategory = (name) => {
  const value = name.toLowerCase();
  if (value.includes('desert') || value.includes('safari') || value.includes('sonara')) return 'desertSafari';
  if (value.includes('yacht') || value.includes('cruise') || value.includes('boat')) return 'cruise';
  if (
    value.includes('helicopter') ||
    value.includes('sky dive') ||
    value.includes('zipline') ||
    value.includes('sky view') ||
    value.includes('ballon') ||
    value.includes('balloon')
  )
    return 'sky';
  if (
    value.includes('museum') ||
    value.includes('qasr') ||
    value.includes('heritage') ||
    value.includes('future') ||
    value.includes('inside burj al arab') ||
    value.includes('shindhaga')
  )
    return 'museum';
  if (value.includes('tour') || value.includes('city')) return 'cityTour';
  if (
    value.includes('waterpark') ||
    value.includes('aquarium') ||
    value.includes('underwater') ||
    value.includes('dolphin') ||
    value.includes('sea world')
  )
    return 'waterExperience';
  if (
    value.includes('world') ||
    value.includes('theme park') ||
    value.includes('legoland') ||
    value.includes('motion gate') ||
    value.includes('global village') ||
    value.includes('kidzania') ||
    value.includes('real madrid')
  )
    return 'themePark';
  if (value.includes('ferrari') || value.includes('quad') || value.includes('buggy') || value.includes('speed boat'))
    return 'adventure';
  if (value.includes('miracle garden') || value.includes('madame tussauds') || value.includes('la perle'))
    return 'entertainment';
  if (value.includes('butterfly') || value.includes('green planet')) return 'family';
  return 'signature';
};

const detectLocation = (name) => {
  const value = name.toLowerCase();
  if (value.includes('abu dhabi') || value.includes('yas')) return 'Abu Dhabi, UAE';
  if (value.includes('ras al-khaimah')) return 'Ras Al-Khaimah, UAE';
  if (value.includes('fujeirah') || value.includes('fujairah')) return 'Fujairah, UAE';
  if (value.includes('musandam')) return 'Musandam, Oman';
  if (value.includes('emirates') || value.includes('indian ocean')) return 'United Arab Emirates';
  if (value.includes('dubai')) return 'Dubai, UAE';
  return 'United Arab Emirates';
};

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[&]/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const enriched = services.map((name, index) => {
  const key = detectCategory(name);
  const config = categoryConfig[key] ?? categoryConfig.signature;
  const price = config.basePrice + (index % 5) * 40;

  return {
    id: `svc-${String(index + 1).padStart(3, '0')}`,
    slug: slugify(name),
    name,
    location: detectLocation(name),
    shortDescription: config.short,
    description: `${name} ${config.narrative}. Our concierge team handles timings, transportation and bespoke add-ons for a seamless experience.`,
    priceFrom: price,
    currency: 'AED',
    duration: config.duration,
    featuredImage: config.images[0],
    gallery: config.images,
    highlights: [
      ...config.highlights,
      'Dedicated Blue Horizon concierge support',
      'Flexible cancellation on private bookings',
    ],
    category: config.label,
  };
});

const outputPath = path.join(__dirname, '..', 'data', 'services.json');
fs.writeFileSync(outputPath, JSON.stringify(enriched, null, 2), 'utf-8');
console.log(`Generated ${enriched.length} services to ${outputPath}`);

