import { CaseStudy, EngagementModel, PipelineStage, ServicePillar } from '../types/studio';

export const HERO_DOCK_ITEMS: {
  id: string;
  serviceId: ServicePillar['id'];
  label: string;
  telemetry: string;
  passLabel: string;
}[] = [
  {
    id: 'dock-spatial',
    serviceId: 'spatial-3d',
    label: 'Spatial 3D',
    telemetry: 'WEBGL 2.0 • 360° PBR • 60 FPS',
    passLabel: 'CAD WIREFRAME ↔ RAYTRACED PBR',
  },
  {
    id: 'dock-saas',
    serviceId: 'saas-ai',
    label: 'SaaS Models',
    telemetry: 'MULTI-TENANT • LORA PIPELINES • API',
    passLabel: 'SCHEMA GRAPH ↔ LIVE CONSOLE',
  },
  {
    id: 'dock-web',
    serviceId: 'web-commerce',
    label: 'Websites & Web Apps',
    telemetry: 'EDGE SSR • HEADLESS • SUB-100MS',
    passLabel: 'WIREFRAME GRID ↔ FLAGSHIP UI',
  },
  {
    id: 'dock-aivideo',
    serviceId: 'ai-video',
    label: 'AI Videos',
    telemetry: 'CONTROLNET • TEMPORAL LOCK • 4K',
    passLabel: 'DEPTH PASS ↔ GENERATIVE FILM',
  },
  {
    id: 'dock-3dvideo',
    serviceId: '3d-video',
    label: '3D Videos',
    telemetry: 'PATH TRACING • DUSK LUT • 24 FPS',
    passLabel: 'CLAY MESH ↔ TWILIGHT CINEMA',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'spatial-3d',
    index: '01',
    tag: 'SPATIAL 3D',
    title: 'Spatial 3D & Virtual Tours',
    shortTitle: 'Spatial 3D',
    description:
      'Interactive 360° panoramic walkthroughs, WebGL/Three.js spatial configurators, and real-time 3D masterplan viewers engineered for browser-native fidelity.',
    capabilities: [
      'Interactive 360° panoramic tours with hotspot floorplan sync',
      'Custom Three.js / React Three Fiber material & lighting configurators',
      'Real-time 3D masterplan & unit-availability viewers for real estate',
      'Progressive Draco/KTX2 asset streaming for instant mobile loading',
    ],
    deliverables: ['WebGL Scene Engine', '360° Tour Portal', 'BIM-to-glTF Pipeline'],
    stack: ['Three.js', 'React Three Fiber', 'GLSL Shaders', 'KTX2 / Draco'],
    image: '/images/service-spatial-3d.jpg',
    fallbackBadge: '360° // WEBGL',
    spanClass: 'lg:col-span-4 lg:row-span-2',
    metrics: [
      { label: 'Target Frame Rate', value: '60 FPS' },
      { label: 'Asset Compression', value: '-78% GLB' },
    ],
  },
  {
    id: 'saas-ai',
    index: '02',
    tag: 'SAAS & AI MODELS',
    title: 'SaaS Platforms & AI Models',
    shortTitle: 'SaaS Architecture',
    description:
      'End-to-end multi-tenant SaaS architecture, AI-assisted workflows, custom LoRA/control-pass pipelines, and real-time operational admin dashboards.',
    capabilities: [
      'Multi-tenant RBAC, billing, and usage-metered AI inference queues',
      'Custom ControlNet, LoRA, and depth-conditioned rendering pipelines',
      'Real-time telemetry dashboards with spatial & cost analytics',
      'SOC-ready API gateways, webhook orchestration, and audit trails',
    ],
    deliverables: ['Multi-Tenant Core', 'AI Inference API', 'Admin Console'],
    stack: ['TypeScript', 'Next.js / React', 'Python / FastAPI', 'PostgreSQL'],
    image: '/images/zenarch-console.jpg',
    fallbackBadge: 'SAAS // LORA',
    spanClass: 'lg:col-span-4 lg:row-span-1',
    metrics: [
      { label: 'API P95 Latency', value: '< 85ms' },
      { label: 'Uptime SLA Design', value: '99.95%' },
    ],
  },
  {
    id: 'web-commerce',
    index: '03',
    tag: 'WEB & COMMERCE',
    title: 'Bespoke Websites & E-Commerce',
    shortTitle: 'Flagship Websites',
    description:
      'High-craft editorial storefronts, headless D2C commerce engines, custom cart and checkout flows, and SEO-hardened digital flagships.',
    capabilities: [
      'Editorial art direction with bespoke scroll & micro-interaction systems',
      'Headless commerce with custom 3D product previews and configurators',
      'Sub-second static/edge delivery, structured schema & Core Web Vitals',
      'Custom checkout orchestration, Razorpay/Stripe & inventory sync',
    ],
    deliverables: ['Editorial Flagship', 'Headless Storefront', 'Design System'],
    stack: ['React', 'Tailwind CSS', 'Shopify / Stripe', 'Edge CDN'],
    image: '/images/service-web-commerce.jpg',
    fallbackBadge: 'D2C // FLAGSHIP',
    spanClass: 'lg:col-span-4 lg:row-span-1',
    metrics: [
      { label: 'Lighthouse Perf', value: '98 / 100' },
      { label: 'First Contentful Paint', value: '0.6s' },
    ],
  },
  {
    id: 'web-apps',
    index: '04',
    tag: 'FULL-STACK APPS',
    title: 'Full-Stack Web Applications',
    shortTitle: 'Web Applications',
    description:
      'Interactive client portals, real-time collaborative workspaces, spatial CAD/BIM data viewers, and low-latency data visualization tools.',
    capabilities: [
      'Collaborative browser workspaces with live presence & annotations',
      'Interactive CAD, floorplan & geospatial overlay inspection tools',
      'Role-scoped client review portals with version diffing & approvals',
      'Type-safe full-stack architectures built for long-term maintainability',
    ],
    deliverables: ['Client Workspace', 'Realtime Sync', 'REST / WebSocket API'],
    stack: ['React 19', 'TypeScript', 'Node.js', 'WebSockets'],
    image: '/images/service-web-apps.jpg',
    fallbackBadge: 'APP // REALTIME',
    spanClass: 'lg:col-span-4 lg:row-span-1',
    metrics: [
      { label: 'Sync Propagation', value: '35ms' },
      { label: 'Type Coverage', value: '100% TS' },
    ],
  },
  {
    id: 'ai-video',
    index: '05',
    tag: 'GENERATIVE VIDEO',
    title: 'Generative AI Films & Campaigns',
    shortTitle: 'Generative AI Video',
    description:
      'Art-directed AI video pipelines, temporal-consistent product films, storyboard-to-motion synthesis, and high-impact brand launch trailers.',
    capabilities: [
      'Depth & edge-locked architectural motion synthesis without flicker',
      'Custom brand visual style conditioning & look-dev LUT calibration',
      'Hybrid AI + live-action compositing, sound design, and pacing',
      'Rapid storyboard-to-animatic iteration for agencies and founders',
    ],
    deliverables: ['4K Launch Film', 'Custom AI Look-Dev', 'Social Cutdowns'],
    stack: ['ComfyUI', 'ControlNet', 'Veo / Runway', 'DaVinci Resolve'],
    image: '/images/service-ai-video.jpg',
    fallbackBadge: 'GEN // CINEMA',
    spanClass: 'lg:col-span-4 lg:row-span-1',
    metrics: [
      { label: 'Delivery Master', value: '4K ProRes' },
      { label: 'Concept-to-Cut', value: '5–10 Days' },
    ],
  },
  {
    id: '3d-video',
    index: '06',
    tag: '3D WALKTHROUGHS',
    title: '3D Architectural Walkthroughs',
    shortTitle: '3D ArchViz Films',
    description:
      'Photorealistic ray-traced architectural cinematics, twilight lighting studies, interior flythroughs, and signature launch films for developers.',
    capabilities: [
      'Physically based materials, vegetation scattering & twilight atmosphere',
      'Cinematic camera choreography from CAD/Revit/Rhino geometry',
      'Day-to-dusk lighting transitions & bespoke acoustic scoring',
      'Simultaneous stills, 4K film masters & interactive WebGL exports',
    ],
    deliverables: ['4K Flythrough Film', 'Hero Twilight Stills', 'CAD Scene Twin'],
    stack: ['Unreal Engine 5', 'Blender Cycles', 'V-Ray', 'ACES Color'],
    image: '/images/service-3d-walkthrough.jpg',
    fallbackBadge: 'ARCHVIZ // 4K',
    spanClass: 'lg:col-span-8 lg:row-span-1',
    metrics: [
      { label: 'Render Pipeline', value: 'ACEScg 32-bit' },
      { label: 'Camera Precision', value: 'CAD Exact' },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'aurelia-pavilions',
    code: 'PRJ-01',
    category: 'Spatial 3D',
    title: 'Aurelia Coastal Pavilions — 360° Masterplan & WebGL Configurator',
    client: 'Aurelia Developments',
    year: '2026',
    summary:
      'Real-time browser spatial explorer allowing ultra-high-net-worth buyers to inspect villa sun-paths, interior stone palettes, and ocean-horizon views from any device.',
    challenge:
      'High-polygon BIM models exceeded 480MB and stalled mobile browsers during private investor previews.',
    solution:
      'Engineered an automated glTF decimation + KTX2 texture compression pipeline paired with custom GLSL dusk shaders and interactive unit telemetry.',
    impactMetric: '3.4×',
    impactLabel: 'Longer Investor Session Time',
    image: '/images/service-spatial-3d.jpg',
    tags: ['Three.js', 'WebGL', '360° Tour', 'BIM Pipeline'],
  },
  {
    id: 'vektor-bim-cloud',
    code: 'PRJ-02',
    category: 'SaaS & AI',
    title: 'VektorBIM Cloud — Multi-Tenant AI Spatial Rendering SaaS',
    client: 'Vektor Architecture Group',
    year: '2026',
    summary:
      'Full-stack SaaS platform converting raw Revit/SketchUp massing snapshots into structurally faithful photorealistic concepts via custom ControlNet + LoRA workers.',
    challenge:
      'Designers needed deterministic geometry preservation while iterating rapidly on façade materials and twilight atmospheres.',
    solution:
      'Built a GPU-queued FastAPI inference layer with depth/canny locking, React node inspector, team workspaces, and metered credit billing.',
    impactMetric: '< 14s',
    impactLabel: 'Concept Render Turnaround',
    image: '/images/zenarch-console.jpg',
    tags: ['SaaS Architecture', 'LoRA / ControlNet', 'React', 'FastAPI'],
  },
  {
    id: 'kanso-atelier',
    code: 'PRJ-03',
    category: 'Web Apps',
    title: 'Kanso Atelier — Headless Flagship & Bespoke Object Configurator',
    client: 'Kanso Architectural Hardware',
    year: '2025',
    summary:
      'Obsidian-toned editorial D2C flagship combining live brushed-brass finish previews, trade specification sheets, and instant sample ordering.',
    challenge:
      'Specifiers struggled to verify patina finishes and technical cut-sheet tolerances on standard e-commerce templates.',
    solution:
      'Crafted a custom React + Tailwind storefront with interactive CAD spec drawers, live finish lighting toggle, and headless checkout.',
    impactMetric: '+64%',
    impactLabel: 'Trade Specification Conversions',
    image: '/images/service-web-commerce.jpg',
    tags: ['Bespoke E-Commerce', 'Design System', 'Edge SSR', 'CAD Specs'],
  },
  {
    id: 'monolith-horizon',
    code: 'PRJ-04',
    category: 'Video & 3D',
    title: 'Monolith Horizon — Hybrid Generative AI & 3D Twilight Launch Film',
    client: 'Monolith Urbanism',
    year: '2026',
    summary:
      'Signature 90-second architectural launch film fusing CAD-accurate Blender Cycles flythroughs with AI-assisted atmospheric transitions and bespoke spatial audio.',
    challenge:
      'A tight three-week pre-launch window made traditional full-campus crowd and weather simulation prohibitive.',
    solution:
      'Combined locked ray-traced camera passes with custom generative AI atmospheric relighting and ACES color grading.',
    impactMetric: '4K / 60',
    impactLabel: 'Delivered in 18 Days',
    image: '/images/service-3d-walkthrough.jpg',
    tags: ['3D Walkthrough', 'Generative AI Video', 'ACES Color', 'Sound Design'],
  },
];

export const COMPLETED_CLIENT_PROJECTS: CaseStudy[] = [
  {
    id: 'serene-grande-360',
    code: 'ARCH-01',
    category: 'Spatial 3D',
    title: 'Serene Grande 4BHK — 360° Exterior Spin & D5 Spatial VR Tour',
    client: 'Avenue',
    year: '2026',
    summary:
      'Interactive 360° architectural showcase pairing a drag-to-orbit villament exterior spin (Dusk, Golden & Night lighting) with a 16-scene interior VR tour and synchronized floor-plan minimap.',
    challenge:
      'Prospective 4BHK buyers needed to inspect exterior massing, sun lighting states, and all 16 interior rooms remotely without heavyweight app installs.',
    solution:
      'Built a browser-native D5 spatial tour with 0°–360° exterior spin, AO-toggled 3D elevation mode, clickable SG 3291 sq.ft floor-plan pins, and VR Cardboard support.',
    impactMetric: '16 Scenes',
    impactLabel: '360° Spin + VR Floor Plan',
    image: '/images/work-serene-grande.png',
    tags: ['360° Exterior Spin', 'D5 Spatial VR', 'Floor Plan Sync', 'Web App'],
    liveUrl: 'https://serenegrande4bhk.vercel.app/?view=exterior',
    liveLabel: 'Launch 360° Site',
  },
  {
    id: 'neopolis-plot-viewer',
    code: 'ARCH-02',
    category: 'Spatial 3D',
    title: 'NeoPolis Springs — Interactive 121-Plot 3D Master Plan Viewer',
    client: 'Avenue • ZenArch Studios',
    year: '2026',
    summary:
      'Real-time WebGL masterplan explorer over aerial terrain featuring 121 selectable plots, instant plot telemetry (Sq.Yds, dimensions, facing), live availability layers, and camera fly-to controls.',
    challenge:
      'Static 2D layout PDFs slowed down buyer plot shortlisting and obscured road connectivity, orientation, and real-time inventory status.',
    solution:
      'Engineered an interactive 3D masterplan web platform with plot search, Available/Hold/Sold color overlays, Day/Sunset lighting modes, and smooth camera orbit.',
    impactMetric: '121 Plots',
    impactLabel: 'Live 3D Inventory & Camera Fly-To',
    image: '/images/work-neopolis-plot.png',
    tags: ['3D Master Plan', 'Plot Configurator', 'WebGL Terrain', 'Customer View'],
    liveUrl: 'https://neopolis-web.onrender.com/',
    liveLabel: 'Launch Plot Viewer',
  },
  {
    id: 'decorm-artifacts',
    code: 'ARCH-03',
    category: 'Web Apps',
    title: 'DECORM — Architectural Artifacts & Sculptural D2C Flagship',
    client: 'DECORM Studio • Vijayawada',
    year: '2026',
    summary:
      'Editorial Wabi-Brutalist D2C storefront for cast-stone architectural artifacts, monolithic vessel basins, and devotional patina sculptures featuring patina swatches, stock filtering, and Direct UPI checkout.',
    challenge:
      'Artisanal stone and bronze-patina collections needed tactile material storytelling, dimension-level clarity, and frictionless mobile checkout without generic marketplace clutter.',
    solution:
      'Crafted an editorial e-commerce flagship with a 6-slide hero showcase, 28-artifact filterable catalog, patina finish selectors, provenance storytelling, and direct bag/checkout flow.',
    impactMetric: '28 Artifacts',
    impactLabel: '6 Curated Collections • D2C Flagship',
    image: '/images/work-decorm.png',
    tags: ['Bespoke E-Commerce', 'Editorial Flagship', 'Finish Swatches', 'D2C Storefront'],
    liveUrl: 'https://www.decorm.in/',
    liveLabel: 'Launch DECORM Site',
  },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: '01',
    title: 'Spatial & Product Discovery',
    subtitle: 'ARCHITECTURE AUDIT // CAD & DATA INGESTION',
    description:
      'We dissect your CAD/BIM geometry, product requirements, and AI feasibility—mapping latency targets, spatial fidelity benchmarks, and technical execution before writing a single line of code.',
    artifacts: ['Technical Architecture Blueprint', 'Spatial Asset Spec', 'Sprint Roadmap'],
    latency: 'WEEK 01',
  },
  {
    step: '02',
    title: 'Custom AI & Look-Dev Conditioning',
    subtitle: 'LORA TRAINING // CONTROL-PASS PIPELINES',
    description:
      'For AI SaaS and generative film engagements, we build deterministic ControlNet, depth-map, and custom-trained LoRA workflows calibrated strictly to your brand and structural rules.',
    artifacts: ['Conditioned Inference Graph', 'Material & Lighting LUTs', 'Eval Benchmarks'],
    latency: 'WEEK 02–03',
  },
  {
    step: '03',
    title: 'Full-Stack & WebGL Engineering',
    subtitle: 'REACT • THREE.JS • MULTI-TENANT INFRA',
    description:
      'Simultaneous frontend craft and backend orchestration: tactile obsidian interfaces, 60 FPS WebGL canvases, type-safe APIs, and automated asset pipelines.',
    artifacts: ['Production Web App / SaaS', 'Interactive 3D Scene Engine', 'CI/CD Pipeline'],
    latency: 'WEEK 03–06',
  },
  {
    step: '04',
    title: 'Telemetry, Handover & Scale',
    subtitle: 'PERFORMANCE HARDENING // IP OWNERSHIP',
    description:
      'Every engagement concludes with Lighthouse & frame-time profiling, full documentation, team onboarding, and 100% source code & model weight handover.',
    artifacts: ['Full Source & Weights', 'Runbooks & Docs', 'Post-Launch Advisory'],
    latency: 'LAUNCH',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    code: 'ENG-01',
    title: 'AI & Spatial Architecture Sprint',
    duration: '2 Weeks',
    idealFor: 'Founders & studios validating an AI pipeline, SaaS blueprint, or WebGL prototype.',
    deliverables: [
      'Interactive proof-of-concept or wireframe-to-render demo',
      'System architecture, GPU/cloud infra & stack recommendation',
      'Fixed-scope execution roadmap',
    ],
  },
  {
    code: 'ENG-02',
    title: 'End-to-End Product & Platform Build',
    duration: '4–10 Weeks',
    idealFor: 'Launching a multi-tenant SaaS, bespoke web flagship, or interactive 3D configurator.',
    deliverables: [
      'Bespoke design system & responsive React/WebGL engineering',
      'Full-stack API, auth & AI workflow integration',
      'Production deployment with 100% IP transfer',
    ],
  },
  {
    code: 'ENG-03',
    title: 'Spatial 3D & Generative Film Production',
    duration: '2–4 Weeks',
    idealFor: 'Real estate developers, luxury brands & product launches needing flagship visuals.',
    deliverables: [
      '4K ray-traced 3D walkthrough or generative AI campaign film',
      'Interactive 360° virtual tour & twilight hero stills',
      'Web-optimized assets ready for launch campaigns',
    ],
  },
];
