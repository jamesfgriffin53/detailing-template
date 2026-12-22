/**
 * ═══════════════════════════════════════════════════════════════════
 *  SITE CONFIG — the ONE file to edit when reusing this template
 * ═══════════════════════════════════════════════════════════════════
 *  Change the business name, phone, email, address, hours, service
 *  areas, services, packages, reviews and FAQs here, then run:
 *
 *      node build.mjs
 *
 *  Every page (HTML, sitemap, schema, nav, footer) is regenerated from
 *  this file. You normally never need to touch build.mjs.
 *
 *  Images: drop replacements into /images with the same file names,
 *  or change the "image" paths below.
 * ═══════════════════════════════════════════════════════════════════
 */

export const SITE = {
  /* Where the finished site will live (used for canonical URLs, sitemap, schema). No trailing slash. */
  url: "https://detailing-template.pages.dev",

  business: {
    name: "Blackline Detailing",
    shortName: "Blackline",
    logoTop: "BLACKLINE",
    logoBottom: "AUTO DETAILING",
    tagline: "Precision Detailing. Unmatched Protection.",
    phone: "(417) 555-5555",
    phoneHref: "tel:+14175555555",
    email: "hello@blacklinedetailing.com",
    addressLine1: "123 Main Street",
    addressLine2: "Springfield, MO 65806",
    street: "123 Main Street",
    city: "Springfield",
    state: "MO",
    stateName: "Missouri",
    zip: "65806",
    region: "Southwest Missouri",
    geo: { lat: 37.2089, lng: -93.2923 },
    priceRange: "$$",
    hours: [
      { days: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
      { days: "Saturday", time: "9:00 AM – 3:00 PM" },
      { days: "Sunday", time: "Closed" },
    ],
    /* schema.org opening hours */
    hoursSchema: [
      { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
      { days: ["Saturday"], opens: "09:00", closes: "15:00" },
    ],
    social: {
      facebook: "",
      instagram: "",
      google: "",
    },
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services/" },
    { label: "Packages", href: "/packages/" },
    { label: "About", href: "/about/" },
    { label: "Reviews", href: "/reviews/" },
    { label: "Contact", href: "/contact/" },
  ],

  hero: {
    eyebrow: "Springfield, MO · Ceramic Coating & Detailing Studio",
    line1: "Premium Detailing",
    line2: "For A Higher Standard",
    sub: "Paint protection, ceramic coatings, interior detailing and more. Keep your vehicle looking its best inside and out.",
    image: "/images/hero-studio-corvette.webp",
    imageMobile: "/images/hero-studio-corvette-960.webp",
    imageAlt: "Silver Corvette in a dark detailing studio under hexagonal LED lights with magenta neon accents",
    primaryCta: "Get A Quote",
    secondaryCta: "View Packages",
    badges: ["Certified Ceramic Coating Installer", "Paint-Safe Hand Wash Methods", "Satisfaction Guaranteed"],
  },

  stats: [
    { value: "7-Year", label: "Flagship ceramic protection" },
    { value: "100%", label: "Hand wash, paint-safe process" },
    { value: "5.0 ★", label: "Average demo rating" },
    { value: "9+", label: "Southwest Missouri cities served" },
  ],

  services: [
    {
      slug: "ceramic-coating",
      name: "Ceramic Coating",
      short: "3-Year, 5-Year and 7-Year hydrophobic paint protection with extreme mirror gloss, UV and chemical resistance.",
      image: "/images/ceramic-coating-application.webp",
      imageAlt: "Detailer in black gloves applying ceramic coating to a glossy dark hood under hexagonal lights",
      icon: "shield",
      title: "Ceramic Coating in Springfield, MO",
      intro: "A professionally installed ceramic coating bonds to your clear coat and creates a hard, slick, hydrophobic layer that repels water, dirt, road salt and UV damage — and makes every wash faster.",
      bullets: [
        "3-Year, 5-Year and 7-Year coating packages",
        "Glass, wheel and trim coatings available",
        "Extreme hydrophobic water beading and self-cleaning effect",
        "UV, chemical and bird-dropping resistance",
        "Deep, wet-look mirror gloss",
        "Every coating starts with proper decontamination and paint correction",
      ],
      body: [
        "Not all coatings are equal, and neither is every installation. We start with a thorough decontamination wash, iron remover and clay bar, then correct the paint so the coating locks in a flawless finish rather than sealing in swirl marks.",
        "Choose the durability that fits how you drive and how long you plan to keep the vehicle. Add glass, wheel-face and trim coatings for protection on every surface.",
      ],
      options: [
        { name: "3-Year Ceramic Coating", detail: "Entry-level professional protection. Great gloss, strong hydrophobic performance." },
        { name: "5-Year Ceramic Coating", detail: "Our most popular balance of durability, gloss and value." },
        { name: "7-Year Flagship Coating", detail: "Maximum hardness, depth and longevity for enthusiasts and new vehicles." },
        { name: "Glass, Wheel & Trim Coatings", detail: "Hydrophobic glass, coated wheel faces that release brake dust, and UV-protected trim." },
      ],
    },
    {
      slug: "full-detailing",
      name: "Full Interior & Exterior Detailing",
      short: "Deep steam and extraction, leather care, odor elimination, foam wash, iron decontamination, clay bar and ceramic sealant.",
      image: "/images/interior-detailing-cockpit.webp",
      imageAlt: "Immaculate freshly detailed black leather and Alcantara sports car interior",
      icon: "sparkle",
      title: "Full Interior & Exterior Detailing",
      intro: "A complete reset for your vehicle, inside and out. We remove embedded dirt, stains, odors and road grime and finish with protection so the results last.",
      bullets: [
        "Deep interior steam cleaning and hot-water extraction",
        "Leather cleaning and conditioning",
        "Odor elimination treatment",
        "Hand foam wash with two-bucket, paint-safe method",
        "Iron decontamination and clay bar treatment",
        "Ceramic sealant for months of slick, glossy protection",
      ],
      body: [
        "Daily drivers, family SUVs, work trucks and weekend toys all get the same careful process. Carpets and seats are extracted, vents and seams are detailed with brushes and steam, and glass is finished streak-free.",
        "Outside, we safely remove bonded contaminants that a normal wash leaves behind, then apply a ceramic sealant for lasting shine and easier maintenance.",
      ],
      options: [
        { name: "Interior Detail", detail: "Vacuum, steam, extraction, leather care, interior glass and trim dressing." },
        { name: "Exterior Detail", detail: "Foam wash, decontamination, clay bar, wheels, tires and ceramic sealant." },
        { name: "Full Detail", detail: "Interior and exterior together — the complete refresh." },
      ],
    },
    {
      slug: "paint-correction",
      name: "Paint Correction & Gloss Enhancement",
      short: "1-stage and 2-stage machine polishing to remove swirl marks, light scratches, haze and oxidation.",
      image: "/images/paint-correction-polishing.webp",
      imageAlt: "Dual-action polisher buffing a mirror-black sports car fender under hexagonal LED lights",
      icon: "polish",
      title: "Paint Correction & Gloss Enhancement",
      intro: "Swirl marks, holograms, light scratches and oxidation dull your paint. Machine polishing safely levels the clear coat to restore depth, clarity and a true mirror finish.",
      bullets: [
        "1-stage gloss enhancement for light swirl marks and haze",
        "2-stage correction for heavier swirls, scratches and oxidation",
        "Paint depth measured before and during correction",
        "Removes wash-induced swirls and water spot etching",
        "The essential prep step before any ceramic coating",
      ],
      body: [
        "We inspect your paint under dedicated lighting, measure clear coat thickness, and choose the pad and polish combination that removes defects with the least clear coat removed.",
        "Correction is what separates a coating that looks good from one that looks incredible — so every ceramic package includes the level of correction it needs.",
      ],
      options: [
        { name: "Gloss Enhancement (1-Stage)", detail: "Removes light swirls and haze, boosts gloss and clarity." },
        { name: "Paint Correction (2-Stage)", detail: "Compound plus polish to remove heavier defects for a showroom finish." },
      ],
    },
    {
      slug: "maintenance-specialty",
      name: "Maintenance & Specialty Care",
      short: "Ceramic maintenance washes, headlight restoration, engine bay detailing and new-car prep.",
      image: "/images/hero-studio-corvette.webp",
      imageAlt: "Detailed sports car in a dark studio with hexagonal LED lights",
      icon: "wrench",
      title: "Maintenance & Specialty Care",
      intro: "Keep your coating and detail looking new, and take care of the details that make a vehicle feel fresh again.",
      bullets: [
        "Ceramic maintenance washes and top-up protection",
        "Headlight restoration for cloudy, yellowed lenses",
        "Engine bay detailing",
        "New-car prep and dealer-film removal",
      ],
      body: [
        "Coated vehicles stay protected longer with regular, coating-safe maintenance washes. We use pH-neutral products and soft media that won't strip or mar your protection.",
        "Specialty services bring back clarity to headlights, clean up neglected engine bays, and prep new vehicles so they look better than the day they left the lot.",
      ],
      options: [
        { name: "Ceramic Maintenance Wash", detail: "Gentle, coating-safe wash with wheels, glass and spray-sealant top-up." },
        { name: "Headlight Restoration", detail: "Wet-sand and polish cloudy lenses, sealed with UV protection." },
        { name: "Engine Bay Detail", detail: "Careful degreasing, detailing and dressing of engine bay plastics." },
        { name: "New-Car Prep", detail: "Remove dealer stickers and transit film, correct, and protect." },
      ],
    },
  ],

  packages: [
    {
      name: "Signature Full Detail",
      tag: "Inside & Out Reset",
      price: "Get a Quote",
      summary: "A complete interior and exterior detail that brings your vehicle back to its best.",
      features: [
        "Hand foam wash & wheel deep clean",
        "Iron decontamination & clay bar",
        "Ceramic sealant protection",
        "Deep steam & carpet/seat extraction",
        "Leather cleaning & conditioning",
        "Interior glass & trim finishing",
      ],
      featured: false,
    },
    {
      name: "Gloss Enhancement + 3-Yr Ceramic",
      tag: "Most Popular",
      price: "Get a Quote",
      summary: "Boost gloss and lock it in with three years of professional ceramic protection.",
      features: [
        "Full decontamination wash",
        "1-stage gloss enhancement polish",
        "3-year professional ceramic coating",
        "Wheels cleaned & dressed",
        "Exterior trim protected",
        "Ceramic care kit & aftercare guide",
      ],
      featured: true,
    },
    {
      name: "2-Stage Correction + 7-Yr Flagship Ceramic",
      tag: "Ultimate Protection",
      price: "Get a Quote",
      summary: "Our flagship: maximum defect removal followed by our longest-lasting coating.",
      features: [
        "Full decontamination wash",
        "2-stage paint correction",
        "7-year flagship ceramic coating",
        "Glass coating included",
        "Wheel face coating included",
        "Annual inspection wash included",
      ],
      featured: false,
    },
  ],

  process: [
    { title: "Book & Inspect", text: "Request your free quote. We inspect your paint and interior under studio lighting and recommend the right service." },
    { title: "Prep & Correct", text: "Safe hand wash, iron decontamination and clay bar, then machine polishing to remove swirls and restore clarity." },
    { title: "Protect & Deliver", text: "Ceramic coating or sealant is applied, cured and inspected. You pick up a vehicle that looks better than new." },
  ],

  whyUs: [
    { title: "Paint-Safe Methods", text: "Two-bucket hand washes, soft media and pH-balanced products — never automatic brushes." },
    { title: "Studio Lighting", text: "Hexagonal LED inspection lighting reveals every swirl so nothing gets missed." },
    { title: "Correction Before Coating", text: "We perfect the paint first, so your coating locks in a flawless finish." },
    { title: "Clear Recommendations", text: "Honest advice on the package that fits your vehicle, budget and how you drive." },
  ],

  gallery: [
    { image: "/images/hero-studio-corvette.webp", alt: "Silver Corvette finished in the detailing studio", caption: "Studio Finish" },
    { image: "/images/ceramic-coating-application.webp", alt: "Ceramic coating being applied by hand", caption: "Ceramic Coating" },
    { image: "/images/paint-correction-polishing.webp", alt: "Machine polishing a black fender", caption: "Paint Correction" },
    { image: "/images/interior-detailing-cockpit.webp", alt: "Detailed black leather interior", caption: "Interior Detailing" },
  ],

  /* DEMO reviews — replace with the client's real reviews before launch. */
  reviews: [
    { name: "Demo Review — Mike R.", vehicle: "Chevy Silverado", rating: 5, text: "The ceramic coating is unreal. Water sheets right off and the truck still looks freshly detailed weeks later." },
    { name: "Demo Review — Sarah T.", vehicle: "Tesla Model Y", rating: 5, text: "They corrected the swirl marks on my black paint and it looks like a mirror now. Super professional from start to finish." },
    { name: "Demo Review — Jason L.", vehicle: "Ford Explorer", rating: 5, text: "Three kids and a dog, and the interior came back spotless. No more odors. Highly recommend the full detail." },
    { name: "Demo Review — Amanda K.", vehicle: "BMW 3 Series", rating: 5, text: "Booked the 5-year coating and the gloss is incredible. They walked me through the aftercare and answered every question." },
    { name: "Demo Review — Chris D.", vehicle: "Toyota Tacoma", rating: 5, text: "Headlights were yellow and cloudy, now they're crystal clear. Great attention to detail." },
    { name: "Demo Review — Lauren P.", vehicle: "Jeep Grand Cherokee", rating: 5, text: "Easy to schedule, fair quote, and the results speak for themselves. This is my go-to detailing studio now." },
  ],

  faqs: [
    { q: "How long does a ceramic coating last?", a: "Depending on the package and how the vehicle is maintained, professional ceramic coatings typically last 3, 5 or 7 years. Regular coating-safe maintenance washes help it last longer." },
    { q: "Do I need paint correction before ceramic coating?", a: "In most cases, yes. A coating locks in whatever is underneath it, so we remove swirl marks and defects first to make sure the finish is flawless." },
    { q: "How long does a full detail take?", a: "A full interior and exterior detail usually takes most of a day. Ceramic coating packages typically need one to three days including curing time. We'll give you an exact timeframe with your quote." },
    { q: "Can you remove pet hair, stains and odors?", a: "Yes. We use compressed air, specialized tools, steam and hot-water extraction to remove pet hair and stains, and odor treatments to neutralize smells at the source." },
    { q: "Is ceramic coating worth it on a new car?", a: "New vehicles are the ideal time to coat. The paint is in its best condition, and the coating protects it from day one while making washes much easier." },
    { q: "What areas do you serve?", a: "We're based in Springfield, Missouri and serve drivers from Ozark, Nixa, Republic, Battlefield, Willard, Strafford, Rogersville, Branson and surrounding Southwest Missouri." },
  ],

  serviceAreas: [
    { name: "Springfield", slug: "springfield", blurb: "Our home base. Ceramic coating, paint correction and full detailing for Springfield drivers, from downtown to south Springfield." },
    { name: "Ozark", slug: "ozark", blurb: "Ozark vehicle owners trust our studio for long-lasting ceramic protection and deep interior detailing." },
    { name: "Nixa", slug: "nixa", blurb: "Just south of Springfield, Nixa drivers bring us daily drivers, trucks and family SUVs for detailing and coating." },
    { name: "Republic", slug: "republic", blurb: "Republic residents get showroom-quality paint correction and ceramic coating a short drive away." },
    { name: "Battlefield", slug: "battlefield", blurb: "Serving Battlefield with careful hand detailing, ceramic coatings and maintenance washes." },
    { name: "Willard", slug: "willard", blurb: "Willard vehicle owners choose us for swirl-free paint correction and hydrophobic ceramic protection." },
    { name: "Strafford", slug: "strafford", blurb: "From work trucks to weekend cars, we detail and protect vehicles for Strafford drivers." },
    { name: "Rogersville", slug: "rogersville", blurb: "Rogersville drivers count on our studio for interior resets, gloss enhancement and ceramic coatings." },
    { name: "Branson", slug: "branson", blurb: "Branson owners and enthusiasts bring prized vehicles to our Springfield studio for flagship ceramic protection." },
  ],

  quoteForm: {
    /* Leave blank for the built-in demo confirmation. To send leads to GoHighLevel,
       paste a GHL inbound webhook URL here (Automation > Workflow > Inbound Webhook trigger). */
    webhookUrl: "",
    /* Or paste a GoHighLevel form/survey embed URL to replace the built-in form entirely. */
    ghlEmbedUrl: "",
    serviceOptions: [
      "Ceramic Coating",
      "Full Interior & Exterior Detailing",
      "Paint Correction",
      "Maintenance Wash",
      "Headlight Restoration",
      "Not Sure — Recommend Something",
    ],
  },

  seo: {
    titleSuffix: "Blackline Detailing | Springfield, MO",
    defaultDescription: "Blackline Detailing — Precision Detailing. Unmatched Protection. Ceramic coating, paint correction and full interior & exterior detailing in Springfield, MO, serving Ozark, Nixa, Republic and Southwest Missouri.",
    ogImage: "/images/hero-studio-corvette.webp",
  },
};

export default SITE;
