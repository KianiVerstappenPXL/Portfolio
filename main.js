const cursor = document.getElementById('cursor');
const footerText = document.getElementById('footer-text');

// Translation system
const translations = {
  en: {
    pageTitle: {
      index: 'PORTFOLIO // SYS_INIT',
      about: 'ABOUT_ME // PORTFOLIO',
      contact: 'CONTACT // PORTFOLIO',
      projects: 'PROJECTS // PORTFOLIO',
      skills: 'SKILLS // PORTFOLIO',
    },
    pageLines: {
      index: [
        'SCANNING NETWORK...',
        'NO THREATS DETECTED.',
        'PORTFOLIO SYSTEMS NOMINAL.',
        'AWAITING INPUT_',
      ],
      about: [
        'STANDBY FOR RESPONSE...',
        'CONTACT PROTOCOL OPEN.',
        'MESSAGE QUEUE READY.',
        'NAVIGATE BACK TO INDEX.',
      ],
      contact: [
        'TRANSMISSION READY...',
        'CONTACT PROTOCOL OPEN.',
        'MESSAGE QUEUE ACTIVE.',
        'AWAITING YOUR BRIEF.',
      ],
      projects: [
        'PROJECT DATABASE OPEN...',
        'LOADING WORK PORTFOLIO...',
        'SYSTEMS DISPLAYED BELOW.',
        'NAVIGATE AND EXPLORE.',
      ],
      skills: [
        'SKILLS DATABASE LOADED...',
        'PROFICIENCY LEVELS ACTIVE.',
        'EXPERTISE SYSTEMS ONLINE.',
        'REVIEW CAPABILITIES.',
      ],
      wpl2: [
        'WPL2 DATA ACTIVE...',
        'CASE PROTOCOL OPEN.',
        'LEARNING MODULE READY.',
        'REVIEW PROGRESS.',
      ],
    },
    common: {
      cardArrow: 'ACCESS →',
      sendMessage: 'SEND MESSAGE',
      accessHeading: 'ACCESS →',
      emailLabel: 'Email',
      nameLabel: 'Name',
      subjectLabel: 'Subject',
      messageLabel: 'Message',
      socialEmail: 'Email',
      socialLinkedIn: 'LinkedIn',
      socialInstagram: 'Instagram',
      formPlaceholderName: 'Your name',
      formPlaceholderEmail: 'you@example.com',
      formPlaceholderSubject: 'Project / inquiry',
      formPlaceholderMessage: 'Write your message here...',
      statusLive: 'LIVE',
      statusInProgress: 'IN PROGRESS',
      statusClassified: '[ CLASSIFIED ]',
      statusLoading: '[ LOADING… ]',
      viewProject: 'VIEW PROJECT →',
      projectTagDesign: 'Design',
      projectTagBrand: 'Brand',
      projectTagSystems: 'Systems',
      projectTagWebDev: 'Web Dev',
      projectTagECommerce: 'E-Commerce',
      projectTagUX: 'UX',
      projectTagMobile: 'Mobile',
      projectTagPrototype: 'Prototype',
      projectTagContent: 'Content',
      projectTagSEO: 'SEO',
      labelEmail: 'Email',
      labelName: 'Name',
      labelProject: 'Project / Inquiry',
      labelMessage: 'Message',
    },
    index: {
      sysStatus: 'SYSTEM ONLINE // NODE_01',
      bootLine: '&gt;&gt; BOOT SEQUENCE COMPLETE // WELCOME, VISITOR_',
      heroEyebrow: '// Creative Developer & Designer',
      heroSub: 'BUILDING DIGITAL REALITIES',
      heroDesc: 'Crafting experiences at the intersection of code and design. Systems architect. Visual disruptor. Based in the grid.',
      aboutCardTitle: 'ABOUT_ME',
      aboutCardDesc: 'Identity protocols. Origin story. System specs.',
      contactCardTitle: 'CONTACT',
      contactCardDesc: 'Open a transmission. Initialize connection.',
      projectsCardTitle: 'PROJECTS',
      projectsCardDesc: '<span class="status-highlight">[ LOADING… ]</span><br>Data incoming.',
      skillsCardTitle: 'SKILLS',
      skillsCardDesc: '<span class="status-highlight">[ CLASSIFIED ]</span><br>Access denied.',
    },
    about: {
      sysStatus: 'ABOUT MODULE // NODE_01',
      bootLine: '&gt;&gt; LOADING PROFILE // USER INTERFACE ACTIVE',
      heroEyebrow: '// Creative Developer & Systems Builder',
      heroSub: 'Digital identity. Design systems. Live connections.',
      heroDesc: 'I craft immersive portfolio experiences with cyberpunk energy, bold typography, and precise interactions. Connect with me through socials or drop a message below.',
      profileTitle: 'PROFILE',
      profileParagraph1: 'I\'m Kiani, a graphic designer with two years of focused experience building bold, functional designs that solve real problems. My passion lies at the intersection of aesthetics and user experience—crafting visuals that don\'t just look good, but guide people through seamless interactions. I believe great design is invisible; it anticipates needs, eliminates friction, and creates moments of delight.',
      profileParagraph2: 'Whether it\'s brand systems, digital interfaces, or immersive visual experiences, I approach every project with precision and creativity. I\'m driven by the challenge of translating complex ideas into clean, compelling designs that resonate with audiences. When I\'m not designing, you\'ll find me exploring new tools, studying typography, and pushing the boundaries of what\'s possible in digital design.',
      connectTitle: 'CONNECT',
      messageTitle: 'SEND A MESSAGE',
      formCopy: 'Enter your name, email, and message below. Submit and your message will be routed through the default mail client.',
      labelName: 'Name',
      labelEmail: 'Email',
      labelSubject: 'Subject',
      labelMessage: 'Message',
      placeholderName: 'Your name',
      placeholderEmail: 'you@example.com',
      placeholderSubject: 'Project / inquiry',
      placeholderMessage: 'Write your message here...',
      buttonText: 'SEND MESSAGE',
    },
    contact: {
      sysStatus: 'CONTACT MODULE // NODE_01',
      bootLine: '&gt;&gt; ESTABLISHING TRANSMISSION // CHANNEL OPEN',
      heroEyebrow: '// Project inquiries, collabs, and briefings',
      heroSub: 'MISSION BRIEFING READY',
      heroDesc: 'Send a project outline, ask about rates, or share the next interface you want built. I respond fast and keep collaboration crisp, clear, and cyber-ready.',
      connectTitle: 'CONNECT',
      panelParagraph1: 'Ready to start a new digital system, interactive experience, or brand refresh? Use the form, send a direct email, or connect via socials.',
      panelParagraph2: 'For project briefs, the fastest route is email. For quick updates and community touchpoints, follow me on LinkedIn and Instagram.',
      contactChannels: 'CONTACT CHANNELS',
      socialEmail: 'Email',
      socialLinkedIn: 'LinkedIn',
      socialInstagram: 'Instagram',
      messageTitle: 'SEND A MESSAGE',
      formCopy: 'Fill out your name, email, and a short project summary below. I’ll reply with availability, scope, and next steps.',
      labelName: 'Name',
      labelEmail: 'Email',
      labelSubject: 'Project / Inquiry',
      labelMessage: 'Message',
      placeholderName: 'Your name',
      placeholderEmail: 'you@example.com',
      placeholderSubject: 'Project type or question',
      placeholderMessage: 'Tell me about your idea, timeline, and goals...',
      buttonText: 'SEND MESSAGE',
    },
    projects: {
      sysStatus: 'PROJECTS MODULE // NODE_01',
      bootLine: '&gt;&gt; PROJECT DATABASE LOADED // SYSTEMS ACTIVE',
      heroEyebrow: '// Work Portfolio & Case Studies',
      heroSub: 'WORK IN PROGRESS AND LIVE SYSTEMS',
      heroDesc: 'A collection of digital systems, interfaces, and design experiences built with precision. Each project represents a unique challenge solved through code, creativity, and strategic thinking.',
      project1Title: 'Virtual Figma CV',
      project1Desc: 'A modern take on a résumé, this virtual CV was designed entirely in Figma.\nI used animations and interactive components to transform a static document into a dynamic experience.',
      project2Title: 'Brand Identity System',
      project2Desc: 'Comprehensive design system with typography scales, color palettes, and component standards for a tech-forward startup. Ensures consistency across all digital touchpoints.',
      project3Title: 'Interactive Dashboard UI',
      project3Desc: 'Data visualization dashboard with real-time updates, interactive charts, and a clean interface. Designed for analytics and monitoring applications.',
      project4Title: 'E-Commerce Platform',
      project4Desc: 'Full-featured online store with product catalogs, shopping cart functionality, and payment integration. Optimized for conversion and user experience.',
      project5Title: 'Mobile App Prototype',
      project5Desc: 'Cross-platform mobile application prototype with intuitive navigation and modern design patterns. Ready for developer handoff and implementation.',
      project6Title: 'Content Marketing Website',
      project6Desc: 'Blog platform and content hub with SEO optimization, dynamic filtering, and engaging layouts. Built for content-driven organizations.',
      viewProject: 'VIEW PROJECT →',
      statusLive: 'LIVE',
      statusInProgress: 'IN PROGRESS',
    },
    skills: {
      sysStatus: 'SKILLS MODULE // NODE_01',
      bootLine: '>> SKILLS DATABASE LOADED // PROFICIENCY LEVELS ACTIVE',
      heroEyebrow: '// Core Competencies & Expertise Areas',
      heroSub: 'TECHNICAL PROFICIENCY AND DESIGN CAPABILITIES',
      heroDesc: 'A comprehensive breakdown of my technical abilities, design expertise, and tools mastery. Organized by category for quick reference and system assessment.',
      categoryDesignTools: 'DESIGN TOOLS',
      categoryWeb: 'WEB DEVELOPMENT',
      categoryUI: 'UX / UI DESIGN',
      categoryBrand: 'BRAND & MOTION',
      categorySoft: 'SOFT SKILLS',
      categoryOther: 'OTHER TOOLS',
    },
    wpl2: {
      sysStatus: 'WPL2 MODULE // NODE_01',
      bootLine: '>> WPL2 SYSTEM LOADED // ACCESS GRANTED',
      heroEyebrow: '// Work Placement Learning 2',
      heroSub: 'PROCESS, CONTRIBUTION AND RESULTS',
      heroDesc: 'Overview of my WPL2 case, including the project description, my role, what I learned, and the final outcome.',
      caseDescription: 'CASE DESCRIPTION',
      caseDescriptionText: 'Add your case description here. Explain the goal of the project, the context, and what needed to be achieved.',
      myContribution: 'MY CONTRIBUTION',
      myContributionText: 'Describe your personal role in the project. Explain what you did, your responsibilities, and your impact.',
      whatILearned: 'WHAT I LEARNED',
      whatILearnedText: 'Reflect on what you learned during this project. This can include technical skills, teamwork, and personal growth.',
      finalResult: 'FINAL RESULT',
      finalResultText: 'The final outcome of the project included:',
      deliverable1: 'Final deliverables',
      deliverable2: 'Presentation slides',
      deliverable3: 'Documentation',
      deliverable4: 'Visual results / screenshots',
    },
  },
  nl: {
    pageTitle: {
      index: 'PORTFOLIO // SYS_INIT',
      about: 'ABOUT_ME // PORTFOLIO',
      contact: 'CONTACT // PORTFOLIO',
      projects: 'PROJECTS // PORTFOLIO',
      skills: 'SKILLS // PORTFOLIO',
    },
    pageLines: {
      index: [
        'NETWERK SCANNEN...',
        'GEEN BEDREIGINGEN GEDETECTEERD.',
        'PORTFOLIO SYSTEMEN NORMAAL.',
        'WACHTEND OP INVOER_',
      ],
      about: [
        'IN AFWACHTING VAN REACTIE...',
        'CONTACTPROTOCOL OPEN.',
        'BERICHTENWACHTRIJ GEREED.',
        'NAVIGEER TERUG NAAR INDEX.',
      ],
      contact: [
        'TRANSMISSIE GEREED...',
        'CONTACTPROTOCOL OPEN.',
        'BERICHTENWACHTRIJ ACTIEF.',
        'WACHTEND OP BRIEFING.',
      ],
      projects: [
        'PROJECTDATABASE OPEN...',
        'WERKPORTFOLIO LADEN...',
        'SYSTEMEN HIERONDER WEERGEGEVEN.',
        'NAVIGEER EN VERKEN.',
      ],
      skills: [
        'VAARDIGHEIDSDATABASE GELADEN...',
        'COMPETENTIENIVEAUS ACTIEF.',
        'EXPERTISESYSTEMEN ONLINE.',
        'CONTROLEER MOGELIJKHEDEN.',
      ],
      wpl2: [
        'WPL2 DATA ACTIEF...',
        'CASEPROTOCOL OPEN.',
        'LEERMODULE GEREED.',
        'CONTROLEER VOORTGANG.',
      ],
    },
    common: {
      cardArrow: 'TOEGANG →',
      sendMessage: 'BERICHT VERZENDEN',
      accessHeading: 'TOEGANG →',
      emailLabel: 'E-mail',
      nameLabel: 'Naam',
      subjectLabel: 'Onderwerp',
      messageLabel: 'Bericht',
      socialEmail: 'E-mail',
      socialLinkedIn: 'LinkedIn',
      socialInstagram: 'Instagram',
      formPlaceholderName: 'Jouw naam',
      formPlaceholderEmail: 'jij@voorbeeld.com',
      formPlaceholderSubject: 'Project / vraag',
      formPlaceholderMessage: 'Schrijf hier je bericht...',
      statusLive: 'LIVE',
      statusInProgress: 'IN BEWERKING',
      statusClassified: '[ GECLASSIFICEERD ]',
      statusLoading: '[ LADEN… ]',
      viewProject: 'PROJECT BEKIJKEN →',
      projectTagDesign: 'Design',
      projectTagBrand: 'Brand',
      projectTagSystems: 'Systemen',
      projectTagWebDev: 'Web Dev',
      projectTagECommerce: 'E-Commerce',
      projectTagUX: 'UX',
      projectTagMobile: 'Mobile',
      projectTagPrototype: 'Prototype',
      projectTagContent: 'Content',
      projectTagSEO: 'SEO',
      labelEmail: 'E-mail',
      labelName: 'Naam',
      labelProject: 'Project / Vraag',
      labelMessage: 'Bericht',
    },
    index: {
      sysStatus: 'SYSTEEM ONLINE // NODE_01',
      bootLine: '&gt;&gt; BOOTSEQUENTIE VOLTOOID // WELKOM, BEZOEKER_',
      heroEyebrow: '// Creatieve Ontwikkelaar & Ontwerper',
      heroSub: 'DIGITALE REALITEITEN BOUWEN',
      heroDesc: 'Ervaringen creëren op het snijvlak van code en design. Systeemarchitect. Visuele disruptor. Gevestigd in het grid.',
      aboutCardTitle: 'ABOUT_ME',
      aboutCardDesc: 'Identiteitsprotocollen. Oorsprongsverhaal. Systeemdetails.',
      contactCardTitle: 'CONTACT',
      contactCardDesc: 'Open een transmissie. Start verbinding.',
      projectsCardTitle: 'PROJECTEN',
      projectsCardDesc: '<span class="status-highlight">[ LADEN… ]</span><br>Data binnenkomend.',
      skillsCardTitle: 'VAARDIGHEDEN',
      skillsCardDesc: '<span class="status-highlight">[ GECLASSIFICEERD ]</span><br>Toegang geweigerd.',
    },
    about: {
      sysStatus: 'ABOUT MODULE // NODE_01',
      bootLine: '&gt;&gt; PROFIEL LADEN // GEBRUIKERSINTERFACE ACTIEF',
      heroEyebrow: '// Creatieve Ontwikkelaar & Systeembouwer',
      heroSub: 'Digitale identiteit. Ontwerpsystemen. Live verbindingen.',
      heroDesc: 'Ik creëer meeslepende portfolio-ervaringen met cyberpunk-energie, gedurfde typografie en precieze interacties. Verbind met mij via socials of stuur een bericht hieronder.',
      profileTitle: 'PROFIEL',
      profileParagraph1: 'Ik ben Kiani, een grafisch ontwerper met twee jaar gerichte ervaring in het bouwen van gedurfde, functionele ontwerpen die echte problemen oplossen. Mijn passie ligt op het snijvlak van esthetiek en gebruikservaring—het maken van visuals die niet alleen mooi zijn, maar gebruikers leiden door naadloze interacties. Ik geloof dat goed ontwerp onzichtbaar is; het anticipeert op behoeften, elimineert wrijving en creëert momenten van plezier.',
      profileParagraph2: 'Of het nu merkensystemen, digitale interfaces of meeslepende visuele ervaringen zijn, ik benader elk project met precisie en creativiteit. Ik word gedreven door de uitdaging om complexe ideeën te vertalen naar frisse, boeiende ontwerpen die resoneren met het publiek. Wanneer ik niet ontwerp, onderzoek ik nieuwe tools, bestudeer ik typografie en verleg ik de grenzen van wat mogelijk is in digitaal ontwerp.',
      connectTitle: 'VERBINDEN',
      messageTitle: 'BERICHT VERZENDEN',
      formCopy: 'Voer je naam, e-mail en bericht hieronder in. Verzenden en je bericht wordt via de standaard mailclient gestuurd.',
      labelName: 'Naam',
      labelEmail: 'E-mail',
      labelSubject: 'Onderwerp',
      labelMessage: 'Bericht',
      placeholderName: 'Jouw naam',
      placeholderEmail: 'jij@voorbeeld.com',
      placeholderSubject: 'Project / vraag',
      placeholderMessage: 'Schrijf je bericht hier...',
      buttonText: 'BERICHT VERZENDEN',
    },
    contact: {
      sysStatus: 'CONTACT MODULE // NODE_01',
      bootLine: '&gt;&gt; TRANSMISSIE OPGEZET // KANAAL OPEN',
      heroEyebrow: '// Projectaanvragen, samenwerkingen en briefings',
      heroSub: 'MISSIEBRIEFING KLAAR',
      heroDesc: 'Stuur een projectoverzicht, vraag naar tarieven of deel de volgende interface die je gebouwd wilt hebben. Ik reageer snel en houd de samenwerking scherp, helder en cyber-klaar.',
      connectTitle: 'VERBINDEN',
      panelParagraph1: 'Klaar om een nieuw digitaal systeem, interactieve ervaring of merkvernieuwing te starten? Gebruik het formulier, stuur een direct e-mailbericht of verbind via socials.',
      panelParagraph2: 'Voor projectbriefings is e-mail de snelste route. Voor snelle updates en community-touchpoints, volg me op LinkedIn en Instagram.',
      contactChannels: 'CONTACTKANALEN',
      socialEmail: 'E-mail',
      socialLinkedIn: 'LinkedIn',
      socialInstagram: 'Instagram',
      messageTitle: 'BERICHT VERZENDEN',
      formCopy: 'Vul je naam, e-mail en een korte projectomschrijving hieronder in. Ik reageer met beschikbaarheid, scope en vervolgstappen.',
      labelName: 'Naam',
      labelEmail: 'E-mail',
      labelSubject: 'Project / Vraag',
      labelMessage: 'Bericht',
      placeholderName: 'Jouw naam',
      placeholderEmail: 'jij@voorbeeld.com',
      placeholderSubject: 'Projecttype of vraag',
      placeholderMessage: 'Vertel me over je idee, tijdlijn en doelen...',
      buttonText: 'BERICHT VERZENDEN',
    },
    projects: {
      sysStatus: 'PROJECTEN MODULE // NODE_01',
      bootLine: '&gt;&gt; PROJECTDATABASE GELADEN // SYSTEMEN ACTIEF',
      heroEyebrow: '// Werkportfolio & Case Studies',
      heroSub: 'WERK IN UITVOERING EN LIVE SYSTEMEN',
      heroDesc: 'Een verzameling digitale systemen, interfaces en ontwerpbelevingen gebouwd met precisie. Elk project vertegenwoordigt een unieke uitdaging opgelost met code, creativiteit en strategisch denken.',
      project1Title: 'Virtual Figma CV',
      project1Desc: 'A modern take on a résumé, this virtual CV was designed entirely in Figma.\nI used animations and interactive components to transform a static document into a dynamic experience.',
      project2Title: 'Brand Identity System',
      project2Desc: 'Uitgebreid ontwerpsysteem met typografieschalen, kleurpaletten en componentstandaarden voor een toekomstgerichte startup. Zorgt voor consistentie in alle digitale contactpunten.',
      project3Title: 'Interactive Dashboard UI',
      project3Desc: 'Data-visualisatiedashboard met realtime updates, interactieve grafieken en een strak interface. Ontworpen voor analyse- en monitoringtoepassingen.',
      project4Title: 'E-Commerce Platform',
      project4Desc: 'Volledig online winkelplatform met productcatalogi, winkelwagenfunctionaliteit en betaalintegratie. Geoptimaliseerd voor conversie en gebruikservaring.',
      project5Title: 'Mobile App Prototype',
      project5Desc: 'Cross-platform mobiele app-prototype met intuïtieve navigatie en moderne ontwerppatronen. Klaar voor developer handoff en implementatie.',
      project6Title: 'Content Marketing Website',
      project6Desc: 'Blogplatform en contenthub met SEO-optimalisatie, dynamische filtering en aansprekende layouts. Gebouwd voor contentgedreven organisaties.',
      viewProject: 'PROJECT BEKIJKEN →',
      statusLive: 'LIVE',
      statusInProgress: 'IN BEWERKING',
      tagDesign: 'Design',
      tagBrand: 'Brand',
      tagSystems: 'Systemen',
      tagWebDev: 'Web Dev',
      tagECommerce: 'E-Commerce',
      tagUX: 'UX',
      tagMobile: 'Mobile',
      tagPrototype: 'Prototype',
      tagContent: 'Content',
      tagSEO: 'SEO',
    },
    skills: {
      sysStatus: 'VAARDIGHEDEN MODULE // NODE_01',
      bootLine: '>> VAARDIGHEIDSDATABASE GELADEN // COMPETENTIENIVEAUS ACTIEF',
      heroEyebrow: '// Core Competenties & Expertisegebieden',
      heroSub: 'TECHNISCHE VAARDIGHEID EN ONTWERPCAPACITEITEN',
      heroDesc: 'Een overzicht van mijn technische capaciteiten, ontwerpexpertise en toolbeheersing. Geordend per categorie voor snelle referentie en systeemevaluatie.',
      categoryDesignTools: 'ONTWERPTOOLS',
      categoryWeb: 'WEBONTWIKKELING',
      categoryUI: 'UX / UI ONTWERP',
      categoryBrand: 'MERK & MOTIE',
      categorySoft: 'SOFT SKILLS',
      categoryOther: 'OVERIGE TOOLS',
    },
    wpl2: {
      sysStatus: 'WPL2 MODULE // NODE_01',
      bootLine: '>> WPL2 SYSTEEM GELADEN // TOEGANG VERLEEND',
      heroEyebrow: '// Werkplaats Leren 2',
      heroSub: 'PROCES, BIJDRAGE EN RESULTATEN',
      heroDesc: 'Overzicht van mijn WPL2 case, inclusief de projectbeschrijving, mijn rol, wat ik geleerd heb en het eindresultaat.',
      caseDescription: 'CASEBESCHRIJVING',
      caseDescriptionText: 'Voeg hier je casebeschrijving toe. Leg het doel van het project uit, de context en wat er bereikt moest worden.',
      myContribution: 'MIJN BIJDRAGE',
      myContributionText: 'Beschrijf je persoonlijke rol in het project. Leg uit wat je deed, je verantwoordelijkheden en je impact.',
      whatILearned: 'WAT IK GELEERD HEB',
      whatILearnedText: 'Reflecteer op wat je geleerd hebt tijdens this project. Dit kan technische vaardigheden, teamwork en persoonlijke groei omvatten.',
      finalResult: 'EINDRESULTAAT',
      finalResultText: 'Het eindresultaat van het project omvatte:',
      deliverable1: 'Einddeliverables',
      deliverable2: 'Presentatie slides',
      deliverable3: 'Documentatie',
      deliverable4: 'Visuele resultaten / screenshots',
    },
  }
};

