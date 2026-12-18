import { constantValue } from "../../utils/constantValue";

// English UI text - the source of truth for every language.
// hi.js and mr.js mirror these keys; any missing key falls back to English.
// Placeholders: {company} and {city} are filled automatically; others are passed by the component.
// Strings shown through rich() may contain <em>, <strong> and <br>.
// Product content lives in src/utils/allProducts.js (English) and locales/<code>.products.js.

export default {
  common: {
    newTab: "(opens in a new tab)",
    skipToMain: "Skip to main content",
    loading: "Loading...",
    breadcrumb: "Breadcrumb",
    home: "Home",
    products: "Products",
    grades: "Grades",
    productRange: "Product Range",
    viewAllProducts: "View all products",
    quickChat: "Quick chat",
    call: "Call {phone}",
  },

  lang: {
    label: "Language",
    changed: "Language changed to {language}",
  },

  topBar: {
    region: "Accessibility tools and contact",
    // screenReader: "Screen Reader Access",
    tools: "Text size and contrast",
    decrease: "Decrease text size",
    normal: "Normal text size",
    increase: "Increase text size",
    highContrast: "High contrast",
  },

  theme: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    lightOn: "Light theme on",
    darkOn: "Dark theme on",
  },

  a11y: {
    button: "Accessibility options",
    buttonShort: "Accessibility",
    title: "Accessibility Options",
    close: "Close accessibility options",
    description: "Adjust the website to suit your needs. Your choices are saved on this device.",
    textSize: "Text size",
    decrease: "Decrease text size",
    reset: "Reset text size",
    increase: "Increase text size",
    currentSize: "Current text size:",
    colour: "Colour & contrast",
    colourTheme: "Colour theme",
    dark: "Dark",
    light: "Light",
    reading: "Reading & navigation",
    on: "On",
    off: "Off",
    resetAll: "Reset all settings",
    help: "Accessibility help",
    statement: "Accessibility Statement",
    screenReader: "Screen Reader Access",
    sitemap: "Sitemap",
    options: {
      highContrast: { label: "High contrast", hint: "Black, white and yellow for maximum readability" },
      highlightLinks: { label: "Highlight links", hint: "Underline and outline every link" },
      readableFont: { label: "Readable font", hint: "Dyslexia-friendly, no capitals or italics" },
      textSpacing: { label: "Text spacing", hint: "More space between letters, words and lines" },
      pauseMotion: { label: "Pause animations", hint: "Stop sliders, tickers and motion effects" },
      bigCursor: { label: "Large cursor", hint: "Bigger, high-visibility mouse pointer" },
    },
    announce: {
      on: "{option} on",
      off: "{option} off",
      textSize: "Text size {size}%",
      reset: "All accessibility settings reset",
    },
  },

  nav: {
    main: "Main",
    mobile: "Mobile",
    homeLink: "{company} home",
    home: "Home",
    about: "About",
    products: "Products",
    sellScrap: "Sell Scrap",
    catalogue: "Catalogue",
    contact: "Contact",
    getQuote: "Get a Quote",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    whatsappUs: "WhatsApp Us",
    scrapTitle: "Selling SS scrap?",
    scrapText: "We buy 304 & 316 offcuts, turnings, pipes and surplus stock at fair rates.",
    scrapLink: "Get today's rate",
  },

  hero: {
    region: "{company} highlights",
    kicker: "{company} · Stainless Steel 304 & 316 Buy & Sell",
    highlights: "Highlights",
    featured: "Featured",
    slideLabel: "{n} of {total}: {title}",
    tabLabel: "{num} {title} - slide {n} of {total}",
    previous: "Previous slide",
    next: "Next slide",
    play: "Play slideshow",
    pause: "Pause slideshow",
    slides: {
      pipes: {
        tab: "Pipes & Tubes",
        title: "SS 304 & 316 Pipes, <em>Ready in Stock</em>",
        meta: ["Seamless", "Welded", "ERW", "Sch 5S - 160"],
        description:
          "Seamless and welded stainless steel pipes and tubes in 304, 304L, 316 and 316L, grade-checked and supplied with test certificates.",
        cta: "View Pipes & Tubes",
        imageAlt: "Stack of stainless steel pipes",
        badge: "ASTM A312 · TP304 / TP316",
      },
      fittings: {
        tab: "Plates, Flanges & Fittings",
        title: "Plates, Flanges & Fittings <em>Built to Spec</em>",
        meta: ["Weld Neck", "Slip-On", "Buttweld", "Forged"],
        description:
          "Sheets, plates, flanges, buttweld and forged fittings in SS 304 and 316 to ASME, ASTM and EN standards - from one reliable source.",
        cta: "Explore Flanges",
        imageAlt: "Stainless steel forged fittings",
        badge: "ASTM A182 · F304 / F316",
      },
      valves: {
        tab: "Valves & Instrumentation",
        title: "Needle Valves, Manifolds & <em>Tube Fittings</em>",
        meta: ["Needle", "Ball", "Manifold", "Double Ferrule"],
        description:
          "Instrumentation valves, manifold valves and tube fittings in SS 316, plus industrial ball, gate, globe and check valves.",
        cta: "See Valves",
        imageAlt: "Stainless steel industrial valve",
        badge: "SS 316 Instrumentation Range",
      },
      scrap: {
        tab: "We Buy Scrap",
        title: "Sell Your SS 304 & 316 <em>Scrap</em> at a Fair Rate",
        meta: ["Offcuts", "Turnings", "Old Pipes", "Surplus Stock"],
        description:
          "Share photos, grade and approximate weight on WhatsApp. We check the grade, weigh transparently and pay promptly.",
        cta: "Get Scrap Rate",
        imageAlt: "Illustration of stainless steel scrap",
        badge: "Buy & Sell · Scrap Materials",
      },
    },
  },

  marquee: {
    pause: "Pause scrolling {label}",
    play: "Play scrolling {label}",
  },

  home: {
    title: "{company} | Buy & Sell Stainless Steel 304 & 316 Pipes, Plates, Flanges & Scrap",
    description:
      "{company} buys and sells Stainless Steel 304 & 316 pipes, plates, flanges, buttweld & forged fittings, valves and scrap materials in {city}. Genuine grades, fair rates and quick quotes.",
    tickerLabel: "Grades and products",
    ticker: [
      "SS 304",
      "SS 304L",
      "SS 316",
      "SS 316L",
      "Pipes & Tubes",
      "Sheets & Plates",
      "Flanges",
      "Buttweld Fittings",
      "Forged Fittings",
      "Valves & Manifolds",
      "Scrap Buying",
    ],
    assuranceLabel: "Quality assurance",
    assurance: [
      "Mill Test Certificates EN 10204 3.1",
      "Grade Verification on Request",
      "Third-Party Inspection on Request",
      "Heat-Number Traceability",
      "Proper Packing & Marking",
      "Transparent Scrap Weighing",
    ],
  },

  buySell: {
    eyebrow: "What We Do",
    title: "One Partner to <em>Buy & Sell</em> Stainless Steel",
    description:
      "We work on both sides of the stainless steel trade - so you get genuine material when you buy and a fair price when you sell.",
    sellBadge: "We Sell",
    sellTitle: "Prime & surplus SS 304 / 316 material",
    sellItems: [
      "Pipes & tubes - seamless, welded, ERW",
      "Sheets, plates, coils & cut sizes",
      "Flanges, buttweld & forged fittings",
      "Needle valves, manifolds & tube fittings",
    ],
    browse: "Browse Products",
    buyBadge: "We Buy",
    buyTitle: "SS 304 / 316 scrap & dead stock",
    buyItems: [
      "Sheet & plate cuttings and offcuts",
      "Pipe & tube cut pieces",
      "Turnings, borings & machining scrap",
      "Old flanges, fittings, valves & surplus stock",
    ],
    sellScrap: "Sell Your Scrap",
  },

  productSection: {
    eyebrow: "Product Range",
    title: "Stainless Steel 304 & 316, <em>Every Form You Need</em>",
    description:
      "Pipes, plates, flanges, fittings and valves for fabrication, projects and plant maintenance - plus a dedicated desk for buying your stainless steel scrap.",
    explore: "Explore",
    scrapRate: "Get scrap rate",
  },

  why: {
    eyebrow: "Why {company}",
    title: "Built on <em>honest weight</em>, genuine grades & quick replies",
    text: "Whether you are buying one pipe length or selling a truckload of scrap, you deal with people who know stainless steel and value long-term trust over a one-time deal.",
    whatsapp: "WhatsApp Us",
    call: "Call Now",
    reasons: {
      genuine: {
        title: "Genuine 304 & 316 Grades",
        text: "Material is grade-checked and supplied with mill test certificates on request.",
      },
      weighing: {
        title: "Honest Weighing",
        text: "Transparent weighing for every scrap lot - you see exactly what you are paid for.",
      },
      rates: {
        title: "Fair, Market-Linked Rates",
        text: "Clear prices for buying material and selling scrap, linked to the current market.",
      },
      quotes: {
        title: "Quick Quotations",
        text: "Share your list on WhatsApp or call - we respond with a clear quote, fast.",
      },
      stock: {
        title: "Ready Stock",
        text: "Popular sizes of pipes, plates, flanges and fittings available for quick dispatch.",
      },
      dispatch: {
        title: "Reliable Dispatch & Pickup",
        text: "Safe packing and dependable delivery, plus scrap pickup arranged from your site in and around {city}.",
      },
    },
  },

  gradeCompare: {
    eyebrow: "Know Your Grade",
    title: "SS 304 <em>vs</em> SS 316",
    description:
      "Both are austenitic stainless steels. The key difference is molybdenum - and that decides where your material will perform best.",
    note: "Typical composition as per AISI. Exact limits vary by product standard (ASTM A240, A312, A182, A403).",
    typicalUses: "Typical uses",
    explore: "Explore {name}",
    elements: { chromium: "Chromium", nickel: "Nickel", molybdenum: "Molybdenum", carbon: "Carbon" },
    grades: {
      "ss-304-304l": {
        chip: "18/8 Stainless",
        summary: "The everyday all-rounder - clean, formable and easy to weld.",
        uses: ["Food & dairy", "Kitchen equipment", "Water lines", "Architecture"],
      },
      "ss-316-316l": {
        chip: "Marine Grade",
        summary: "Molybdenum-boosted for chlorides, acids and coastal air.",
        uses: ["Chemical & pharma", "Marine & offshore", "Instrumentation", "Coastal sites"],
      },
    },
  },

  stats: {
    eyebrow: "Our Achievements",
    heading: "Numbers that speak for us",
    labels: {
      years: "Years in the Steel Trade",
      clients: "Satisfied Clients",
      tonnes: "Tonnes Traded",
      categories: "Product Categories",
    },
  },

  industries: {
    eyebrow: "Industries We Serve",
    title: "Stainless steel for <em>demanding industries</em>",
    description:
      "From plant maintenance to new projects, our SS 304 and 316 material goes wherever corrosion resistance and hygiene matter.",
    items: {
      oilGas: { name: "Oil & Gas", text: "Process piping, flanges and instrumentation" },
      chemical: { name: "Chemical & Petrochemical", text: "316L lines for corrosive media" },
      pharma: { name: "Pharmaceutical", text: "Clean, weldable 316L tubing and fittings" },
      food: { name: "Food & Dairy", text: "Hygienic 304 sheets, pipes and fittings" },
      water: { name: "Water Treatment", text: "Corrosion-free piping and valves" },
      power: { name: "Power & Energy", text: "High-pressure tubes and forged fittings" },
      marine: { name: "Marine & Shipbuilding", text: "Chloride-resistant 316 material" },
      fabrication: { name: "Fabrication & Construction", text: "Plates, pipes and sections for projects" },
    },
  },

  cta: {
    kicker: "Buy · Sell · Recycle",
    title: "Selling SS scrap or need 304 / 316 material urgently?",
    text: "Talk to {company} today. Share your requirement or scrap details and get a clear, fair quote quickly.",
    whatsapp: "WhatsApp Now",
  },

  floating: {
    label: "Chat with us on WhatsApp",
    short: "Chat with us",
  },

  footer: {
    about:
      "{company} is a {city}-based stainless steel trader. We buy and sell Stainless Steel 304 & 316 pipes, plates, flanges, fittings and scrap materials.",
    quickLinks: "Quick Links",
    quickLinksNav: "Quick links",
    productsGrades: "Products & Grades",
    productsNav: "Products",
    getInTouch: "Get in Touch",
    chatWhatsapp: "Chat on WhatsApp",
    aboutUs: "About Us",
    rights: "All rights reserved.",
    policyNav: "Accessibility and site information",
    designedBy: "Designed & developed by",
  },

  gallery: {
    comingSoon: "Images coming soon",
    imageOf: "{name} - image {n} of {total}",
    previous: "Previous image",
    next: "Next image",
    show: "Show image {n}",
    pause: "Pause image slideshow",
    play: "Play image slideshow",
    stripLabel: "{name} images, scroll horizontally",
    stripImage: "{name} {n}",
    scrollLeft: "Scroll images left",
    scrollRight: "Scroll images right",
    defaultName: "Product",
  },

  spec: {
    specification: "Specification",
    details: "Details",
  },

  product: {
    eyebrowProduct: "Product Range",
    eyebrowGrade: "Grade Guide",
    eyebrowScrap: "Buy & Sell",
    overview: "Overview",
    scrapQuestion: "Have scrap to sell?",
    lookingFor: "Looking for {name}?",
    scrapText: "Send photos, grade and approximate weight - we will share a fair rate quickly.",
    buyText:
      "Share the size, grade and quantity - we will send you a clear quotation quickly. Custom sizes and cut lengths on request.",
    getScrapRate: "Get Scrap Rate",
    enquireWhatsapp: "Enquire on WhatsApp",
    requestQuote: "Request a Quote",
    moreProducts: "More products",
    quickQuote: "Need a quick quote?",
    quickQuoteText: "Send your size, grade and quantity on WhatsApp or call us for a clear, fast quotation.",
    whatsapp: "WhatsApp",
    scrapName: "stainless steel scrap",
    enquirySubject: "Enquiry: {product}",
    enquiryGeneral: "Enquiry from website",
    notFoundTitle: "Product not found",
    notFoundText: "The product you are looking for doesn't exist or has moved.",
  },

  whatsapp: {
    general: constantValue.whatsAppMessage,
    scrap: constantValue.scrapWhatsAppMessage,
    product:
      "Hello {company}, I am interested in {product}. Please share the price and availability.\nGrade: \nSize / Thickness: \nQuantity: ",
    feedback: "Hello {company}, I would like to share accessibility feedback about your website: ",
    enquiry: "Hello {company},\n{details}",
  },

  // English values come from constantValue.js - update the translations when these change
  contactInfo: {
    city: constantValue.city,
    address: constantValue.companyAddress,
    hours: constantValue.businessHours,
  },

  about: {
    title: "About Us | {company}",
    metaDescription:
      "{company} is a {city}-based trader that buys and sells Stainless Steel 304 & 316 pipes, plates, flanges, fittings, valves and scrap materials.",
    eyebrow: "About Us",
    heading: "About {company}",
    subtitle: "A {city}-based stainless steel trading house that buys and sells SS 304 & 316 material and scrap.",
    breadcrumb: "About Us",
    storyEyebrow: "Who We Are",
    storyTitle: "Stainless steel, bought and sold <em>the honest way</em>",
    story: [
      "{company} is a stainless steel trading company based in {city}. We specialise in buying and selling Stainless Steel 304 and 316 materials - pipes, tubes, sheets, plates, flanges, buttweld and forged fittings, valves and instrumentation items - along with stainless steel scrap.",
      "Because we work on both sides of the trade, we understand what material is really worth. Fabricators, contractors and plant buyers come to us for genuine grades at sensible prices, while factories, workshops and project sites rely on us to clear their scrap and surplus stock quickly and fairly.",
      "Our approach is simple: honest grades, transparent weighing, clear quotations and quick replies - on call, WhatsApp or email.",
    ],
    badge: "Buy & Sell",
    missionRegion: "Mission and promise",
    missionEyebrow: "Our Mission",
    missionText:
      "To make buying and selling stainless steel simple, transparent and fair for every customer - whether it is one pipe length or a truckload of scrap.",
    promiseLabel: "Our Promise",
    promiseText: "Grade-checked material, honest weight, clear paperwork and prompt payments. No surprises.",
    processEyebrow: "How We Work",
    processTitle: "Four simple steps, <em>buy or sell</em>",
    steps: {
      share: {
        title: "Share Your Requirement",
        text: "Send sizes, grades and quantity - or photos and weight of the scrap you want to sell.",
      },
      quote: {
        title: "Get a Clear Quote",
        text: "We reply quickly with a transparent price based on current market rates.",
      },
      weigh: {
        title: "Check & Weigh",
        text: "Material is grade-checked before dispatch; scrap is sorted and weighed in front of you.",
      },
      deliver: {
        title: "Deliver or Pick Up",
        text: "Safe dispatch to your site, or pickup of your scrap with prompt payment.",
      },
    },
    statsHeading: "Trusted by fabricators, contractors & plants",
    valuesEyebrow: "Our Values",
    valuesTitle: "What we <em>stand for</em>",
    values: {
      integrity: { title: "Integrity in Every Weight", text: "Honest weighing and clear billing on every deal." },
      genuine: { title: "Genuine Grades", text: "SS 304 and 316 material that matches what we promise." },
      fast: { title: "Fast Response", text: "Quick replies on call and WhatsApp, because time is money." },
      fair: { title: "Fair Pricing", text: "Market-linked rates when you buy and when you sell." },
      relationships: {
        title: "Long-Term Relationships",
        text: "We work for repeat business and referrals, not one-time deals.",
      },
      recycling: { title: "Responsible Recycling", text: "Giving stainless steel scrap a second life in production." },
    },
  },

  contact: {
    title: "Contact Us | {company}",
    metaDescription:
      "Contact {company} to buy or sell Stainless Steel 304 & 316 pipes, plates, flanges, fittings and scrap. Call {phone} or WhatsApp us.",
    eyebrow: "Contact Us",
    heading: "Let's talk stainless steel",
    subtitle: "Buying material or selling scrap? Call, WhatsApp or send an enquiry - we reply quickly.",
    breadcrumb: "Contact Us",
    detailsRegion: "Contact details",
    callUs: "Call Us",
    whatsapp: "WhatsApp",
    chat: "Chat with us",
    scrapRate: "Get scrap rate",
    email: "Email",
    location: "Location",
    formTitle: "Send an Enquiry",
    formIntro: "Fill in the details and send them to us on WhatsApp or by email. Fields marked * are required.",
    iWantTo: "I want to *",
    types: {
      buy: "I want to buy material",
      sell: "I want to sell scrap / surplus stock",
      general: "General enquiry",
    },
    fields: {
      fullName: "Full Name *",
      companyName: "Company Name",
      phoneNumber: "Phone Number *",
      email: "Email Address",
      product: "Product / Material",
      message: "Message *",
    },
    placeholders: {
      fullName: "Your full name",
      companyName: "Company (optional)",
      phoneNumber: "+91 98765 43210",
      email: "you@company.com (optional)",
      product: "Select a product (optional)",
      message: "Grade, size / thickness, quantity - or scrap type and approximate weight",
    },
    errors: {
      fullName: "Please enter your full name",
      phoneRequired: "Phone number is required",
      phoneInvalid: "Please enter a valid phone number",
      email: "Please enter a valid email address",
      messageRequired: "Message is required",
      messageShort: "Message must be at least 10 characters long",
    },
    sendWhatsapp: "Send on WhatsApp",
    sendEmail: "Send by Email",
    successTitle: "Thank you for your enquiry!",
    successText: "Your message is ready in {channel} - just press send. We will get back to you shortly.",
    channelEmail: "your email app",
    channelWhatsapp: "WhatsApp",
    another: "Send another enquiry",
    talkTo: "Talk to",
    hours: "Business Hours",
    fasterQuote: "For a faster quote",
    buyingLabel: "Buying:",
    buyingTip: "share grade, size / schedule or thickness, quantity and delivery location.",
    sellingLabel: "Selling scrap:",
    sellingTip: "share photos, grade (304 / 316), type of scrap and approximate weight.",
    emailSubject: "Website enquiry from {name}",
    message: {
      type: "Enquiry type",
      product: "Product",
      name: "Name",
      company: "Company",
      phone: "Phone",
      email: "Email",
    },
  },

  accessibility: {
    title: "Accessibility Statement | {company}",
    metaDescription: "Accessibility statement and screen reader access information for the {company} website.",
    eyebrow: "Accessibility",
    heading: "Accessibility Statement",
    subtitle: "{company} wants everyone to be able to use this website, whatever their device, technology or ability.",
    onThisPage: "On this page",
    toc: {
      commitment: "Our commitment",
      features: "Accessibility features",
      options: "Using Accessibility Options",
      keyboard: "Keyboard navigation",
      // screenReaders: "Screen Reader Access",
      limitations: "Known limitations",
      feedback: "Feedback & contact",
    },
    commitment: [
      "We aim to make this website conform to the <strong>Web Content Accessibility Guidelines (WCAG) 2.1, Level AA</strong>, following the accessibility practices of the <strong>Guidelines for Indian Government Websites (GIGW 3.0)</strong>. These guidelines explain how to make web content more accessible for people with visual, hearing, motor, speech and cognitive disabilities.",
      "<strong>Conformance status:</strong> self-assessed. The site has been checked with automated accessibility testing tools (axe-core) and keyboard-only testing. We are working towards a full manual audit with assistive technologies.",
    ],
    features: [
      "\u201cSkip to main content\u201d link to bypass repeated navigation",
      "Text size controls (A- / A / A+) from 90% to 150%, plus full browser zoom up to 400%",
      "Dark, Light and High contrast (black, white and yellow) colour modes",
      "Highlight links, readable (dyslexia-friendly) font, extra text spacing and a large cursor",
      "Pause control for every slider and scrolling ticker, and a \u201cPause animations\u201d option",
      "Respects the \u201creduce motion\u201d setting of your device",
      "Full keyboard access with a clearly visible focus indicator",
      "Page landmarks, headings and labels that work with screen readers",
      "Text alternatives for informative images; decorative images are hidden from screen readers",
      "Form fields with visible labels, required-field indication and clear error messages",
      "Links that open WhatsApp or another website are announced as opening in a new tab",
      "Responsive layout that reflows on small screens without horizontal scrolling",
      "Available in English, Hindi and Marathi - choose a language at the top of any page",
    ],
    optionsText:
      "Use the <strong>A-</strong>, <strong>A</strong> and <strong>A+</strong> buttons and the contrast button at the top of every page, or open the full <strong>Accessibility Options</strong> panel with the accessibility icon in the header. Your choices are saved on this device and apply to every page.",
    openOptions: "Open Accessibility Options",
    keyboardCaption: "Keyboard keys and what they do",
    keyHeader: "Key",
    actionHeader: "Action",
    keys: [
      { keys: "Tab / Shift + Tab", action: "Move forward / backward between links, buttons and form fields" },
      { keys: "Enter", action: "Open a link or press a button" },
      { keys: "Space", action: "Press a button, tick a choice or toggle an option" },
      { keys: "Arrow keys", action: "Move between choices in a group (for example, enquiry type)" },
      { keys: "Esc", action: "Close the menu, product menu or Accessibility Options" },
    ],
    screenReadersIntro: "This website works with screen readers. The table lists common screen readers and where to get them.",
    screenReadersCaption: "Screen readers, platforms and availability",
    readerHeader: "Screen reader",
    platformHeader: "Platform",
    typeHeader: "Free / Commercial",
    platforms: {
      windows: "Windows",
      apple: "macOS, iPhone, iPad",
      android: "Android",
      chromeos: "ChromeOS",
      linux: "Linux (GNOME)",
    },
    types: { free: "Free", commercial: "Commercial", builtIn: "Free (built in)" },
    limitations: [
      "Some product photographs are supplier images with brief descriptions.",
      "WhatsApp and email are third-party services; their accessibility depends on the app you use.",
      "Google Fonts are loaded from Google; if they are blocked, a standard system font is used.",
      "In the Hindi and Marathi versions, technical specifications (standards, grades and sizes) are shown in English, as used across the steel industry.",
    ],
    feedbackText:
      "If you have difficulty using any part of this website, or need information in another format, please tell us. We will do our best to help and to provide the information you need.",
    phone: "Phone:",
    email: "Email:",
    whatsapp: "WhatsApp:",
    sendMessage: "Send us a message",
    mailSubject: "Accessibility feedback",
    reviewed: "This statement was last reviewed in {date}.",
    seeAlsoBefore: "See also the",
    seeAlsoLink: "Sitemap",
    seeAlsoAfter: ".",
  },

  sitemap: {
    title: "Sitemap | {company}",
    metaDescription: "All pages of the {company} website.",
    eyebrow: "Sitemap",
    heading: "Sitemap",
    subtitle: "Every page on this website, in one place.",
    groups: {
      main: "Main pages",
      products: "Product Range",
      grades: "Grades",
      help: "Help & accessibility",
    },
    aboutUs: "About Us",
    contactUs: "Contact Us",
  },

  notFound: {
    title: "This page has gone for recycling",
    message: "The page you are looking for doesn't exist. Let's get you back to genuine SS 304 & 316.",
    metaTitle: "Page not found | {company}",
    backHome: "Back to Home",
    previous: "Previous Page",
  },
};
