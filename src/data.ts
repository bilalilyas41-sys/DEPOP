/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShopItem, BlogPost } from './types';

export const INITIAL_PRODUCTS: ShopItem[] = [
  {
    id: "prod-1",
    name: "Y2K Leather Racing Jacket (Grail State)",
    price: 85,
    originalPrice: 125,
    description: "Insane details with white contrast racing paneling and heavy metal zip-pulls. Fits absolute boxy/cropped. Perfect weight for all-season layering. Light scuffing on cuffs adds beautiful natural distressing.",
    sellerName: "GrailGarms_UK",
    sellerAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&fit=crop&q=80",
    likes: 184,
    category: "Jackets",
    aesthetic: "Y2K Vintage",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&fit=crop&q=80",
    size: "M",
    condition: "Excellent"
  },
  {
    id: "prod-2",
    name: "Nike ACG Cargo Gorp Trail Pants",
    price: 75,
    originalPrice: 110,
    description: "Water-resistant tech canvas trail trousers in tactical charcoal. Elasticized waistband with built-in webbed belt. Articulated knees for maximum dynamic movement. Toggle drawstrings at cuffs for perfect cinched styling.",
    sellerName: "Gorpcore_Dave",
    sellerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80",
    likes: 92,
    category: "Pants",
    aesthetic: "Gorpcore",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&fit=crop&q=80",
    size: "L",
    condition: "Like New"
  },
  {
    id: "prod-3",
    name: "Oversized Mohair Striped Knit Sweater",
    price: 55,
    description: "Insanely soft brushed mohair wool blend in classic black and toxic green grunge stripe. Perfect Kurt Cobain style silhouette. High quality loose-knit construction that drapes perfectly over tees.",
    sellerName: "NirvanaRetro",
    sellerAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&fit=crop&q=80",
    likes: 243,
    category: "Sweaters",
    aesthetic: "Grunge",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&fit=crop&q=80",
    size: "S",
    condition: "Good"
  },
  {
    id: "prod-4",
    name: "Oakley 2004 Vintage Wrap Sunglasses",
    price: 45,
    originalPrice: 65,
    description: "Iconic Y2K look. Streamlined matte silver framing with iridescent mercury lenses. Extremely snug aerodynamic wrap-around shape. Very minimal hairline scratches that do not block vision. Comes with case.",
    sellerName: "CyberThrift",
    sellerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80",
    likes: 67,
    category: "Accessories",
    aesthetic: "Y2K Vintage",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&fit=crop&q=80",
    size: "One Size",
    condition: "Like New"
  },
  {
    id: "prod-5",
    name: "Carhartt Detroit Canvas Jacket (Vintage Brown)",
    price: 95,
    description: "Classic workwear Detroit model in heavily washed duck canvas. Perfect faded tobacco shade with rugged corduroy collar. Blanket lined for superior warmth. Authentic grease markings on left elbow.",
    sellerName: "ThriftLord_LDN",
    sellerAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&fit=crop&q=80",
    likes: 312,
    category: "Jackets",
    aesthetic: "Grunge",
    image: "https://images.unsplash.com/photo-1542060748-10c28b629f6f?w=600&fit=crop&q=80",
    size: "XL",
    condition: "Good"
  },
  {
    id: "prod-6",
    name: "Boxy Heavyweight Organic Tee (Desert Sand)",
    price: 25,
    description: "Premium Minimalist blank, custom cut. 300GSM organic carded cotton. Tight neckline crew collar. Drop shoulders with relaxed wide body. Sourced from local fair-trade workshops.",
    sellerName: "BlankStudio_UK",
    sellerAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&fit=crop&q=80",
    likes: 14,
    category: "Shirts",
    aesthetic: "Minimalist Block",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&fit=crop&q=80",
    size: "M",
    condition: "Brand New"
  },
  {
    id: "prod-7",
    name: "Prada Sport Nylon Sling Bag (Y2K Archive)",
    price: 135,
    originalPrice: 195,
    description: "Archival Prada Sport cross-body single-strap pouch styled in industrial parachute nylon. Signature red leather stripe detail on side. Expandable modular front compartment. Excellent condition.",
    sellerName: "ArchiveCurator",
    sellerAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&fit=crop&q=80",
    likes: 198,
    category: "Accessories",
    aesthetic: "Minimalist Block",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&fit=crop&q=80",
    size: "One Size",
    condition: "Excellent"
  },
  {
    id: "prod-8",
    name: "Salomon XT-6 Trail Runners (Custom Sage)",
    price: 115,
    originalPrice: 165,
    description: "Durable Contagrip outsole with quicklace dynamic drawstring design. Excellent cushioning and light synthetic upper. Subtle custom military-sage colourway perfectly matching combat cargo pants.",
    sellerName: "Gorpcore_Dave",
    sellerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80",
    likes: 74,
    category: "Shoes",
    aesthetic: "Gorpcore",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&fit=crop&q=80",
    size: "L",
    condition: "Excellent"
  }
];