let currentLanguage = localStorage.getItem('language') || 'en';
const page = document.documentElement.dataset.page || 'index';
let lines = translations[currentLanguage].pageLines[page] || translations[currentLanguage].pageLines.index;
let li = 0;

function updateCursor(e) {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
}

function getPageText(key) {
  return (translations[currentLanguage][page] && translations[currentLanguage][page][key]) || translations[currentLanguage].common[key] || null;
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  const pageTitle = translations[currentLanguage].pageTitle[page];
  if (pageTitle) {
    document.title = pageTitle;
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const text = getPageText(key);
    if (text !== null) {
      el.innerHTML = text;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    const text = getPageText(key);
    if (text !== null) {
      el.placeholder = text;
    }
  });

  document.querySelectorAll('[data-i18n-value]').forEach(el => {
    const key = el.dataset.i18nValue;
    const text = getPageText(key);
    if (text !== null) {
      el.value = text;
    }
  });

  lines = translations[currentLanguage].pageLines[page] || translations[currentLanguage].pageLines.index;
  li = 0;
  if (footerText) {
    footerText.textContent = lines[0];
  }
}

function cycleFooter() {
  if (!footerText) return;
  li = (li + 1) % lines.length;
  footerText.textContent = lines[li];
}

function randomGlitch() {
  const glitch = document.querySelector('.glitch');
  if (!glitch) return;
  if (Math.random() < 0.15) {
    glitch.style.transform = `translateX(${(Math.random() - 0.5) * 6}px)`;
    setTimeout(() => {
      glitch.style.transform = '';
    }, 80);
  }
}

