export const DISTRICTS = [
  'Chattogram',
  "Cox's Bazar",
  'Bandarban',
  'Rangamati',
  'Khagrachhari',
  'Chandpur',
  'Cumilla',
  'Feni',
  'Lakshmipur',
  'Noakhali',
  'Brahmanbaria',
];

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Chattogram', href: '/category/chattogram' },
  { label: 'Bangladesh', href: '/category/bangladesh' },
  { label: 'Business', href: '/category/business' },
  { label: 'World', href: '/category/world' },
  { label: 'Sports', href: '/category/sports' },
  { label: 'Opinion', href: '/category/opinion' },
  { label: 'Showtime', href: '/category/showtime' },
  { label: 'Port & Trade', href: '/category/port-and-trade' },
  { label: 'Magazine', href: '/category/magazine' },
  { label: 'Arts & Letters', href: '/category/arts-and-letters' },
  { label: 'E-Paper', href: '/epaper' },
];

export const CATEGORY_FALLBACK_IMAGES = {
  chattogram: 'https://picsum.photos/seed/chattogram-city/1200/750',
  bangladesh: 'https://picsum.photos/seed/bangladesh-news/1200/750',
  business: 'https://picsum.photos/seed/business-trade/1200/750',
  world: 'https://picsum.photos/seed/world-affairs/1200/750',
  sports: 'https://picsum.photos/seed/cricket-stadium/1200/750',
  opinion: 'https://picsum.photos/seed/editorial-opinion/1200/750',
  showtime: 'https://picsum.photos/seed/cinema-stage/1200/750',
  'port-and-trade': 'https://picsum.photos/seed/container-port/1200/750',
  magazine: 'https://picsum.photos/seed/weekend-magazine/1200/750',
  'arts-and-letters': 'https://picsum.photos/seed/arts-literature/1200/750',
  'coast-and-hills': 'https://picsum.photos/seed/coast-hills/1200/750',
  education: 'https://picsum.photos/seed/university-campus/1200/750',
};

export function getFallbackImage(category = 'chattogram', slug = '') {
  if (slug) {
    return `https://picsum.photos/seed/${encodeURIComponent(slug)}/1200/750`;
  }
  return CATEGORY_FALLBACK_IMAGES[category] || 'https://picsum.photos/seed/chattogram-tribune/1200/750';
}

export const DEMO_CATEGORIES = [
  {
    _id: 'cat-chattogram',
    name: 'Chattogram',
    slug: 'chattogram',
    description: 'Breaking news, civic life, infrastructure, and urban affairs from the Port City.',
    showInNav: true,
    order: 1,
  },
  {
    _id: 'cat-bangladesh',
    name: 'Bangladesh',
    slug: 'bangladesh',
    description: 'National politics, policy, economy, and regional developments across Bangladesh.',
    showInNav: true,
    order: 2,
  },
  {
    _id: 'cat-business',
    name: 'Business',
    slug: 'business',
    description: 'Industry, RMG exports, banking, markets, and corporate news.',
    showInNav: true,
    order: 3,
  },
  {
    _id: 'cat-port-and-trade',
    name: 'Port & Trade',
    slug: 'port-and-trade',
    description: 'Chattogram Port, Bay Terminal, shipping lanes, customs, and maritime logistics.',
    showInNav: true,
    order: 4,
  },
  {
    _id: 'cat-world',
    name: 'World',
    slug: 'world',
    description: 'South Asia, Indo-Pacific diplomacy, global economy, and international dispatches.',
    showInNav: true,
    order: 5,
  },
  {
    _id: 'cat-sports',
    name: 'Sports',
    slug: 'sports',
    description: 'Cricket, football, Zahur Ahmed Chowdhury Stadium fixtures, and Chattogram Tigers.',
    showInNav: true,
    order: 6,
  },
  {
    _id: 'cat-opinion',
    name: 'Opinion',
    slug: 'opinion',
    description: 'Editorials, columns, and essays on urbanism, climate, economy, and society.',
    showInNav: true,
    order: 7,
  },
  {
    _id: 'cat-coast-and-hills',
    name: 'Coast & Hills',
    slug: 'coast-and-hills',
    description: "Coverage from Cox's Bazar, Saint Martin's Island, Bandarban, Rangamati, and Khagrachhari.",
    showInNav: false,
    order: 8,
  },
  {
    _id: 'cat-education',
    name: 'Education',
    slug: 'education',
    description: 'University of Chittagong, CUET, schools, research, and youth innovation.',
    showInNav: false,
    order: 9,
  },
  {
    _id: 'cat-showtime',
    name: 'Showtime',
    slug: 'showtime',
    description: 'Film, music, television, theatre, and cultural festivals in Chattogram and beyond.',
    showInNav: true,
    order: 10,
  },
  {
    _id: 'cat-magazine',
    name: 'Magazine',
    slug: 'magazine',
    description: 'Longform features, heritage walks, food trails, and weekend reading.',
    showInNav: true,
    order: 11,
  },
  {
    _id: 'cat-arts-and-letters',
    name: 'Arts & Letters',
    slug: 'arts-and-letters',
    description: 'Book reviews, poetry, fine arts, and literary criticism.',
    showInNav: true,
    order: 12,
  },
];

export const DEMO_SETTINGS = {
  key: 'site',
  siteName: 'Jahedul Islam Hridoy',
  tagline: 'Official Website · জাহিদুল ইসলাম হৃদয়',
  domain: 'jahedulislamhridoy.com',
  address: 'Agrabad Commercial Area, Chattogram 4100, Bangladesh',
  phone: '+880 31-0000000',
  email: 'contact@jahedulislamhridoy.com',
  editorName: 'Jahedul Islam Hridoy',
  facebookUrl: 'https://facebook.com',
  twitterUrl: 'https://x.com',
  youtubeUrl: 'https://youtube.com',
  instagramUrl: 'https://instagram.com',
  footerText:
    'Jahedul Islam Hridoy Tribune is an independent English-language news portal covering the Port City, the Chittagong Hill Tracts, coastal Bangladesh, national affairs, maritime trade, and global news.',
  themePreset: 'jannah-classic',
  accentColor: '#E11D2E',
  darkModeDefault: 'light',
  heroStyle: 'jannah-mosaic',
  cardStyle: 'elevated',
  showTicker: true,
  showPortWidget: true,
  showSampleBadge: false,
  watermarkUrl: '/watermark.jpg',
  watermarkMode: 'both',
  watermarkOpacity: 0.08,
  founderName: 'Jahedul Islam Hridoy',
  founderRole: 'Founder & Chief Editor',
  founderLocation: 'Chattogram, Bangladesh',
  founderAvatar: '',
  founderBio:
    'Jahedul Islam Hridoy is the Founder and Chief Editor of Jahedul Islam Hridoy Tribune, an independent digital news portal dedicated to accurate, timely, and public-interest journalism from Chattogram, Bangladesh and beyond.',
};

