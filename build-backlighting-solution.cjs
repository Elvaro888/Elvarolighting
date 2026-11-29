const fs = require('fs'), path = require('path');
const root = path.join(__dirname, 'dist');
const route = '/customization/led-backlighting-solutions';
const inquiry = '/contact?product=Custom%20LED%20Backlighting%20Solution#quote';
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const baseStyle = home.match(/<style>[\s\S]*?<\/style>/)[0];
const header = home.match(/<header>[\s\S]*?<\/header>/)[0];
const icons = {
 diamond:'<path d="m3 9 5-6h16l5 6-13 20L3 9Zm0 0h26M8 3l8 26L24 3M8 3l8 6 8-6"/>',
 layers:'<path d="m3 10 13-7 13 7-13 7-13-7Zm0 7 13 7 13-7M3 24l13 7 13-7"/>',
 sliders:'<path d="M3 7h26M3 17h26M3 27h26"/><circle cx="11" cy="7" r="3"/><circle cx="23" cy="17" r="3"/><circle cx="12" cy="27" r="3"/>',
 sun:'<circle cx="16" cy="16" r="6"/><path d="M16 1v5m0 20v5M1 16h5m20 0h5M5 5l4 4m14 14 4 4M5 27l4-4M23 9l4-4"/>',
 bolt:'<path d="m16 2-9 16h8l-2 12 13-19h-9l3-9h-4Z"/>',
 grid:'<path d="M3 3h10v10H3zM20 3h10v10H20zM3 20h10v10H3zM20 20h10v10H20z"/>',
 color:'<circle cx="16" cy="10" r="8"/><circle cx="10" cy="22" r="8"/><circle cx="23" cy="22" r="8"/>',
 drawing:'<path d="M7 2h13l7 7v22H7zM20 2v8h7M11 16h12M11 21h12M11 26h8"/>',
 bulb:'<path d="M11 24c0-6-5-7-5-13a10 10 0 0 1 20 0c0 6-5 7-5 13M11 25h10M12 29h8M16 2V0M2 7l-2-2m30 2 2-2M3 17H0m29 0h3"/>',
 gear:'<path d="m12 2-1 4-4 2-4-1-2 5 4 3v4l-4 3 2 5 4-1 4 2 1 4h6l1-4 4-2 4 1 2-5-4-3v-4l4-3-2-5-4 1-4-2-1-4Z"/><circle cx="15" cy="17" r="5"/>',
 headset:'<path d="M4 20v-5a12 12 0 0 1 24 0v9c0 5-5 6-10 6M4 14H1v11h7V14H4Zm24 0h3v11h-7V14h4Z"/>',
 helmet:'<path d="M4 26v-7A12 12 0 0 1 28 19v7M13 7V3h6v4M13 8v13m6-13v13M1 27h30"/>',
 scale:'<rect x="2" y="14" width="16" height="16" rx="3"/><rect x="14" y="2" width="16" height="16" rx="3"/>',
 globe:'<circle cx="16" cy="16" r="14"/><ellipse cx="16" cy="16" rx="7" ry="14"/><path d="M2 16h28M5 8h22M5 24h22"/>'
};
const icon = name => `<svg class="bl-icon" width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const scenes = [
 ['hotel','Luxury Hotels','A welcoming glow for reception areas and expansive lobby ceilings.'],
 ['villa','Private Villas','Soft, even illumination for beautifully considered residential interiors.'],
 ['retail','Retail Showrooms','Luminous ceilings that bring natural-looking color to product displays.'],
 ['onyx','Backlit Onyx Walls','Reveal the depth and texture of translucent architectural stone.'],
 ['spa','Wellness and Spa','Gentle architectural light for reception, relaxation and wellness spaces.'],
 ['entertainment','Entertainment Spaces','Expressive color concepts for lounges and immersive interiors.'],
 ['island','Backlit Island Counters','Transform translucent counter fronts into a warm focal point.'],
 ['ceiling','Custom Luminous Ceilings','Light shaped around flowing curves and distinctive architectural forms.']
];
const steps = [
 ['drawing','Share Your Drawing','Send your project drawings, dimensions and requirements.'],
 ['bulb','Confirm Lighting Effect','Align on brightness, color, CRI and the desired visual effect.'],
 ['layers','Custom Module Design','Develop the module layout and technical solution for your space.'],
 ['gear','Production and Testing','Manufacture to the agreed specification and check lighting performance.'],
 ['headset','Delivery and Technical Support','Coordinate supply and installation guidance with your project team.']
];
const reasons = [
 ['diamond','Tailor-Made Design','A lighting layout shaped around your space and installation.'],
 ['sliders','Refined Lighting Effects','Soft, even light for premium architectural environments.'],
 ['helmet','Engineering Support','From drawing review to installation guidance.'],
 ['sliders','Control Integration','Control equipment selected for your project requirements.'],
 ['scale','Scalable by Area','A module layout configured to the dimensions of your project.'],
 ['globe','Global B2B Service','Project communication and supply for international partners.']
];
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Custom LED Backlighting Solutions | ELVARO Lighting</title><meta name="description" content="Custom LED backlighting for stretch ceilings, translucent stone and architectural interiors. Explore DC24V, Ra95+ LED modules and project-based lighting design from ELVARO.">
<meta property="og:title" content="Custom LED Backlighting Solutions | ELVARO Lighting"><meta property="og:description" content="Bespoke light for unique spaces. Discover project-based LED backlighting for luminous ceilings and architectural surfaces."><meta property="og:type" content="website"><meta property="og:url" content="https://www.elvarolighting.com${route}"><meta property="og:image" content="https://www.elvarolighting.com/assets/backlighting-solutions/hero.jpg">
${baseStyle}<link rel="stylesheet" href="/assets/warm-theme.css"><link rel="stylesheet" href="/assets/smart-categories.css"><link rel="stylesheet" href="/assets/backlighting-solutions.css"><link rel="icon" href="/favicon-96.png"><link rel="canonical" href="https://www.elvarolighting.com${route}"><link rel="preload" as="image" href="/assets/backlighting-solutions/hero.jpg">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-QM772ND6E4"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config', 'G-QM772ND6E4');;</script>
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Service',name:'Custom LED Backlighting Solutions',serviceType:'Project-based LED backlighting design and supply',provider:{'@type':'Organization',name:'ELVARO Lighting',url:'https://www.elvarolighting.com'},url:'https://www.elvarolighting.com'+route})}</script></head>
<body class="backlighting-solution"><a class="bl-skip" href="#main">Skip to content</a>${header}
<main id="main"><section class="bl-hero" aria-labelledby="bl-title"><img class="bl-hero-image" src="/assets/backlighting-solutions/hero.jpg" width="2172" height="724" alt="Concept of a luxury hotel lobby with a flowing warm luminous ceiling" fetchpriority="high"><div class="bl-hero-inner"><h1 id="bl-title">Custom LED<br>Backlighting<br>Solutions</h1><p>Bespoke stretch ceiling and architectural<br class="bl-desktop-break"> backlighting designed for your project.</p><a class="bl-button bl-button-light" href="${inquiry}">Get Custom Proposal</a></div></section>
<div class="bl-content"><section class="bl-intro" aria-labelledby="bl-intro-title"><div class="bl-intro-copy"><h2 id="bl-intro-title">Bespoke Lighting <br>for Unique Spaces</h2><p>Every project is unique. We provide fully customized LED backlighting solutions for stretch ceilings and architectural applications, tailored by size, lighting effect, color option, control requirement, and installation depth.</p></div><div class="bl-highlights">${[['diamond','High CRI','Ra95+ module options'],['layers','RGBW /','Multi-color options'],['layers','Project-Based','Design'],['sliders','Fully Customized','Size / Effect / Control / Depth']].map(([i,t,s])=>`<div>${icon(i)}<p><strong>${t}</strong><span>${s}</span></p></div>`).join('')}</div></section>
<section class="bl-applications" aria-labelledby="bl-app-title"><div class="bl-section-heading"><h2 id="bl-app-title">Application Scenarios</h2><p>Versatile backlighting for premium architectural spaces.</p></div><div class="bl-scenarios">${scenes.map(([slug,title,desc])=>`<button class="bl-scene" type="button" data-scene="${slug}" data-title="${title}" data-description="${desc}" aria-label="Explore ${title}"><img src="/assets/backlighting-solutions/${slug}.jpg" alt="${title} LED backlighting concept" width="800" height="600" loading="lazy"><span>${title}</span></button>`).join('')}</div><p class="bl-image-note">Application concepts for inspiration. Final lighting effect depends on material, module spacing and installation depth.</p></section>
<section class="bl-module" aria-labelledby="bl-module-title"><div class="bl-module-copy"><h2 id="bl-module-title">LED Backlight Module<br>&amp; Custom Solution</h2><p>High-transmittance optical lenses and a project-specific layout bring soft, evenly distributed light to stretch ceilings and backlit architectural surfaces.</p><a class="bl-text-link" href="/products/details/dc24v-stretch-membrane-led-light-module-sm-1w-24v">Explore the SM-1W-24V module</a></div><a class="bl-product-photo" href="/products/details/dc24v-stretch-membrane-led-light-module-sm-1w-24v" aria-label="View SM-1W-24V module specifications"><img src="/assets/sm-1w-24v/module.jpg" alt="ELVARO SM-1W-24V lens LED module, actual product photograph" width="1400" height="1400" loading="lazy"></a><div class="bl-specs">${[['bolt','DC24V','Module input voltage'],['sun','High CRI Ra95+','Natural-looking color rendering'],['grid','Custom Layout','Module spacing matched to your design'],['color','Full Color Options','Single / Dual CCT / RGB / RGBW / RGBCW'],['layers','Project-Based Design','Matched to drawings and site conditions']].map(([i,t,s])=>`<div>${icon(i)}<p><strong>${t}</strong><span>${s}</span></p></div>`).join('')}</div></section>
<section class="bl-process" aria-labelledby="bl-process-title"><div class="bl-section-heading"><h2 id="bl-process-title">Our Customization Process</h2><p>A clear process from concept to installation.</p></div><ol class="bl-steps">${steps.map(([i,t,p],n)=>`<li><div class="bl-step-icon">${icon(i)}</div><span class="bl-step-number">0${n+1}</span><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol></section>
<section class="bl-why" aria-labelledby="bl-why-title"><div class="bl-section-heading"><h2 id="bl-why-title">Why Choose ELVARO</h2><p>Your partner for project-driven lighting solutions.</p></div><div class="bl-reasons">${reasons.map(([i,t,p])=>`<article>${icon(i)}<h3>${t}</h3><p>${p}</p></article>`).join('')}</div></section></div>
<section class="bl-cta" aria-labelledby="bl-cta-title"><div><h2 id="bl-cta-title">Bring Your Space to Light</h2><p>Let's create a tailored backlighting solution for your next project.</p><a class="bl-button" href="${inquiry}">Start Your Project</a></div></section></main>
<footer class="bl-footer"><div class="bl-footer-top"><a href="/" aria-label="ELVARO Lighting home"><img src="/assets/elvaro-logo.png" alt="ELVARO Lighting" width="140" height="44"></a><a href="mailto:contact@elvarolighting.com">contact@elvarolighting.com</a><a href="tel:+8613249078649">+86 132 4907 8649</a><a href="/contact">China · Global project supply</a><div class="bl-social-links"><a href="https://www.instagram.com/elvarolighting/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://www.youtube.com/@elvarolighting" target="_blank" rel="noopener noreferrer">YouTube</a></div></div><div class="bl-footer-bottom"><span>© <span id="year">2026</span> ELVARO Lighting. All Rights Reserved.</span><div><a href="/support/catalog">Product Catalog</a><a href="/contact">Contact Us</a></div></div></footer>
<dialog id="bl-scene-dialog" aria-labelledby="bl-dialog-title"><button class="bl-dialog-close" type="button" aria-label="Close application preview">×</button><img id="bl-dialog-image" alt=""><div class="bl-dialog-copy"><h2 id="bl-dialog-title"></h2><p id="bl-dialog-description"></p><a id="bl-dialog-inquiry" class="bl-button" href="${inquiry}">Discuss This Application</a><p class="bl-image-note">Illustrative application concept.</p></div></dialog><script src="/assets/backlighting-solutions.js"></script></body></html>`;
fs.mkdirSync(path.join(root, 'customization'), {recursive:true});
fs.writeFileSync(path.join(root, 'customization/led-backlighting-solutions.html'), html);
// Update only the Customization navigation, preserving all other page content.
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)])}
const menu=`<details class="product-menu customization-menu"><summary>CUSTOMIZATION <span aria-hidden="true">⌄</span></summary><div class="product-options" aria-label="Customization solutions"><a href="/customization/oem-odm">OEM / ODM Customization</a><a href="${route}">LED Backlighting Solutions</a></div></details>`;
let changed=0;
for(const file of walk(root).filter(f=>f.endsWith('.html'))){let s=fs.readFileSync(file,'utf8');const next=s.replace(/<a\b[^>]*>CUSTOMIZATION<\/a>/g,menu);if(s!==next){fs.writeFileSync(file,next);changed++}}
console.log(`Built ${route}; updated Customization navigation on ${changed} pages.`);