function toggleLanguage() {
  currentLanguage = currentLanguage === 'en' ? 'nl' : 'en';
  localStorage.setItem('language', currentLanguage);
  applyTranslations();
}

document.addEventListener('DOMContentLoaded', function() {
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', toggleLanguage);
  }
  applyTranslations();
});

document.addEventListener('mousemove', updateCursor);
setInterval(cycleFooter, 3000);
setInterval(randomGlitch, 500);

const projectModalOverlay = document.getElementById('project-modal-overlay');
const projectModal = document.querySelector('.project-modal');
const projectModalMedia = document.getElementById('project-modal-media');
const projectModalTitle = document.getElementById('project-modal-title');
const projectModalDescription = document.getElementById('project-modal-description');
const projectModalClose = document.getElementById('project-modal-close');
const projectCards = document.querySelectorAll('.project-card');
const pageBody = document.body;

function buildProjectMedia(card) {
  const source = card.querySelector('.project-image');
  if (!source) return null;
  const clone = source.cloneNode(true);
  const video = clone.querySelector('video');
  if (video) {
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.muted = true;
  }
  return clone;
}

function setProjectModalContent(card) {
  if (!projectModalMedia || !projectModalTitle || !projectModalDescription) return;
  projectModalMedia.innerHTML = '';
  const mediaClone = buildProjectMedia(card);
  if (mediaClone) {
    mediaClone.classList.add('project-modal-media-inner');
    projectModalMedia.appendChild(mediaClone);
  }

  const titleText = card.dataset.modalTitle || card.querySelector('h3')?.textContent.trim() || 'PROJECT DETAILS';
  const descriptionText = card.dataset.modalDescription || card.querySelector('.project-desc')?.textContent.trim() || 'This area will contain project copy and notes.';
  projectModalTitle.textContent = titleText;
  projectModalDescription.textContent = descriptionText;
}

function openProjectModal(card) {
  if (!projectModalOverlay || !projectModal) return;
  setProjectModalContent(card);
  projectModalOverlay.classList.add('is-open');
  pageBody.classList.add('modal-open');
  window.requestAnimationFrame(() => projectModal.classList.add('open'));
}

function closeProjectModal() {
  if (!projectModalOverlay || !projectModal) return;
  projectModal.classList.remove('open');
  projectModalOverlay.classList.remove('is-open');
  pageBody.classList.remove('modal-open');
}

function handleOverlayClick(event) {
  if (event.target === projectModalOverlay) {
    closeProjectModal();
  }
}

function handleEscapeKey(event) {
  if (event.key === 'Escape' && projectModalOverlay?.classList.contains('is-open')) {
    closeProjectModal();
  }
}

projectCards.forEach(card => {
  card.addEventListener('click', event => {
    if (event.target.closest('a')) return;
    openProjectModal(card);
  });

  card.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      openProjectModal(card);
    });
  });
});

projectModalClose?.addEventListener('click', closeProjectModal);
projectModalOverlay?.addEventListener('click', handleOverlayClick);
document.addEventListener('keydown', handleEscapeKey);