export const CAMPAIGN_MANIFESTO = {
  title: "RE:WEAR THE STREETS",
  subtitle: "Our D&AD New Blood Awards 2025 Campaign Proposal",
  concept: "We steer clear of traditional, multi-million-pound television spots that promote generic sustainability. Instead, we launch a local, community-first grassroots movement that turns public streets into open-source runways.",
  howItWorks: [
    {
      title: "1. The Living Runway",
      description: "We deploy large, photo-ready floor decals mimicking professional fashion runways on highly trafficked shopping streets in London, Manchester, and Glasgow. Passersby are invited to walk 'their runway' and photograph their look."
    },
    {
      title: "2. Mural QR Integration",
      description: "Local graphic artists paste customized street posters of iconic styling combinations with a massive scan-to-purchase QR code pointing directly to looks listed on Depop."
    },
    {
      title: "3. Direct Community Profit",
      description: "Everyone who uploads their street runway outfit on TikTok using #DepopUnfiltered can immediately import their outfits into their Depop digital closet. A 0% seller commission is applied for the campaign period to maximize user traction."
    }
  ],
  stats: [
    { label: "Target Age Focus", value: "18-34 years" },
    { label: "UK Urban Centres", value: "8 key cities" },
    { label: "Incentive Fee Reduction", value: "0% for 30 Days" },
    { label: "Budget Strategy", value: "Challenger PR First" }
  ]
};