const now = Date.now();
const hoursAgo = (h) => new Date(now - h * 3600 * 1000).toISOString();

export const DEMO_ARTICLES = [
  {
    _id: 'art-1',
    title: 'Bay Terminal Phase-1 dredging reaches 70% as Chattogram Port prepares for deeper mother vessels',
    slug: 'bay-terminal-phase-1-dredging-reaches-70-percent-chattogram-port',
    category: 'port-and-trade',
    excerpt:
      'Port engineers confirm the outer channel is on schedule to accommodate 12-metre draught container ships, slashing turnaround times for exporters by nearly a day.',
    body: `Chattogram Port Authority (CPA) officials confirmed this week that capital dredging along the outer approach channel of the Bay Terminal has crossed the 70 percent mark, keeping the flagship deep-water project on course for its first commercial berth trial next year.

Once operational, the Bay Terminal at Halishahar-Patenga will allow mother vessels carrying up to 5,000 TEUs to berth directly without waiting for high tide along the Karnaphuli channel. Shipping agents say the shift could save garment and consumer-goods exporters between $800 and $1,200 per container in feeder and demurrage costs.

"For decades, our draft ceiling dictated the rhythm of Bangladesh's maritime trade," said a senior hydrographic engineer overseeing the work. "With a protected breakwater and a 12-metre channel, Chattogram moves into a new tier of Bay of Bengal logistics."

Customs automation and a dedicated rail-road intermodal spur linking the terminal to the Dhaka-Chattogram corridor are being synchronized alongside quay wall construction. Freight forwarders in Agrabad urged authorities to finalize truck-holding yard protocols early so that faster vessel discharge does not create bottlenecks outside the terminal gates.`,
    featuredImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Container gantry cranes operating at dusk along the maritime terminal. Photo: Sample preview',
    author: 'Tariqul Islam',
    district: 'Chattogram',
    featured: true,
    lead: true,
    status: 'published',
    views: 4820,
    isSample: true,
    publishedAt: hoursAgo(1),
  },
  {
    _id: 'art-2',
    title: 'Karnaphuli Riverbank restoration opens 4km green promenade from Sadarghat to Firingi Bazar',
    slug: 'karnaphuli-riverbank-restoration-opens-green-promenade-sadarghat',
    category: 'chattogram',
    excerpt:
      'Morning walkers and river commuters welcome newly reclaimed walkways, solar lighting, and silt traps designed to curb monsoon waterlogging in old town wards.',
    body: `Residents of southern Chattogram woke up to a transformed riverfront this morning as civic authorities opened a four-kilometre landscaped promenade stretching between Sadarghat and Firingi Bazar along the northern bank of the Karnaphuli River.

The project, completed after two years of encroachment drives and embankment reinforcement, combines flood-resilient retaining walls with shaded benches, cycling lanes, and designated ghats for traditional sampan boatmen.

Urban planners at Chattogram Development Authority noted that 14 drainage outfalls along the stretch have been fitted with automated sluice gates and trash screens to prevent plastic waste from entering the estuary during heavy tidal surges.

Local shopkeepers and heritage advocates welcomed the opening while calling for strict daily maintenance and community policing to keep the newly reclaimed public space free from illegal parking and commercial encroachment.`,
    featuredImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Early morning light along the riverfront and coastal waters. Photo: Sample preview',
    author: 'Farhana Rahman',
    district: 'Chattogram',
    featured: true,
    lead: false,
    status: 'published',
    views: 3410,
    isSample: true,
    publishedAt: hoursAgo(2),
  },
  {
    _id: 'art-3',
    title: 'RMG exports via Chattogram climb 11.4% in Q3 as European winter orders rebound',
    slug: 'rmg-exports-via-chattogram-climb-11-percent-q3-european-orders',
    category: 'business',
    excerpt:
      'Apparel manufacturers in CEPZ and Kalurghat report fuller production lines through March, driven by value-added knitwear and green-certified denim.',
    body: `Ready-made garment shipments cleared through Chattogram Custom House rose 11.4 percent year-on-year in the third quarter, buoyed by restocking from European retail chains and steady demand for mid-tier winter knitwear.

Industry leaders at the Chattogram Export Processing Zone (CEPZ) and Kalurghat Industrial Area said factories with LEED-certified water recycling and rooftop solar installations captured the largest share of new orders, as international buyers tighten sustainability audits.

"Lead times have shortened dramatically compared to last year," noted a director of a major Chattogram apparel group. "Buyers now ask for 45-day turnarounds, which makes reliable port clearance and uninterrupted gas supply in our industrial belts more vital than ever."

Economists caution that rising yarn costs and container freight volatility in the Red Sea remain key risks for smaller subcontracting mills, urging commercial banks to maintain predictable working-capital credit lines.`,
    featuredImage: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Garment production and textile logistics powering Chattogram exports. Photo: Sample preview',
    author: 'Nafis Chowdhury',
    district: 'Chattogram',
    featured: true,
    lead: false,
    status: 'published',
    views: 2980,
    isSample: true,
    publishedAt: hoursAgo(3),
  },
  {
    _id: 'art-4',
    title: 'Shah Amanat Bridge toll plaza rolls out contactless FASTag lanes to ease southern corridor jam',
    slug: 'shah-amanat-bridge-toll-plaza-rolls-out-contactless-lanes',
    category: 'chattogram',
    excerpt:
      'Commuters travelling between Karnaphuli Upazila, Anwara, and Cox’s Bazar highway report 15-minute reductions in peak-hour crossings during the opening week.',
    body: `The Roads and Highways Department has activated four dedicated contactless toll lanes at the Shah Amanat Bridge over the Karnaphuli River, bringing long-awaited relief to thousands of daily commuters and freight trucks heading toward Anwara, Patiya, and Cox's Bazar.

Under the new RFID-enabled system, registered buses, private cars, and cargo lorries pass through automated barriers in under five seconds without cash handling. Mobile banking kiosks have been installed on both approaches so drivers can top up balances in minutes.

Transport operators say tailbacks previously stretched past Bakalia during Thursday evenings and holiday weekends. Authorities plan to integrate the system with the Bangabandhu Tunnel approach corridor so motorists can use a single unified pass across both river crossings.`,
    featuredImage: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Evening traffic crossing a major metropolitan river bridge. Photo: Sample preview',
    author: 'Sajjad Hossain',
    district: 'Chattogram',
    featured: true,
    lead: false,
    status: 'published',
    views: 2650,
    isSample: true,
    publishedAt: hoursAgo(4),
  },
  {
    _id: 'art-5',
    title: 'Patenga Sea Beach eco-zoning plan bans single-use plastics along 5km shoreline',
    slug: 'patenga-sea-beach-eco-zoning-plan-bans-single-use-plastics',
    category: 'chattogram',
    excerpt:
      'Over 200 coastal vendors receive biodegradable packaging kits and solar stalls under a joint civic and environmental clean-shoreline initiative.',
    body: `Patenga Sea Beach has entered a new environmental protection regime this week as city officials and coastal volunteers enforced a ban on single-use plastic cups, straws, and polythene bags across five kilometres of the popular shoreline.

More than 200 licensed food and handicraft vendors along the seawall have been supplied with compostable paper tableware and colour-coded recycling bins. Beach marshals will patrol the promenade on weekends to guide visitors and issue warnings for littering.

Marine biologists from the University of Chittagong welcomed the move, noting that microplastic concentrations near the Karnaphuli estuary mouth had risen sharply over the last decade, threatening juvenile hilsa and coastal crab habitats.`,
    featuredImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Sunset waves along the Bay of Bengal coast near Patenga. Photo: Sample preview',
    author: 'Maliha Tabassum',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 2210,
    isSample: true,
    publishedAt: hoursAgo(5),
  },
  {
    _id: 'art-6',
    title: 'Chattogram Tigers unveil pace-heavy squad ahead of home leg at Zahur Ahmed Chowdhury Stadium',
    slug: 'chattogram-tigers-unveil-pace-heavy-squad-zahur-ahmed-stadium',
    category: 'sports',
    excerpt:
      'Head coach backs three local under-21 seamers to shine on Sagarika’s lively morning surfaces as ticket counters open across the port city.',
    body: `The Chattogram Tigers have announced an aggressive, pace-heavy 18-man squad ahead of their four-match home leg at Zahur Ahmed Chowdhury Stadium in Sagarika, banking on coastal sea breezes and fresh grass cover to trouble visiting batting line-ups.

Three academy graduates from Chattogram division earned call-ups after impressing in the regional first-class circuit. Team analysts highlighted that Sagarika's pitches have rewarded disciplined hard-length bowling during the opening powerplay this season.

"Playing in front of a packed Sagarika crowd gives our bowlers an extra yard of energy," the Tigers captain told reporters after an evening net session under floodlights. Online and booth ticket sales opened at Nasirabad and Agrabad earlier today with strong turnout from college fans.`,
    featuredImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Cricket match action under stadium floodlights. Photo: Sample preview',
    author: 'Kamrul Hasan',
    district: 'Chattogram',
    featured: true,
    lead: false,
    status: 'published',
    views: 3120,
    isSample: true,
    publishedAt: hoursAgo(6),
  },
  {
    _id: 'art-7',
    title: "Cox's Bazar rail link introduces second daily express train to handle winter tourism surge",
    slug: 'coxs-bazar-rail-link-introduces-second-daily-express-train',
    category: 'coast-and-hills',
    excerpt:
      'Bangladesh Railway adds 14 air-conditioned coaches on the Chattogram–Cox’s Bazar scenic corridor as hotel occupancy along Marine Drive tops 88 percent.',
    body: `Bangladesh Railway has launched a second daily intercity express connecting Chattogram Railway Station to the iconic oyster-shaped terminal in Cox's Bazar, responding to surging winter tourist bookings along the world's longest natural sea beach.

The new morning service cuts travel time to under three hours, gliding past lush paddy fields, the Sangu River bridge, and the Chunati wildlife sanctuary. Tourism operators in Kolatoli and Inani say reliable rail connectivity has boosted mid-week family travel and eased pressure on the two-lane highway.

Wildlife conservationists reminded railway authorities to maintain strict speed limits and acoustic sensors through the elephant crossing zones of Chunati to ensure safe coexistence between rail expansion and forest habitats.`,
    featuredImage: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1200&q=80',
    imageCaption: "Golden coastline stretching along Cox's Bazar beach. Photo: Sample preview",
    author: 'Nusrat Jahan',
    district: "Cox's Bazar",
    featured: false,
    lead: false,
    status: 'published',
    views: 2790,
    isSample: true,
    publishedAt: hoursAgo(7),
  },
  {
    _id: 'art-8',
    title: "Saint Martin's Island coral conservation drive caps daily tourist ferries for winter season",
    slug: 'saint-martins-island-coral-conservation-caps-daily-ferries',
    category: 'coast-and-hills',
    excerpt:
      'Marine ecologists report early signs of reef recovery off Chhera Dwip after stricter visitor quotas, solar microgrids, and nighttime beach-lighting rules.',
    body: `Environmental authorities have enforced a daily cap of 2,000 registered visitors to Saint Martin's Island for the peak winter season, pairing digital boarding passes with a ban on loud beach generators to protect nesting sea turtles and fragile coral colonies.

Recent underwater surveys conducted jointly by coastal researchers from Chattogram and Cox's Bazar documented encouraging regrowth of boulder corals near Chhera Dwip, where anchoring by motorised boats was restricted two years ago.

Local islanders are being trained as certified eco-guides and marine monitors so that sustainable, lower-volume tourism generates steady household income without depleting the island's freshwater aquifers.`,
    featuredImage: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200&q=80',
    imageCaption: "Turquoise coastal waters and coral shoreline near Saint Martin's Island. Photo: Sample preview",
    author: 'Nusrat Jahan',
    district: "Cox's Bazar",
    featured: false,
    lead: false,
    status: 'published',
    views: 2440,
    isSample: true,
    publishedAt: hoursAgo(8),
  },
  {
    _id: 'art-9',
    title: 'Bandarban coffee and cashew growers win direct export contracts with specialty roasters',
    slug: 'bandarban-coffee-cashew-growers-win-direct-export-contracts',
    category: 'coast-and-hills',
    excerpt:
      'Hillside cooperatives in Ruma and Thanchi invest in solar drying racks as Arabica beans from the Chittagong Hill Tracts earn premium cupping scores.',
    body: `Smallholder farmers across Ruma, Thanchi, and Lama in Bandarban have signed their first direct-trade contracts with specialty coffee roasters and nut processors, bypassing multiple layers of middlemen to secure 35 percent higher farm-gate prices.

Agronomists say the cool misty mornings and mineral-rich loamy slopes of Bandarban produce bright, citrus-forward Arabica beans alongside high-grade cashew kernels. With support from agricultural extension officers, four community washing and solar-drying stations have opened ahead of the harvest.

Cooperative leaders say improved feeder roads and cold-storage links to Chattogram Port could transform hill-tract horticulture into a major eco-friendly export engine over the next five years.`,
    featuredImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Misty green ridges of the Chittagong Hill Tracts in Bandarban. Photo: Sample preview',
    author: 'Ching Mong Marma',
    district: 'Bandarban',
    featured: false,
    lead: false,
    status: 'published',
    views: 1980,
    isSample: true,
    publishedAt: hoursAgo(9),
  },
  {
    _id: 'art-10',
    title: 'University of Chittagong launches Bay of Bengal Marine Genomics and Climate Lab',
    slug: 'university-of-chittagong-launches-marine-genomics-climate-lab',
    category: 'education',
    excerpt:
      'The hillside campus unveils a multidisciplinary facility tracking cyclone storm surges, mangrove resilience, and sustainable deep-sea fisheries.',
    body: `The University of Chittagong (CU) has inaugurated a state-of-the-art Marine Genomics and Climate Resilience Laboratory at its scenic Hathazari hillside campus, bringing together oceanographers, geneticists, and coastal engineers to study the rapidly warming Bay of Bengal.

Equipped with DNA sequencing instruments and real-time coastal buoy telemetry, the centre will map fish breeding stocks, monitor salinity intrusion in coastal polders, and train postgraduate fellows from universities across southern Bangladesh.

"Chattogram sits on the frontline of both the blue economy and climate adaptation," the Vice-Chancellor remarked at the opening symposium. "Our shuttle-train campus is uniquely positioned to turn local fieldwork into globally relevant marine science."`,
    featuredImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'University campus grounds and academic halls surrounded by greenery. Photo: Sample preview',
    author: 'Dr. Anisur Rahman',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 2150,
    isSample: true,
    publishedAt: hoursAgo(10),
  },
  {
    _id: 'art-11',
    title: 'National grid strengthens 400kV southern transmission loop to power Mirsharai Economic Zone',
    slug: 'national-grid-strengthens-400kv-transmission-mirsharai-economic-zone',
    category: 'bangladesh',
    excerpt:
      'Power Grid Bangladesh completes substation upgrades linking coastal generation plants to industrial feeders across Chattogram, Feni, and Cumilla.',
    body: `Power Grid Bangladesh has commissioned two upgraded 400kV substation bays along the southeastern transmission spine, significantly boosting voltage stability for heavy manufacturing units setting up inside the National Special Economic Zone at Mirsharai.

Energy officials said the reinforced loop allows surplus electricity generated at coastal power hubs to flow seamlessly toward Feni, Cumilla, and greater Dhaka while reducing system losses during peak summer demand.

Industrial investors welcomed the reliability milestone, noting that uninterrupted high-voltage supply is decisive for steel re-rolling mills, chemical plants, and auto-assembly lines preparing commercial runs in the coming fiscal year.`,
    featuredImage: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'High-voltage transmission lines carrying power across coastal corridors. Photo: Sample preview',
    author: 'Mahmudul Karim',
    district: 'Feni',
    featured: false,
    lead: false,
    status: 'published',
    views: 1840,
    isSample: true,
    publishedAt: hoursAgo(11),
  },
  {
    _id: 'art-12',
    title: 'Dhaka–Chattogram high-speed rail feasibility review prioritizes freight-passenger separation',
    slug: 'dhaka-chattogram-rail-feasibility-review-freight-passenger',
    category: 'bangladesh',
    excerpt:
      'Transport economists argue dedicated double-track container corridors via Cumilla and Brahmanbaria will deliver faster returns for national trade.',
    body: `A technical review panel examining the Dhaka–Chattogram rail corridor has recommended prioritizing dedicated freight loops and upgraded signalling through Cumilla and Brahmanbaria to unlock faster container movement between the capital and the country's premier seaport.

Currently, less than five percent of import-export containers move by rail, placing immense strain on the four-lane highway. Railway planners say electrifying key gradients and expanding inland container depot sidings could triple rail freight volume within five years while cutting passenger travel times under four hours.

Business chambers in both cities backed the phased approach, emphasizing transparent financing and seamless multimodal customs clearance.`,
    featuredImage: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Intercity railway tracks linking the port city to the capital. Photo: Sample preview',
    author: 'Mahmudul Karim',
    district: 'Cumilla',
    featured: false,
    lead: false,
    status: 'published',
    views: 2070,
    isSample: true,
    publishedAt: hoursAgo(12),
  },
  {
    _id: 'art-13',
    title: 'Editorial: Designing a flood-resilient Chattogram before the next monsoon',
    slug: 'editorial-designing-flood-resilient-chattogram-before-monsoon',
    category: 'opinion',
    excerpt:
      'Concrete canals alone cannot save low-lying wards unless hill-cutting stops, natural wetlands are protected, and tidal sluice gates operate in sync.',
    body: `Every monsoon, Chattogram's residents brace for a familiar ordeal: knee-deep water stalling commuters in Chawkbazar, Muradpur, and Agrabad whenever heavy rainfall coincides with a high tide on the Karnaphuli.

Mega-drainage projects have widened dozens of khals and installed impressive pumping stations, yet engineering alone cannot outpace unchecked hill-cutting and the steady disappearance of natural retention ponds. Loose red clay washed down from stripped hillsides clogs drains within hours of a downpour.

A genuinely flood-resilient Port City requires three urgent commitments: zero tolerance for illegal hill levelling, legal protection for remaining urban wetlands, and a unified municipal command that coordinates tidal sluice gates with real-time rainfall radar. Chattogram's geography is a gift — its hills and river should work with the city, not against it.`,
    featuredImage: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Monsoon rain clouds gathering over urban rooftops. Photo: Sample preview',
    author: 'Tribune Editorial Board',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 2530,
    isSample: true,
    publishedAt: hoursAgo(13),
  },
  {
    _id: 'art-14',
    title: 'Why the Bay of Bengal is becoming Asia’s next decisive maritime supply chain',
    slug: 'why-bay-of-bengal-becoming-asias-next-maritime-supply-chain',
    category: 'opinion',
    excerpt:
      'With deep-sea ports rising from Matarbari to Colombo, regional customs harmonization could turn Chattogram into a gateway for landlocked neighbours.',
    body: `Across the rim of the Bay of Bengal, billions of dollars in port cranes, breakwaters, and coastal highways are quietly redrawing South and Southeast Asia's commercial map.

Chattogram, historically a cosmopolitan crossroads linking Arab dhow traders, Burmese teak merchants, and Bengal's textile weavers, stands once again at the centre of that transformation. As Matarbari and the Bay Terminal add deep-draught capacity, Bangladesh can move beyond serving only its own factories to offering reliable transshipment and transit for Bhutan, Nepal, and Northeast India.

Realizing that promise, however, depends as much on paperless customs and predictable port governance as on concrete quays. Speed and trust are the true currencies of modern maritime trade.`,
    featuredImage: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Cargo ship navigating open Bay of Bengal shipping lanes. Photo: Sample preview',
    author: 'Prof. Selim Reza',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 1920,
    isSample: true,
    publishedAt: hoursAgo(14),
  },
  {
    _id: 'art-15',
    title: 'Chattogram Shipyards secure $140m orders for hybrid coastal container feeders',
    slug: 'chattogram-shipyards-secure-orders-hybrid-coastal-container-feeders',
    category: 'port-and-trade',
    excerpt:
      'Local marine engineers along the Karnaphuli south bank expand green-propulsion hulls for European and regional short-sea operators.',
    body: `Two shipbuilding yards on the southern bank of the Karnaphuli River have secured export contracts worth $140 million to construct six battery-hybrid coastal container vessels for European short-sea operators.

Naval architects in Chattogram say global decarbonization mandates from the International Maritime Organization have created a lucrative niche for mid-sized, fuel-efficient vessels that giant East Asian yards often overlook.

The orders will employ over 1,800 certified welders, electrical fitters, and marine engineers over the next 30 months, reinforcing Chattogram's reputation as Bangladesh's maritime manufacturing capital.`,
    featuredImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Shipping containers and marine logistics along a busy shipyard. Photo: Sample preview',
    author: 'Tariqul Islam',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 1760,
    isSample: true,
    publishedAt: hoursAgo(15),
  },
  {
    _id: 'art-16',
    title: 'Chattogram Customs digitizes cold-chain clearance for perishable agro-exports',
    slug: 'chattogram-customs-digitizes-cold-chain-clearance-agro-exports',
    category: 'port-and-trade',
    excerpt:
      'Pre-arrival electronic declarations trim inspection times for frozen shrimp, vegetables, and hill-tract fruits to under four hours.',
    body: `Exporters of frozen seafood, fresh produce, and specialty hill-tract fruits are seeing markedly lower spoilage rates after Chattogram Custom House activated a dedicated Green Channel for temperature-controlled reefer containers.

Under the digital workflow, phytosanitary certificates and lab test reports are verified online before trucks reach the port gate, cutting average clearance time from 18 hours to under four hours. Seafood processors in Sagarika and Patenga said faster turnarounds directly improve shelf life in European and Middle Eastern supermarkets.`,
    featuredImage: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Refrigerated freight and port logistics operations. Photo: Sample preview',
    author: 'Nafis Chowdhury',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 1510,
    isSample: true,
    publishedAt: hoursAgo(16),
  },
  {
    _id: 'art-17',
    title: 'Khatunganj wholesale spice market stabilizes as fresh import shipments clear outer anchorage',
    slug: 'khatunganj-wholesale-spice-market-stabilizes-fresh-shipments',
    category: 'business',
    excerpt:
      'Traders in Chattogram’s centuries-old commodity hub report softer wholesale prices for lentils, cardamom, and edible oil ahead of winter weddings.',
    body: `Wholesale prices for key kitchen staples and imported spices eased between four and nine percent this week across Khatunganj and Chaktai, Chattogram's historic wholesale trading district, following the arrival of 18 bulk carriers at the outer anchorage.

Commodity traders credited smoother letter-of-credit settlements and improved lighterage vessel movement along the Karnaphuli for replenishing warehouse stocks ahead of the winter wedding and festival season.

Retailers in Reazuddin Bazar and Kazir Dewri said consumers should begin feeling the relief in neighbourhood markets within the next ten days.`,
    featuredImage: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Spices and wholesale commodities traded in traditional markets. Photo: Sample preview',
    author: 'Nafis Chowdhury',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 1690,
    isSample: true,
    publishedAt: hoursAgo(17),
  },
  {
    _id: 'art-18',
    title: 'Global container shipping rates ease as new mega-vessels enter Asia–Europe routes',
    slug: 'global-container-shipping-rates-ease-new-mega-vessels',
    category: 'world',
    excerpt:
      'Maritime indices show spot freight charges down 14 percent over two months, offering welcome breathing room to South Asian exporters.',
    body: `Global container freight benchmarks fell for a sixth consecutive week as shipping alliances deployed a wave of newly delivered 24,000-TEU methanol-ready vessels along major Asia–Europe and trans-Pacific corridors.

Maritime analysts in Singapore and London noted that expanded fleet capacity is gradually offsetting longer transit routes around southern Africa, bringing spot rates down 14 percent from autumn highs.

For export-driven economies across South Asia, including Bangladesh, India, and Vietnam, calmer freight markets are helping factories lock in more predictable annual shipping contracts for 2027.`,
    featuredImage: 'https://images.unsplash.com/photo-1524522173746-f628baad3644?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'International container carrier sailing across open ocean routes. Photo: Sample preview',
    author: 'World Desk',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 1620,
    isSample: true,
    publishedAt: hoursAgo(18),
  },
  {
    _id: 'art-19',
    title: 'BIMSTEC maritime ministers agree on shared cyclone early-warning and search network',
    slug: 'bimstec-maritime-ministers-agree-shared-cyclone-early-warning',
    category: 'world',
    excerpt:
      'Seven Bay of Bengal nations sign real-time buoy data pact to protect coastal fishing fleets and merchant shipping.',
    body: `Transport and maritime ministers from the seven BIMSTEC member states have endorsed a real-time oceanographic data-sharing protocol designed to give coastal fishing trawlers and merchant vessels earlier warnings of rapidly intensifying Bay of Bengal cyclones.

Under the agreement, meteorological agencies in Bangladesh, India, Sri Lanka, Myanmar, Thailand, Nepal, and Bhutan will pool satellite imagery, deep-ocean wave buoys, and search-and-rescue radio frequencies.

Regional diplomats praised the pact as a practical example of Bay of Bengal cooperation that directly saves lives along vulnerable fishing coasts from Cox's Bazar to Odisha.`,
    featuredImage: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Storm fronts and waves tracked across the Bay of Bengal. Photo: Sample preview',
    author: 'World Desk',
    district: "Cox's Bazar",
    featured: false,
    lead: false,
    status: 'published',
    views: 1410,
    isSample: true,
    publishedAt: hoursAgo(19),
  },
  {
    _id: 'art-20',
    title: 'Indo-Pacific green hydrogen corridors draw fresh investment from Japanese and Korean consortia',
    slug: 'indo-pacific-green-hydrogen-corridors-japanese-korean-investment',
    category: 'world',
    excerpt:
      'Energy planners spotlight coastal industrial ports as future bunkering hubs for zero-emission maritime fuels.',
    body: `Leading energy consortia from Japan and South Korea have announced $4.2 billion in joint feasibility and pilot investments to establish green ammonia and hydrogen bunkering hubs across key Indo-Pacific ports.

Industry delegates at the Asia Clean Maritime Forum emphasized that ports with adjacent solar-wind potential and deep-water berths will gain a decisive competitive edge as international shipping fleets transition away from heavy fuel oil over the next decade.`,
    featuredImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Solar and clean energy arrays supporting industrial decarbonization. Photo: Sample preview',
    author: 'World Desk',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 1290,
    isSample: true,
    publishedAt: hoursAgo(20),
  },
  {
    _id: 'art-21',
    title: 'Chattogram International Film & Music Showcase draws indie directors to Theatre Institute',
    slug: 'chattogram-international-film-music-showcase-theatre-institute',
    category: 'showtime',
    excerpt:
      'Five days of coastal documentaries, folk-rock concerts, and student shorts pack Theatre Institute Chattogram and Shilpakala Academy.',
    body: `Cinephiles and indie musicians filled the courtyard of Theatre Institute Chattogram (TIC) last night for the opening gala of the annual Chattogram International Film & Music Showcase.

Featuring 38 short films and documentaries from Bangladesh, India, Sri Lanka, and Southeast Asia, this year's programme spotlights stories of maritime heritage, hill-tract folk traditions, and urban youth culture.

Evening concerts pairing Chattogram's famed rock heritage with traditional Maizbhandari and acoustic hill melodies drew standing ovations from a packed audience.`,
    featuredImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Live stage lights and cultural performance at an evening festival. Photo: Sample preview',
    author: 'Raisa Karim',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 1870,
    isSample: true,
    publishedAt: hoursAgo(21),
  },
  {
    _id: 'art-22',
    title: 'Rock legends of Chattogram reunite for coastal charity concert at MA Aziz Stadium',
    slug: 'rock-legends-chattogram-reunite-charity-concert-ma-aziz-stadium',
    category: 'showtime',
    excerpt:
      'Three generations of Port City bands take the stage to fund community music schools in Agrabad, Halishahar, and Rangamati.',
    body: `Chattogram—widely celebrated as the birthplace of Bangladeshi band music—hosted an unforgettable night of classic guitars and choral anthems as veteran rockers joined emerging indie acts at MA Aziz Stadium.

Organizers announced that ticket proceeds will equip three youth music classrooms with instruments and recording gear across Chattogram and Rangamati, ensuring the Port City's musical legacy thrives among a new generation.`,
    featuredImage: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Crowd cheering under concert lights at a stadium music night. Photo: Sample preview',
    author: 'Raisa Karim',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 2040,
    isSample: true,
    publishedAt: hoursAgo(22),
  },
  {
    _id: 'art-23',
    title: 'CUET robotics team wins regional autonomous river-cleaner challenge in Singapore',
    slug: 'cuet-robotics-team-wins-autonomous-river-cleaner-challenge',
    category: 'education',
    excerpt:
      'Engineering undergraduates from Raozan built a solar-powered catamaran that collects floating plastics using computer vision.',
    body: `A six-member robotics team from Chittagong University of Engineering & Technology (CUET) has clinched first prize at the Asia-Pacific Marine Robotics Challenge in Singapore with an autonomous, solar-powered river skimmer inspired by the Karnaphuli.

The low-cost prototype uses onboard cameras to distinguish floating plastic bottles from water hyacinths, automatically returning to dock when its collection mesh reaches capacity. Municipal engineers in Chattogram have invited the students to test a full-scale unit along Chaktai Khal next month.`,
    featuredImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Engineering students testing robotics and sensor prototypes in the lab. Photo: Sample preview',
    author: 'Dr. Anisur Rahman',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 2310,
    isSample: true,
    publishedAt: hoursAgo(23),
  },
  {
    _id: 'art-24',
    title: 'Rangamati Kaptai Lake solar ferry pilot cuts diesel smoke on remote island school routes',
    slug: 'rangamati-kaptai-lake-solar-ferry-pilot-island-school-routes',
    category: 'coast-and-hills',
    excerpt:
      'Quiet electric wooden boats now carry 400 students daily between hillside villages and district high schools.',
    body: `Mornings on Kaptai Lake are noticeably quieter this month as six retrofitted solar-electric wooden ferries began carrying school children across remote inlets of Rangamati district.

Designed by local boatbuilders working with renewable energy engineers, the vessels charge overnight at lakeside solar jetties and glide silently across the turquoise reservoir, slashing fuel expenses by 70 percent while keeping oil slicks out of the water.`,
    featuredImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Calm mountain lake surrounded by forested hills at dawn. Photo: Sample preview',
    author: 'Ching Mong Marma',
    district: 'Rangamati',
    featured: false,
    lead: false,
    status: 'published',
    views: 1740,
    isSample: true,
    publishedAt: hoursAgo(24),
  },
  {
    _id: 'art-25',
    title: 'Khagrachhari eco-trails open community homestay network ahead of winter festival',
    slug: 'khagrachhari-eco-trails-open-community-homestay-network',
    category: 'coast-and-hills',
    excerpt:
      'Indigenous women entrepreneurs launch 30 solar-lit hillside cottages near Alutila and Sajek approach routes.',
    body: `A cooperative of women entrepreneurs in Khagrachhari has launched 30 certified eco-homestays nestled along scenic bamboo ridges near Alutila and Dighinala, offering travellers authentic hill-tract cuisine, handloom workshops, and guided forest walks.

District tourism officials noted that community-led lodging keeps hospitality revenue inside local villages while encouraging conservation of spring watersheds.`,
    featuredImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Sunlit forest trails in the hills of Khagrachhari. Photo: Sample preview',
    author: 'Ching Mong Marma',
    district: 'Khagrachhari',
    featured: false,
    lead: false,
    status: 'published',
    views: 1480,
    isSample: true,
    publishedAt: hoursAgo(25),
  },
  {
    _id: 'art-26',
    title: 'Chandpur hilsa research station reports healthier juvenile stocks after sanctuary patrols',
    slug: 'chandpur-hilsa-research-station-reports-healthier-juvenile-stocks',
    category: 'bangladesh',
    excerpt:
      'Biologists at the Padma–Meghna confluence credit 22-day breeding bans and fisherfolk food-grain support for a 9 percent rebound.',
    body: `Fisheries scientists at the Bangladesh Fisheries Research Institute station in Chandpur have reported a nine percent increase in juvenile hilsa density along the Lower Meghna sanctuary following strict enforcement of the autumn breeding ban.

Researchers emphasized that timely rice rations and alternative livelihood stipends for riverine fishing families in Chandpur, Lakshmipur, and Noakhali were crucial to keeping compliance high during the closed season.`,
    featuredImage: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'River confluence waters at sunrise in southern Bangladesh. Photo: Sample preview',
    author: 'Sajjad Hossain',
    district: 'Chandpur',
    featured: false,
    lead: false,
    status: 'published',
    views: 1650,
    isSample: true,
    publishedAt: hoursAgo(26),
  },
  {
    _id: 'art-27',
    title: 'Noakhali and Lakshmipur coastal afforestation adds 1.2 million mangrove saplings',
    slug: 'noakhali-lakshmipur-coastal-afforestation-mangrove-saplings',
    category: 'bangladesh',
    excerpt:
      'Forest department and youth climate clubs fortify newly accreted Meghna estuary chars against cyclone storm surges.',
    body: `Coastal foresters and local college volunteers have planted 1.2 million keora and baen mangrove saplings across newly accreted char islands in Noakhali and Lakshmipur, creating a living green wall against Bay of Bengal storm surges.

Satellite monitoring shows earlier greenbelt plantings along Nijhum Dwip and Hatiya have already reduced embankment erosion by more than a third during severe cyclonic tides.`,
    featuredImage: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Dense coastal woodland and mangrove belt protecting shoreline communities. Photo: Sample preview',
    author: 'Maliha Tabassum',
    district: 'Noakhali',
    featured: false,
    lead: false,
    status: 'published',
    views: 1390,
    isSample: true,
    publishedAt: hoursAgo(27),
  },
  {
    _id: 'art-28',
    title: 'Chattogram Women’s Premier Cricket League kicks off with record eight district squads',
    slug: 'chattogram-womens-premier-cricket-league-record-eight-squads',
    category: 'sports',
    excerpt:
      'Spinners from Cox’s Bazar and Cumilla steal the opening weekend spotlight at MA Aziz Stadium.',
    body: `Women's cricket in southeastern Bangladesh reached a new milestone this weekend as eight district franchises—up from five last year—took the field for the Chattogram Women's Premier League at MA Aziz Stadium.

Selectors praised the sharp fielding standards and wrist-spin depth emerging from school coaching camps in Cumilla, Feni, and Cox's Bazar, noting that several teenagers are already on the radar for the national emerging squad.`,
    featuredImage: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Stadium turf prepared for tournament fixtures. Photo: Sample preview',
    author: 'Kamrul Hasan',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 1580,
    isSample: true,
    publishedAt: hoursAgo(28),
  },
  {
    _id: 'art-29',
    title: 'Abahani Chattogram edge past rivals in thrilling late-goal Port City Derby',
    slug: 'abahani-chattogram-edge-past-rivals-port-city-derby',
    category: 'sports',
    excerpt:
      'An 87th-minute volley seals three crucial points in front of 14,000 roaring supporters.',
    body: `Chattogram Abahani snatched a dramatic 2–1 victory in the Port City Derby last evening, riding an 87th-minute edge-of-the-box volley that sent 14,000 home fans into raptures.

The hosts dominated possession through midfield discipline and relentless wing play, climbing into the top three of the domestic football standings with four fixtures remaining before the winter break.`,
    featuredImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Evening football action under bright stadium lights. Photo: Sample preview',
    author: 'Kamrul Hasan',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 1710,
    isSample: true,
    publishedAt: hoursAgo(29),
  },
  {
    _id: 'art-30',
    title: 'Weekend Walk: Rediscovering CRB’s century-old rain trees and railway heritage',
    slug: 'weekend-walk-rediscovering-crb-rain-trees-railway-heritage',
    category: 'magazine',
    excerpt:
      'From red-brick colonial arches to morning tea stalls beneath Shirish Tala, Central Railway Building remains Chattogram’s green lung.',
    body: `At 6:30 on a crisp winter morning, sunlight filters through the towering canopy of century-old rain trees at Central Railway Building (CRB), casting lace-like shadows across winding hilltop lanes.

For generations of Chattogram residents, CRB is far more than a historic railway headquarters—it is the city's living room, open-air theatre, and botanical sanctuary. Heritage architects and citizen groups have spent recent years documenting its red-brick verandas and rare bird species, reminding policymakers why green heritage is priceless in a fast-growing metropolis.`,
    featuredImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Sunlight streaming through ancient canopy trees along a quiet lane. Photo: Sample preview',
    author: 'Farhana Rahman',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 2190,
    isSample: true,
    publishedAt: hoursAgo(30),
  },
  {
    _id: 'art-31',
    title: 'Mezban to Maritime Poetry: New anthology celebrates 500 years of Chattogram letters',
    slug: 'mezban-to-maritime-poetry-new-anthology-chattogram-letters',
    category: 'arts-and-letters',
    excerpt:
      'Bilingual essays and translated ballads trace how seafaring dialects and Sufi lyrics shaped the Port City’s literary voice.',
    body: `A newly published 420-page anthology launched at Chattogram's Cheragi Pahar book corridor brings together English translations of medieval Arakan-court poetry, colonial port diaries, and contemporary essays by Port City novelists.

Editors say the collection highlights Chattogram's distinctive cosmopolitanism—a literary sensibility shaped by monsoon tides, hillside monasteries, and centuries of maritime exchange across the Indian Ocean.`,
    featuredImage: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Shelves of literary classics and regional histories. Photo: Sample preview',
    author: 'Raisa Karim',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 1320,
    isSample: true,
    publishedAt: hoursAgo(31),
  },
  {
    _id: 'art-32',
    title: 'Agrabad fintech startups attract $18m seed funding for digital freight and SME invoicing',
    slug: 'agrabad-fintech-startups-attract-seed-funding-digital-freight',
    category: 'business',
    excerpt:
      'Founders building customs-paperwork automation and coastal logistics apps put Chattogram on South Asia’s startup map.',
    body: `Three B2B logistics and fintech startups headquartered in Agrabad and GEC Circle have closed a combined $18 million in regional seed funding, signalling growing venture-capital appetite for software built around real-world maritime supply chains.

Their platforms help clearing-and-forwarding agents digitize bills of lading, track container detention windows, and unlock instant invoice financing for small garment and leather exporters.`,
    featuredImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Modern commercial skyline in the business district. Photo: Sample preview',
    author: 'Nafis Chowdhury',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 1540,
    isSample: true,
    publishedAt: hoursAgo(32),
  },
  {
    _id: 'art-33',
    title: 'Brahmanbaria and Cumilla handloom weavers adopt natural dyes for boutique export lines',
    slug: 'brahmanbaria-cumilla-handloom-weavers-adopt-natural-dyes',
    category: 'business',
    excerpt:
      'Artisan clusters revive indigo and marigold khadi fabrics, winning shelf space in Dhaka, London, and Tokyo concept stores.',
    body: `Master weavers across Cumilla's Chandina belt and neighbouring Brahmanbaria are experiencing a revival in demand for hand-spun khadi dyed with natural indigo, pomegranate rind, and marigold petals.

Design collectives partnering with rural looms say eco-conscious global buyers are willing to pay a premium for traceable, zero-chemical textiles shipped directly through Chattogram Port.`,
    featuredImage: 'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Artisanal handloom textiles and natural dyed fabrics. Photo: Sample preview',
    author: 'Maliha Tabassum',
    district: 'Brahmanbaria',
    featured: false,
    lead: false,
    status: 'published',
    views: 1360,
    isSample: true,
    publishedAt: hoursAgo(33),
  },
  {
    _id: 'art-34',
    title: 'Chattogram Medical College inaugurates automated trauma & cardiac triage wing',
    slug: 'chattogram-medical-college-inaugurates-trauma-cardiac-triage',
    category: 'education',
    excerpt:
      'New 120-bed emergency unit introduces digital patient tracking to serve referrals from across all eleven southeastern districts.',
    body: `Chattogram Medical College Hospital (CMCH) has opened an upgraded 120-bed emergency trauma and cardiac triage wing equipped with rapid-response imaging and digital bed-availability boards.

Senior physicians said the expansion will cut critical golden-hour waiting times for patients referred from highway corridors, hill-tract upazilas, and coastal districts across the division.`,
    featuredImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Modern medical and academic hospital corridor. Photo: Sample preview',
    author: 'Dr. Anisur Rahman',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 1810,
    isSample: true,
    publishedAt: hoursAgo(34),
  },
  {
    _id: 'art-35',
    title: 'Opinion: Making Chattogram’s shuttle train a model for green university transit',
    slug: 'opinion-making-chattograms-shuttle-train-model-green-transit',
    category: 'opinion',
    excerpt:
      'With cleaner carriages, solar station roofs, and better scheduling, CU’s beloved shuttle can inspire commuter rail across the city.',
    body: `Few universities anywhere in the world boast a daily commuter train as iconic as the University of Chittagong shuttle. For half a century, its rhythmic clatter from Bottoli to Fateyabad has carried poets, scientists, and lifelong friendships up into the hills.

Yet overcrowded compartments and aging rolling stock remind us how urgently the service deserves modern investment. Introducing electric-assisted carriages, shaded platforms, and real-time departure displays would not only serve 28,000 students with dignity—it could serve as the blueprint for a wider Chattogram metropolitan commuter rail network.`,
    featuredImage: 'https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Commuter railway line winding through green outskirts. Photo: Sample preview',
    author: 'Farhana Rahman',
    district: 'Chattogram',
    featured: false,
    lead: false,
    status: 'published',
    views: 1640,
    isSample: true,
    publishedAt: hoursAgo(35),
  },
  {
    _id: 'art-36',
    title: 'Lakshmipur agro-hub opens cold-storage terminal for coconut and betel-nut cooperatives',
    slug: 'lakshmipur-agro-hub-opens-cold-storage-terminal',
    category: 'bangladesh',
    excerpt:
      'Solar-backed storage silos help coastal farmers retain harvest quality and sell during peak national market windows.',
    body: `Agricultural cooperatives in Lakshmipur have inaugurated a 2,500-tonne solar-assisted cold-storage and grading hub designed to curb post-harvest losses for regional coconut, betel-nut, and winter vegetable growers.

Local farmers previously had to sell perishable crops immediately at depressed harvest-time prices. With reliable grading and direct highway links to Chattogram and Dhaka wholesale markets, cooperative members expect annual household earnings to climb by 20 percent.`,
    featuredImage: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Green farmlands and agricultural cooperatives in coastal Bangladesh. Photo: Sample preview',
    author: 'Sajjad Hossain',
    district: 'Lakshmipur',
    featured: false,
    lead: false,
    status: 'published',
    views: 1250,
    isSample: true,
    publishedAt: hoursAgo(36),
  },
];