export const BLOG_POSTS: BlogPost[] = [
  {
    week: "Week 1",
    title: "Introduction to Brief & Critical Client Challenge",
    subtitle: "Analyzing the D&AD Depop Campaign Constraints and Student Perspectives",
    date: "March 18, 2026",
    readingTime: "4 min",
    content: [
      "In this opening week at Ravensbourne University, we were introduced to the module guidelines and presented with the opportunity to tackle a live industry challenge. Our team selected the D&AD New Blood Awards 2025 brief representing Depop: 'Make Depop the talk of the town once again.' The underlying objective is clear: recapture the attention of the key demographic of 18-34 year olds in the UK.",
      "By looking closely at the feedback from previous D&AD juries (such as D&AD Judges Feedback 2024), we realized that unsuccessful creative work consistently falls flat in critical areas: a lack of brand voice, over-complicating ideas ('going too big'), and failing to ground ideas in genuine research. To ensure our work was fully aligned, we began mapping the brand qualities. Depop is not just a commercial secondhand market; it is an intersection of youth culture, community values, and creative self-expression. We resolved to construct a challenger-style campaign that relies on earned media, community power, and local activations rather than lavish marketing budgets.",
      "Additionally, we realized that the Ravensbourne module guidelines require this presentation website to serve as its own proof-of-concept. It must feature a fully functioning e-commerce shop, an interactive exploration of our design wireframes, and a comprehensive, academically sound reflective record of the entire journey. We established our roadmap with a determination to build a custom React and TypeScript solution that embodies the 'welcoming, confident, active, and inspiring' tone of the Depop brand identity."
    ],
    keyLearnings: [
      "Deeply interrogating client challenge constraints to avoid standard television tropes.",
      "Understanding previous judges' feedback emphasizing research, brand voices, and concise execution.",
      "Structuring a multi-module roadmap to satisfy academic and creative submission milestones."
    ]
  },
  {
    week: "Week 2",
    title: "Understanding Web Standards & Guidelines",
    subtitle: "A Deep Dive into W3C Interoperability, WCAG 2.1 Access, and semantic design",
    date: "March 25, 2026",
    readingTime: "4 min",
    content: [
      "This week we focused our attention on standard web design guidelines and W3C standards. Many designers jump immediately into visual mockup tools, but building a premium digital environment requires a robust understanding of structural markup and interoperability. As Duckett (2014) highlights, standard structural integrity is what allows browsers, screen-readers, and crawler engines to interpret digital content without friction.",
      "We thoroughly analyzed the semantic layout elements, specifying `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` elements rather than generic layout containers. This satisfies W3C markup validations and dramatically increases search visibility and user focus. We also prioritized WCAG 2.1 (Web Content Accessibility Guidelines) relative parameters, aiming for AA level relative color contrast ratios (at least 4.5:1 for normal text). By selecting dark rich charcoal grays, deep custom carbon blacks, and high-intensity Depop Red elements, we created an elegant contrast scheme that satisfies aesthetic and medical readability guidelines.",
      "As part of our standard practices, we also verified the importance of touch safety targets. On mobile viewports, touch targets must maintain a minimum bounding box of 44x44px to accommodate different fingers. Developing our custom buttons and navigation cards around these measurements prevents selection errors, promoting an inclusive UX that fits Depop's community values perfectly."
    ],
    keyLearnings: [
      "Utilizing semantic layout components to guarantee W3C compatibility and structure.",
      "Implementing Web Content Accessibility Guidelines (WCAG 2.1 AA) contrast safety ranges.",
      "Configuring 44px touch targets on mobile layouts to reduce friction and accidental selection."
    ]
  },
  {
    week: "Week 3",
    title: "Basic Wireframing & UX Architecture",
    subtitle: "Visualizing customer pathways, layout structures, and core interactions in Figma",
    date: "April 1, 2026",
    readingTime: "3 min",
    content: [
      "With an understanding of web standards, we began wireframing our presentation workspace in Adobe Figma. Our design architecture needed to solve a dual puzzle: how to present our campaign materials clearly while simultaneously offering an interactive, immersive e-commerce shopping environment demonstrating how Depop acts as a responsive web application.",
      "We initiated low-fidelity grey-box layouts. The layout features a consistent structural banner, an elegant left-anchored or top-spanning navigation dock, and a wide fluid canvas to support staggered micro-animations and smooth transitions. By mapping out a customer journey, we designed a quick checkout sequence: selecting a vintage item, choosing sizing options, adding to cart via a slide-out cart pane, and immediately filling out shipping parameters.",
      "We laid out our user experience blueprint to center on responsive grids. As Branagan (2018) argues in her work on business layout structures, clear typography and breathing margins prevent visual overload. We designed a grid consisting of 12 columns for desktop viewports and transitioned gracefully into 4 columns or single-column blocks for mobile scopes, preparing a structure that feels native on any device size."
    ],
    keyLearnings: [
      "Designing customer journey pathways to minimize friction during shop transactions.",
      "Constructing digital wireframes showcasing nested grid structures and visual hierarchies.",
      "Focusing on the brand aesthetic with generous margins and clean display layouts."
    ]
  },
  {
    week: "Week 4",
    title: "Advanced & Fluid Responsive Design",
    subtitle: "Solving layout densities, flexible assets, and viewport transition behaviors",
    date: "April 8, 2026",
    readingTime: "3 min",
    content: [
      "This week was spent migrating our Figma configurations into advanced, fully high-fidelity responsive models. Responsive design is not just about making desktop sites fit inside a small screen - it is about carefully managing layout density and content visibility (Hay, 2013).",
      "We paid special attention to our images. For a fashion-centered platform like Depop, visual imagery must be high-fidelity and load instantly. We configured flexible sizing blocks that shrink or grow based on viewport limits, adding rounded frames to maintain a clean modern feel. We also planned for desktop layout enhancements - like expanding extra space to support sidebar filter panels, and contracting those into overlay modals on compact mobile screens.",
      "We also established a unified typography master-scale that resizes dynamically with viewport widths. By using standard Tailwind relative units (`rem`), headers automatically scale down without overriding margins, resulting in a cohesive experience across everything from a small smartphone to an ultra-wide desktop display."
    ],
    keyLearnings: [
      "Constructing responsive design patterns with tailwind adaptive prefixes.",
      "Managing layout elements to scale between sidebars on big viewports and modals on small ones.",
      "Formulating typography scales for mobile, tablet, and desktop viewports."
    ]
  },
  {
    week: "Week 5",
    title: "Academic Presentation & Formative Reflection",
    subtitle: "Responding to feedback, Harvard citation standards, and professional alignment",
    date: "April 15, 2026",
    readingTime: "4 min",
    content: [
      "During Week 5, we presented our design concepts and wireframes to classmates and tutors in an interactive 3-minute presentation. Presenting live forced us to explain our core campaign concept and justify our architectural flow clearly.",
      "The feedback we gathered was extremely helpful. Our tutors recommended focusing deeply on the brand's voice. They highlighted that while the e-commerce structure was highly functional, our creative D&AD proposal ('RE:WEAR THE STREETS') needed to stand out on the main page with clear bold slogans. We responded by creating dedicated interactive campaign pages featuring bold banners styled with the signature Sunrise and Sunset Depop gradients.",
      "We also refined our academic referencing strategy. Writing a reflective workspace requires checking and citing academic sources with correct Harvard-style references. We studied formatting standards (Branagan, 2018; Duckett, 2014) to ground our design choices in proven methodologies, showing a rigorous academic framework."
    ],
    keyLearnings: [
      "Adapting layouts based on peer critiques and constructive tutor feedback.",
      "Refining the creative presentation to elevate bold typographic slogans and gradients.",
      "Mastering Harvard referencing syntax to support academic reflections."
    ]
  },
  {
    week: "Week 6",
    title: "Introduction to SEO & Semantic Indexing",
    subtitle: "Reflecting on meta-headers, alt tags, loading speeds, and search optimization",
    date: "April 22, 2026",
    readingTime: "3 min",
    content: [
      "This week introduced search engine optimization (SEO) and its importance for e-commerce platforms. For any business trying to stand out among massive secondhand competitors, search engine optimization is a critical factor in driving organic web traffic.",
      "We studied how modern index search crawlers parse page layouts. Adhering to W3C semantic markup rules directly affects how bots index content. When a web crawler encounters key content wrapped in semantic tags like `<article>` with structured `<h2>` tags, it indexes that item with far higher keyword weight than anonymous layout containers.",
      "We implemented strategic SEO elements across our application. We defined meta titles and description blocks, planned our heading tags, and added rigorous descriptive alternative text (`alt` attributes) to all product images. These changes ensure our e-commerce site is easily readable for screen readers and visible for search engines, combining accessibility with technical SEO best practices."
    ],
    keyLearnings: [
      "Analyzing crawl behaviors of index engines on modern single-page applications.",
      "Generating structured schemas and headings to increase search result rankings.",
      "Writing thorough alternative accessibility descriptions (alt-text) on fashion photography."
    ]
  },
  {
    week: "Week 7",
    title: "Hand-Crafted Programming Languages vs. Visual Frameworks",
    subtitle: "Comparing custom TypeScript, React, and modular architectures to visual environments",
    date: "April 29, 2026",
    readingTime: "4 min",
    content: [
      "In Week 7, we focused on development languages and compared hand-coded environments to drag-and-drop visual platforms like Wix. While Wix is a fantastic visual design tool for simple static pages, it often lacks the fine-grained control and scalability needed for custom Web applications.",
      "Writing custom hand-coded HTML, CSS, TypeScript, and React gives us full developer freedom. By utilizing TypeScript, we catch type-match errors early and enforce strict data shapes across our application modules. React’s component-based model allows us to encapsulate complex UI features—like an interactive shopping cart or an dynamic listing uploader—into modular files, ensuring high performance and solid architecture.",
      "As clean code guides advise (Abraham, 2015), custom development also lets us streamline site bundles. Instead of loading heavy universal plugins, we write lightweight event handlers and manage state transitions natively on the client. This results in incredibly fast load times and a highly responsive, custom-crafted digital playground."
    ],
    keyLearnings: [
      "Comparing development flexibility and file size between custom code and visual platforms.",
      "Utilizing React’s component architecture to separate layouts into reusable modules.",
      "Enforcing strict data types with TypeScript to prevent runtime errors."
    ]
  },
  {
    week: "Week 8",
    title: "Technical Execution with React & Vite",
    subtitle: "Setting up a standard environment, configuring compilers, and importing styling tools",
    date: "May 6, 2026",
    readingTime: "3 min",
    content: [
      "With our design system and wireframes finalized in Figma, we began setting up our local React development workspace using Vite. Vite has become a highly popular compiler tool because of its fast build speeds and native support for TypeScript.",
      "We configured Tailwind CSS as our primary styling engine. Tailwind's modern utility classes let us write clean, responsive layouts directly inside our TSX markup, keeping our code highly readable. We also added the `motion` library for custom animations, enabling us to build fluid, smooth page transitions.",
      "Our team focused on building a clean and logical file structure: breaking types out into `src/types.ts` and static data into `src/data.ts`. This approach keeps our layout modules highly organized and ensures our workspace is and robust and scalable."
    ],
    keyLearnings: [
      "Configuring a high-speed Vite environment with hot building support.",
      "Setting up a modern Tailwind styling engine using importing rules.",
      "Organizing projects into clear data and view files to maintain clean modular code."
    ]
  },
  {
    week: "Week 9",
    title: "Integrating E-Commerce Features",
    subtitle: "Coding list filters, shopping carts, checkout forms, and listing uploaders",
    date: "May 13, 2026",
    readingTime: "4 min",
    content: [
      "This week we focused our attention on building the interactive e-commerce store. In line with the Ravensbourne brief, we needed a fully functioning shop to show how Depop could be used as a client-side Web application.",
      "We wrote dynamic state managers to handle product sorting and filtering. Users can filter listings by aesthetic (Y2K Vintage, Gorpcore, Grunge, Minimalist Block) with instant UI updates. We also built an interactive shopping cart drawer that calculates sub-totals, simulated shipping fees, and applies promotional discount codes (such as 'D&AD2025' for a 10% discount).",
      "We also created a custom seller listing portal to let users mock-list their own clothes! This interactive form lets users enter a title, description, size, aesthetic, and price, immediately adding the new item to the active store selection with an 'Active Listing' badge. This is a fantastic feature that demonstrates the core user experience of Depop's double-sided marketplace."
    ],
    keyLearnings: [
      "Managing complex React states to synchronize shopping carts across different components.",
      "Writing reusable utility functions to calculate prices and apply promo codes.",
      "Building interactive forms to let users dynamically add items to the shared catalog."
    ]
  },
  {
    week: "Week 10",
    title: "Performance Optimization & Technical Audits",
    subtitle: "Improving and hardening Core Web Vitals, file weights, and rendering loops",
    date: "May 20, 2026",
    readingTime: "3 min",
    content: [
      "With the core e-commerce features built, we focused this week on performance optimization and technical auditing. Modern users expect websites to load instantly, and search engines penalize slow sites heavily.",
      "We ran comprehensive performance checks to identify slow rendering loops and heavy assets. We optimized our images by serving modern, compressed formats through responsive wrappers. We also audited our React rendering tree, ensuring that shopping cart updates only trigger necessary component redraws and do not degrade page performance.",
      "We also audited our site structure against W3C semantic guidelines. By validating our HTML layouts, resolving nested tags issues, and ensuring clear interactive form labels, we made sure our website is fully optimized for speed, search visibility, and accessibility alike."
    ],
    keyLearnings: [
      "Optimizing React state rendering to prevent redundant component updates.",
      "Using CSS compression techniques to maximize loading speeds and lighthouse scores.",
      "Validating semantic markup to meet strict accessibility and SEO indexing parameters."
    ]
  },
  {
    week: "Week 11",
    title: "Mobile VS Desktop User Patterns",
    subtitle: "Designing for different contexts: fluid layouts, touch targets, and mobile browsing habits",
    date: "May 27, 2026",
    readingTime: "3 min",
    content: [
      "With our app nearly complete, we stepped back to analyze the behavioral differences between desktop and mobile users. Depop's primary audience of 18-34 year olds is overwhelmingly mobile-first, but still relies on desktop browsers for heavy shopping sessions.",
      "We ran viewport tests on multiple devices to ensure a seamless experience. On mobile, we compressed the primary navigation into clean, accessible top buttons with generous touch targets. On desktop, we expanded the shop layout, keeping product details and the seller dashboard side-by-side to make full use of the larger screen.",
      "We also optimized our images for different screen densities. This research-driven approach to responsive design ensures our app looks visually stunning and performs flawlessly at any scale, whether loaded on a laptop or a mobile web browser."
    ],
    keyLearnings: [
      "Mapping spatial layout changes to adapt between mobile touch screens and desktop mice.",
      "Understanding social-commerce shopping trends and link-sharing behaviors in Gen-Z.",
      "Testing responsive design elements across multiple screen sizes to eliminate layout shifts."
    ]
  },
  {
    week: "Week 12",
    title: "Final Integration, Packaging & Strategic Review",
    subtitle: "Reviewing the finished prototype against academic briefs, client files, and grading rubrics",
    date: "June 3, 2026",
    readingTime: "4 min",
    content: [
      "In this final week of the Ravensbourne module, we synthesized all our campaign elements, interactive e-commerce layouts, Figma wireframes, and reflective notes into our polished Web application.",
      "We did a strict review against the Ravensbourne unit constraints to ensure absolute compliance: providing a live link to our responsive workspace, showcasing a fully interactive shop with cart functions, building simulated wireframe views, and including our 2,000-word academic reflective journal.",
      "The final product is a highly polished, responsive digital marketing project hub. Looking back on the 12-week process, we are extremely proud of how our creative concept balances Depop's community identity with a custom, type-safe React engineering approach, satisfying both the creative and academic requirements."
    ],
    keyLearnings: [
      "Consolidating all interactive features, designs, and academic texts into a unified layout.",
      "Doing a strict quality-assurance review against academic standards and project rubrics.",
      "Reflecting on the integration of digital marketing theory with clean custom code."
    ]
  }
];

export const REFERENCES = [
  {
    citation: "Abraham, N. (2015)",
    detail: "Coding for Dummies. Hoboken, NJ: John Wiley & Sons."
  },
  {
    citation: "Branagan, A. (2018)",
    detail: "The Essential Guide to Business for Artists and Designers. London: Bloomsbury Publishing."
  },
  {
    citation: "Duckett, J. (2014)",
    detail: "HTML & CSS: Design and Build Websites. Indianapolis, IN: John Wiley & Sons."
  },
  {
    citation: "Hay, S. (2013)",
    detail: "Responsive Design Workflow. Berkeley, CA: New Riders."
  },
  {
    citation: "Salmond, M. and Ambrose, G. (2013)",
    detail: "The Fundamentals of Interactive Design. London: AVA Publishing."
  }
];
