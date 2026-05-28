const cursor = document.getElementById('cursor');
const footerText = document.getElementById('footer-text');

const DOT = '<span class="dot"></span> ';

const translations = {
  en: {
    pageTitle: {
      index:    'PORTFOLIO // SYS_INIT',
      about:    'ABOUT_ME // PORTFOLIO',
      contact:  'CONTACT // PORTFOLIO',
      projects: 'PROJECTS // PORTFOLIO',
      skills:   'SKILLS // PORTFOLIO',
      wpl2:     'WPL2 // PORTFOLIO',
    },
    pageLines: {
      index:    ['SCANNING NETWORK...', 'NO THREATS DETECTED.', 'PORTFOLIO SYSTEMS NOMINAL.', 'AWAITING INPUT_'],
      about:    ['STANDBY FOR RESPONSE...', 'CONTACT PROTOCOL OPEN.', 'MESSAGE QUEUE READY.', 'NAVIGATE BACK TO INDEX.'],
      contact:  ['TRANSMISSION READY...', 'CONTACT PROTOCOL OPEN.', 'MESSAGE QUEUE ACTIVE.', 'AWAITING YOUR BRIEF.'],
      projects: ['PROJECT DATABASE OPEN...', 'LOADING WORK PORTFOLIO...', 'SYSTEMS DISPLAYED BELOW.', 'NAVIGATE AND EXPLORE.'],
      skills:   ['SKILLS DATABASE LOADED...', 'PROFICIENCY LEVELS ACTIVE.', 'EXPERTISE SYSTEMS ONLINE.', 'REVIEW CAPABILITIES.'],
      wpl2:     ['WPL2 DATA ACTIVE...', 'CASE PROTOCOL OPEN.', 'LEARNING MODULE READY.', 'REVIEW PROGRESS.'],
    },
    common: {
      socialEmail: 'Email', socialLinkedIn: 'LinkedIn', socialInstagram: 'Instagram',
      statusLive: 'LIVE', statusInProgress: 'IN PROGRESS',
      viewProject: 'VIEW PROJECT →',
    },
    index: {
      sysStatus: DOT + 'SYSTEM ONLINE // NODE_01',
      bootLine: '&gt;&gt; BOOT SEQUENCE COMPLETE // WELCOME, VISITOR_',
      heroEyebrow: '// Creative Developer &amp; Designer',
      heroSub: 'BUILDING DIGITAL REALITIES',
      heroDesc: 'Crafting experiences at the intersection of code and design. Systems architect. Visual disruptor. Based in the grid.',
      // Featured Projects
      featuredTitle: 'Featured Projects',
      featuredDesc: 'Hand-picked work with fast access to the projects page for case details.',
      featured1Title: 'Virtual Figma CV',
      featured2Title: 'UI Designs',
      featured3Title: 'Dynamic Machine',
      featuredCTA: 'Wanna see more? Click here',
      accessArrow: 'ACCESS →',
      // Preview cards
      aboutPreviewTitle: 'About Preview',
      aboutPreviewDesc: 'Quick intro to my process, background, and design vision before you dive into the full profile.',
      aboutPreviewAccess: 'VIEW PROFILE →',
      wplPreviewTitle: 'WPL Work',
      wplPreviewDesc: 'Case study for WPL2 with documentation, process, and final reflection.',
      wplPreviewAccess: 'VIEW CASE →',
      // Beyond My Work
      beyondTitle: 'Beyond My Work',
      beyondDesc: 'What I enjoy outside of design and development',
      hobbyLabel: 'Hobbies',
      hobbyText: 'In my free time, I enjoy playing darts and working on personal projects. I also like learning new skills and continuously improving myself, both creatively and technically.',
      interestLabel: 'Interests',
      interestText: 'I have a strong interest in anime and manga, as well as digital media and creative storytelling. I am inspired by visual styles, world-building, and character design.',
      freeTimeLabel: 'Free Time',
      freeTimeText: 'In my free time, I like watching anime, reading manga, and gaming. These activities help me relax and also inspire my creativity and design work.',
    },
    about: {
      sysStatus: DOT + 'ABOUT MODULE // NODE_01',
      bootLine: '&gt;&gt; LOADING PROFILE // USER INTERFACE ACTIVE',
      heroEyebrow: '// Creative Developer &amp; Systems Builder',
      heroSub: 'Digital identity. Design systems. Live connections.',
      heroDesc: 'I craft immersive portfolio experiences with cyberpunk energy, bold typography, and precise interactions. Connect with me through socials or drop a message below.',
      profileTitle: 'PROFILE',
      profileParagraph1: "I'm Kiani, a graphic designer with two years of focused experience building bold, functional designs that solve real problems. My passion lies at the intersection of aesthetics and user experience — crafting visuals that don't just look good, but guide people through seamless interactions. I believe great design is invisible; it anticipates needs, eliminates friction, and creates moments of delight.",
      profileParagraph2: "Whether it's brand systems, digital interfaces, or immersive visual experiences, I approach every project with precision and creativity. I'm driven by the challenge of translating complex ideas into clean, compelling designs that resonate with audiences. When I'm not designing, you'll find me exploring new tools, studying typography, and pushing the boundaries of what's possible in digital design.",
      connectTitle: 'CONNECT',
      socialInstagram: 'Instagram', socialLinkedIn: 'LinkedIn',
      messageTitle: 'SEND A MESSAGE',
      formCopy: 'Enter your name, email, and message below. Submit and your message will be routed through the default mail client.',
      labelName: 'Name', labelEmail: 'Email', labelSubject: 'Subject', labelMessage: 'Message',
      placeholderName: 'Your name', placeholderEmail: 'you@example.com',
      placeholderSubject: 'Project / inquiry', placeholderMessage: 'Write your message here...',
      buttonText: 'SEND MESSAGE',
    },
    contact: {
      pageTitle: 'CONTACT // PORTFOLIO',
      sysStatus: 'CONTACT MODULE // NODE_01',
      bootLine: '&gt;&gt; ESTABLISHING TRANSMISSION // CHANNEL OPEN',
      heroEyebrow: '// Project inquiries, collabs, and briefings',
      heroSub: 'MISSION BRIEFING READY',
      heroDesc: 'Send a project outline, ask about rates, or share the next interface you want built. I respond fast and keep collaboration crisp, clear, and cyber-ready.',
      connectTitle: 'CONNECT',
      panelParagraph1: 'Ready to start a new digital system, interactive experience, or brand refresh? Use the form, send a direct email, or connect via socials.',
      panelParagraph2: 'For project briefs, the fastest route is email. For quick updates and community touchpoints, follow me on LinkedIn and Instagram.',
      contactChannels: 'CONTACT CHANNELS',
      socialEmail: 'Email', socialLinkedIn: 'LinkedIn', socialInstagram: 'Instagram',
      messageTitle: 'SEND A MESSAGE',
      formCopy: "Fill out your name, email, and a short project summary below. I'll reply with availability, scope, and next steps.",
      labelName: 'Name', labelEmail: 'Email', labelSubject: 'Project / Inquiry', labelMessage: 'Message',
      placeholderName: 'Your name', placeholderEmail: 'you@example.com',
      placeholderSubject: 'Project type or question',
      placeholderMessage: 'Tell me about your idea, timeline, and goals...',
      buttonText: 'SEND MESSAGE',
    },
    projects: {
      sysStatus: DOT + 'PROJECTS MODULE // NODE_01',
      bootLine: '&gt;&gt; PROJECT DATABASE LOADED // SYSTEMS ACTIVE',
      heroEyebrow: '// Work Portfolio &amp; Case Studies',
      heroSub: 'WORK IN PROGRESS AND LIVE SYSTEMS',
      heroDesc: 'A collection of digital systems, interfaces, and design experiences built with precision. Each project represents a unique challenge solved through code, creativity, and strategic thinking.',
      project1Title: 'Virtual Figma CV',
      project1Desc: 'A modern take on a résumé, this virtual CV was designed entirely in Figma. I used animations and interactive components to transform a static document into a dynamic experience.',
      project2Title: 'POKR website/App',
      project2Desc: 'POKR is a web application designed to help small businesses manage and track their goals effectively. This project was developed in a team of eight, including designers, web developers, and programmers.',
      project3Title: 'Dynamic Machine',
      project3Desc: 'This project is a dynamic machine created in Blender, inspired by a Star Wars aesthetic. It focuses on animation, timing, and mechanical movement, combining multiple elements into a smooth and cohesive sequence.',
      project4Title: 'Milka Rebranding',
      project4Desc: "This Milka rebranding project explores a fresh and modern interpretation of the brand's visual identity. Inspired by Milka's soft and recognizable character, I focused on simplifying shapes, refining typography, and creating a clean, cohesive look.",
      project5Title: 'Flowtik Saas-platform',
      project5Desc: 'Flowtik is a modern customer support and ticketing system developed in collaboration with two teammates. It streamlines communication between businesses and their customers by organizing requests into clear, manageable tickets.',
      viewProject: 'VIEW PROJECT →', statusLive: 'LIVE', statusInProgress: 'IN PROGRESS',
    },
    skills: {
      sysStatus: DOT + 'SKILLS MODULE // NODE_01',
      bootLine: '&gt;&gt; SKILLS DATABASE LOADED // PROFICIENCY LEVELS ACTIVE',
      heroEyebrow: '// Core Competencies &amp; Expertise Areas',
      heroSub: 'TECHNICAL PROFICIENCY AND DESIGN CAPABILITIES',
      heroDesc: 'A comprehensive breakdown of my technical abilities, design expertise, and tools mastery. Organized by category for quick reference and system assessment.',
      categoryDesignTools: 'DESIGN TOOLS', categoryWeb: 'WEB DEVELOPMENT',
      categoryUI: 'UX / UI DESIGN', categoryBrand: 'BRAND &amp; MOTION',
      categorySoft: 'SOFT SKILLS', categoryOther: 'OTHER TOOLS',
    },
    wpl2: {
      sysStatus: 'WPL2 MODULE // NODE_01',
      bootLine: '&gt;&gt; WPL2 SYSTEM LOADED // ACCESS GRANTED',
      heroEyebrow: '// Work Placement Learning 2',
      heroSub: 'PROCESS, CONTRIBUTION AND RESULTS',
      heroDesc: 'Overview of my WPL2 case, including the project description, my role, what I learned, and the final outcome.',
      caseDescription: 'CASE DESCRIPTION',
      caseDescriptionText: 'POKR is a goal management app designed for small and medium-sized businesses (SMEs). The app helps teams set, track, and achieve objectives in a simple and organized way.<br><br>The main focus of POKR was to create a platform that feels approachable and easy to use while still maintaining a professional appearance. To support this identity, we designed &ldquo;Chip the Fox&rdquo; as the mascot of the app. Chip adds a playful and recognizable personality that reflects intelligence, flexibility, and growth.<br><br>With its clean and minimal design, POKR combines professionalism with a more engaging and user-friendly experience for businesses.',
      myContribution: 'MY CONTRIBUTION',
      myContributionText: 'As one of the three designers working on POKR, I contributed to multiple stages of the project development process. My role included conducting research, developing wireframes, and creating visual designs for the application.<br><br>I also worked on the branding of the project, including the visual identity, logo design, and other creative elements that helped shape the overall look and feel of POKR. Throughout the project, we collaborated closely to ensure the app remained both professional and user-friendly while maintaining a playful and approachable identity.',
      whatILearned: 'WHAT I LEARNED',
      whatILearnedText: 'Working on POKR taught me how important collaboration and communication are within a design team. Since we worked closely together throughout the project, I learned how to combine ideas, give and receive feedback, and make design decisions as a group.<br><br>I also improved my skills in research, wireframing, branding, and UI/UX design. Through the process of creating a professional but playful application, I gained a better understanding of how visual identity and user experience work together to create a strong and consistent product.<br><br>Overall, the project helped me grow both creatively and professionally as a designer.',
      finalResult: 'FINAL RESULT',
      finalResultText: 'The final outcome of the project included:',
      deliverable1: 'Final deliverables',
      deliverable2: 'Presentation slides',
      deliverable3: 'Documentation',
      deliverable4: 'Visual results / screenshots',
      endReflection: 'END REFLECTION',
      endReflectionText: 'Write your end reflection here. Look back on the full WPL2 period — what went well, what was challenging, how you grew as a designer and developer, and what you would do differently next time.',
    },
  },
  nl: {
    pageTitle: {
      index:    'PORTFOLIO // SYS_INIT',
      about:    'ABOUT_ME // PORTFOLIO',
      contact:  'CONTACT // PORTFOLIO',
      projects: 'PROJECTEN // PORTFOLIO',
      skills:   'VAARDIGHEDEN // PORTFOLIO',
      wpl2:     'WPL2 // PORTFOLIO',
    },
    pageLines: {
      index:    ['NETWERK SCANNEN...', 'GEEN BEDREIGINGEN GEDETECTEERD.', 'PORTFOLIO SYSTEMEN NORMAAL.', 'WACHTEND OP INVOER_'],
      about:    ['IN AFWACHTING VAN REACTIE...', 'CONTACTPROTOCOL OPEN.', 'BERICHTENWACHTRIJ GEREED.', 'NAVIGEER TERUG NAAR INDEX.'],
      contact:  ['TRANSMISSIE GEREED...', 'CONTACTPROTOCOL OPEN.', 'BERICHTENWACHTRIJ ACTIEF.', 'WACHTEND OP BRIEFING.'],
      projects: ['PROJECTDATABASE OPEN...', 'WERKPORTFOLIO LADEN...', 'SYSTEMEN HIERONDER WEERGEGEVEN.', 'NAVIGEER EN VERKEN.'],
      skills:   ['VAARDIGHEIDSDATABASE GELADEN...', 'COMPETENTIENIVEAUS ACTIEF.', 'EXPERTISESYSTEMEN ONLINE.', 'CONTROLEER MOGELIJKHEDEN.'],
      wpl2:     ['WPL2 DATA ACTIEF...', 'CASEPROTOCOL OPEN.', 'LEERMODULE GEREED.', 'CONTROLEER VOORTGANG.'],
    },
    common: {
      socialEmail: 'E-mail', socialLinkedIn: 'LinkedIn', socialInstagram: 'Instagram',
      statusLive: 'LIVE', statusInProgress: 'IN UITVOERING',
      viewProject: 'PROJECT BEKIJKEN →',
    },
    index: {
      sysStatus: DOT + 'SYSTEEM ONLINE // NODE_01',
      bootLine: '&gt;&gt; OPSTARTSEQUENTIE VOLTOOID // WELKOM, BEZOEKER_',
      heroEyebrow: '// Creatieve Ontwikkelaar &amp; Ontwerper',
      heroSub: 'DIGITALE REALITEITEN BOUWEN',
      heroDesc: 'Ervaringen creëren op het snijvlak van code en design. Systeemarchitect. Visuele disruptor. Gevestigd in het grid.',
      // Uitgelichte Projecten
      featuredTitle: 'Uitgelichte Projecten',
      featuredDesc: 'Handpicked werk met snelle toegang tot de projectenpagina voor meer details.',
      featured1Title: 'Virtual Figma CV',
      featured2Title: 'UI Ontwerpen',
      featured3Title: 'Dynamic Machine',
      featuredCTA: 'Meer zien? Klik hier',
      accessArrow: 'BEKIJKEN →',
      // Preview kaarten
      aboutPreviewTitle: 'Over Mij Preview',
      aboutPreviewDesc: 'Korte introductie van mijn werkwijze, achtergrond en designvisie voordat je het volledige profiel bekijkt.',
      aboutPreviewAccess: 'BEKIJK PROFIEL →',
      wplPreviewTitle: 'WPL Werk',
      wplPreviewDesc: 'Case study voor WPL2 met documentatie, proces en eindreflectie.',
      wplPreviewAccess: 'BEKIJK CASE →',
      // Buiten Mijn Werk
      beyondTitle: 'Buiten Mijn Werk',
      beyondDesc: 'Wat ik geniet buiten design en ontwikkeling',
      hobbyLabel: "Hobby's",
      hobbyText: "In mijn vrije tijd speel ik graag darts en werk ik aan persoonlijke projecten. Ik leer ook graag nieuwe vaardigheden en verbeter mezelf continu, zowel creatief als technisch.",
      interestLabel: 'Interesses',
      interestText: 'Ik heb een sterke interesse in anime en manga, evenals digitale media en creatief verhalen vertellen. Ik word geïnspireerd door visuele stijlen, wereldopbouw en karakterontwerp.',
      freeTimeLabel: 'Vrije Tijd',
      freeTimeText: 'In mijn vrije tijd kijk ik graag anime, lees ik manga en game ik. Deze activiteiten helpen me ontspannen en inspireren ook mijn creativiteit en designwerk.',
    },
    about: {
      sysStatus: DOT + 'ABOUT MODULE // NODE_01',
      bootLine: '&gt;&gt; PROFIEL LADEN // GEBRUIKERSINTERFACE ACTIEF',
      heroEyebrow: '// Creatieve Ontwikkelaar &amp; Systeembouwer',
      heroSub: 'Digitale identiteit. Ontwerpsystemen. Live verbindingen.',
      heroDesc: 'Ik creëer meeslepende portfolio-ervaringen met cyberpunk-energie, gedurfde typografie en precieze interacties. Verbind via socials of stuur me een bericht hieronder.',
      profileTitle: 'PROFIEL',
      profileParagraph1: 'Ik ben Kiani, een grafisch ontwerper met twee jaar gerichte ervaring in het bouwen van gedurfde, functionele ontwerpen die echte problemen oplossen. Mijn passie ligt op het snijpunt van esthetiek en gebruikerservaring — het creëren van visuals die er niet alleen goed uitzien, maar mensen ook door naadloze interacties leiden. Ik geloof dat goed design onzichtbaar is; het anticipeert op behoeften, elimineert wrijving en creëert momenten van verrassing.',
      profileParagraph2: 'Of het nu merkensystemen, digitale interfaces of meeslepende visuele ervaringen zijn, ik benader elk project met precisie en creativiteit. Ik word gedreven door de uitdaging om complexe ideeën om te zetten in heldere, overtuigende designs die resoneren met het publiek. Als ik niet aan het ontwerpen ben, verken ik nieuwe tools, bestudeer ik typografie en verleg ik de grenzen van wat mogelijk is in digitaal design.',
      connectTitle: 'VERBINDEN',
      socialInstagram: 'Instagram', socialLinkedIn: 'LinkedIn',
      messageTitle: 'STUUR EEN BERICHT',
      formCopy: 'Voer je naam, e-mail en bericht hieronder in. Verstuur en je bericht wordt doorgestuurd via de standaard mailclient.',
      labelName: 'Naam', labelEmail: 'E-mail', labelSubject: 'Onderwerp', labelMessage: 'Bericht',
      placeholderName: 'Jouw naam', placeholderEmail: 'jij@voorbeeld.com',
      placeholderSubject: 'Project / vraag', placeholderMessage: 'Schrijf hier je bericht...',
      buttonText: 'BERICHT VERZENDEN',
    },
    contact: {
      pageTitle: 'CONTACT // PORTFOLIO',
      sysStatus: 'CONTACT MODULE // NODE_01',
      bootLine: '&gt;&gt; TRANSMISSIE OPGEZET // KANAAL OPEN',
      heroEyebrow: '// Projectaanvragen, samenwerkingen en briefings',
      heroSub: 'MISSIEBRIEFING KLAAR',
      heroDesc: 'Stuur een projectoverzicht, vraag naar tarieven of deel de volgende interface die je gebouwd wilt hebben. Ik reageer snel en houd de samenwerking helder en cyber-ready.',
      connectTitle: 'VERBINDEN',
      panelParagraph1: 'Klaar om een nieuw digitaal systeem, interactieve ervaring of merkvernieuwing te starten? Gebruik het formulier, stuur een directe e-mail of verbind via socials.',
      panelParagraph2: 'Voor projectbriefings is e-mail de snelste route. Voor snelle updates en community-contactmomenten, volg me op LinkedIn en Instagram.',
      contactChannels: 'CONTACTKANALEN',
      socialEmail: 'E-mail', socialLinkedIn: 'LinkedIn', socialInstagram: 'Instagram',
      messageTitle: 'STUUR EEN BERICHT',
      formCopy: 'Vul je naam, e-mail en een korte projectomschrijving in. Ik reageer met beschikbaarheid, scope en vervolgstappen.',
      labelName: 'Naam', labelEmail: 'E-mail', labelSubject: 'Project / Vraag', labelMessage: 'Bericht',
      placeholderName: 'Jouw naam', placeholderEmail: 'jij@voorbeeld.com',
      placeholderSubject: 'Projecttype of vraag',
      placeholderMessage: 'Vertel me over je idee, tijdlijn en doelen...',
      buttonText: 'BERICHT VERZENDEN',
    },
    projects: {
      sysStatus: DOT + 'PROJECTEN MODULE // NODE_01',
      bootLine: '&gt;&gt; PROJECTDATABASE GELADEN // SYSTEMEN ACTIEF',
      heroEyebrow: '// Werkportfolio &amp; Case Studies',
      heroSub: 'WERK IN UITVOERING EN LIVE SYSTEMEN',
      heroDesc: 'Een verzameling digitale systemen, interfaces en ontwerpbelevingen gebouwd met precisie. Elk project vertegenwoordigt een unieke uitdaging opgelost door code, creativiteit en strategisch denken.',
      project1Title: 'Virtual Figma CV',
      project1Desc: 'Een moderne kijk op een cv: dit virtuele cv werd volledig ontworpen in Figma. Door animaties en interactieve componenten te gebruiken, transformeerde ik een statisch document tot een dynamische ervaring.',
      project2Title: 'POKR website/App',
      project2Desc: 'POKR is een webapplicatie ontworpen om kleine bedrijven te helpen hun doelen effectief te beheren en bij te houden. Dit project werd ontwikkeld in een team van acht, inclusief designers, webontwikkelaars en programmeurs.',
      project3Title: 'Dynamic Machine',
      project3Desc: 'Dit project is een dynamische machine gemaakt in Blender, geïnspireerd op een Star Wars-esthetiek. Het focust op animatie, timing en mechanische beweging, waarbij meerdere elementen worden gecombineerd tot een vloeiende en samenhangende reeks.',
      project4Title: 'Milka Rebranding',
      project4Desc: 'Dit Milka-rebrandingproject verkent een frisse en moderne interpretatie van de visuele identiteit van het merk. Geïnspireerd door het zachte en herkenbare karakter van Milka, richtte ik me op het vereenvoudigen van vormen, verfijnen van typografie en het creëren van een strakke, samenhangende uitstraling.',
      project5Title: 'Flowtik Saas-Platform',
      project5Desc: 'Flowtik is een modern klantenondersteunings- en ticketsysteem ontwikkeld in samenwerking met twee teamgenoten. Het stroomlijnt de communicatie tussen bedrijven en hun klanten door verzoeken te organiseren in overzichtelijke en beheersbare tickets.',
      viewProject: 'PROJECT BEKIJKEN →', statusLive: 'LIVE', statusInProgress: 'IN UITVOERING',
    },
    skills: {
      sysStatus: DOT + 'VAARDIGHEDEN MODULE // NODE_01',
      bootLine: '&gt;&gt; VAARDIGHEIDSDATABASE GELADEN // COMPETENTIENIVEAUS ACTIEF',
      heroEyebrow: '// Kerncompetenties &amp; Expertisegebieden',
      heroSub: 'TECHNISCHE VAARDIGHEID EN ONTWERPCAPACITEITEN',
      heroDesc: 'Een uitgebreid overzicht van mijn technische capaciteiten, ontwerpexpertise en toolbeheersing. Georganiseerd per categorie voor snelle raadpleging en systeembeoordeling.',
      categoryDesignTools: 'ONTWERPTOOLS', categoryWeb: 'WEBONTWIKKELING',
      categoryUI: 'UX / UI ONTWERP', categoryBrand: 'MERK &amp; BEWEGING',
      categorySoft: 'SOFT SKILLS', categoryOther: 'OVERIGE TOOLS',
    },
    wpl2: {
      sysStatus: 'WPL2 MODULE // NODE_01',
      bootLine: '&gt;&gt; WPL2 SYSTEEM GELADEN // TOEGANG VERLEEND',
      heroEyebrow: '// Werkplekleren 2',
      heroSub: 'PROCES, BIJDRAGE EN RESULTATEN',
      heroDesc: 'Overzicht van mijn WPL2 case, inclusief de projectbeschrijving, mijn rol, wat ik geleerd heb en het eindresultaat.',
      caseDescription: 'CASEBESCHRIJVING',
      caseDescriptionText: 'POKR is een doelbeheersapp ontworpen voor kleine en middelgrote bedrijven (mkb). De app helpt teams om doelstellingen op een eenvoudige en georganiseerde manier te stellen, bij te houden en te bereiken.<br><br>De focus van POKR lag op het creëren van een platform dat toegankelijk en gebruiksvriendelijk aanvoelt, terwijl het toch een professionele uitstraling behoudt. Als ondersteuning voor deze identiteit hebben we &ldquo;Chip de Vos&rdquo; ontworpen als mascotte van de app. Chip voegt een speelse en herkenbare persoonlijkheid toe die intelligentie, flexibiliteit en groei uitstraalt.<br><br>Met zijn strakke en minimalistische design combineert POKR professionaliteit met een toegankelijkere en gebruiksvriendelijkere ervaring voor bedrijven.',
      myContribution: 'MIJN BIJDRAGE',
      myContributionText: 'Als een van de drie designers die aan POKR werkten, heb ik bijgedragen aan meerdere fases van het projectontwikkelingsproces. Mijn rol omvatte het uitvoeren van onderzoek, het ontwikkelen van wireframes en het maken van visuele ontwerpen voor de applicatie.<br><br>Ik heb ook gewerkt aan de branding van het project, waaronder de visuele identiteit, het logoontwerp en andere creatieve elementen die hebben bijgedragen aan de algehele look en feel van POKR. Gedurende het hele project werkten we nauw samen om ervoor te zorgen dat de app zowel professioneel als gebruiksvriendelijk bleef, met behoud van een speelse en toegankelijke identiteit.',
      whatILearned: 'WAT IK GELEERD HEB',
      whatILearnedText: 'Werken aan POKR heeft me geleerd hoe belangrijk samenwerking en communicatie zijn binnen een designteam. Doordat we gedurende het hele project nauw samengewerkt hebben, heb ik geleerd hoe ik ideeën kan combineren, feedback kan geven en ontvangen, en ontwerpbeslissingen als groep kan nemen.<br><br>Ik heb ook mijn vaardigheden verbeterd op het gebied van onderzoek, wireframing, branding en UI/UX design. Door het proces van het ontwikkelen van een professionele maar speelse applicatie heb ik een beter begrip gekregen van hoe visuele identiteit en gebruikerservaring samenwerken om een sterk en consistent product te creëren.<br><br>Over het geheel genomen heeft het project me geholpen om zowel creatief als professioneel te groeien als designer.',
      finalResult: 'EINDRESULTAAT',
      finalResultText: 'Het eindresultaat van het project omvatte:',
      deliverable1: 'Einddeliverables',
      deliverable2: 'Presentatieslides',
      deliverable3: 'Documentatie',
      deliverable4: 'Visuele resultaten / screenshots',
      endReflection: 'EINDREFLECTIE',
      endReflectionText: 'Schrijf hier je eindreflectie. Kijk terug op de volledige WPL2-periode — wat ging goed, wat was uitdagend, hoe ben je gegroeid als designer en developer, en wat zou je de volgende keer anders doen.',
    },
  },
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
  if (pageTitle) document.title = pageTitle;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const text = getPageText(key);
    if (text !== null) el.innerHTML = text;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    const text = getPageText(key);
    if (text !== null) el.placeholder = text;
  });

  document.querySelectorAll('[data-i18n-value]').forEach(el => {
    const key = el.dataset.i18nValue;
    const text = getPageText(key);
    if (text !== null) el.value = text;
  });

  lines = translations[currentLanguage].pageLines[page] || translations[currentLanguage].pageLines.index;
  li = 0;
  if (footerText) footerText.textContent = lines[0];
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
    setTimeout(() => { glitch.style.transform = ''; }, 80);
  }
}

function toggleLanguage() {
  currentLanguage = currentLanguage === 'en' ? 'nl' : 'en';
  localStorage.setItem('language', currentLanguage);
  applyTranslations();
}

// ── Carousel ──
function startCarousel(imageDiv) {
  const track = imageDiv.querySelector('.carousel-track');
  if (!track) return;
  const imgs = track.querySelectorAll('img');
  if (imgs.length < 2) return;
  let current = 0;
  setInterval(() => {
    current = (current + 1) % imgs.length;
    track.style.transform = `translateX(-${current * 100}%)`;
  }, 2000);
}

document.addEventListener('DOMContentLoaded', function () {
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) langToggle.addEventListener('click', toggleLanguage);
  applyTranslations();

  // Start carousels on page load
  document.querySelectorAll('.project-image').forEach(imageDiv => {
    startCarousel(imageDiv);
  });
});

document.addEventListener('mousemove', updateCursor);
setInterval(cycleFooter, 3000);
setInterval(randomGlitch, 500);

// ── Modal ──
const projectModalOverlay = document.getElementById('project-modal-overlay');
const projectModal = document.querySelector('.project-modal');
const projectModalMedia = document.getElementById('project-modal-media');
const projectModalTitle = document.getElementById('project-modal-title');
const projectModalDescription = document.getElementById('project-modal-description');
const projectModalClose = document.getElementById('project-modal-close');
const projectCards = document.querySelectorAll('.project-card');
const pageBody = document.body;

function setProjectModalContent(card) {
  if (!projectModalMedia || !projectModalTitle || !projectModalDescription) return;
  projectModalMedia.innerHTML = '';
  const source = card.querySelector('.project-image');
  if (source) {
    const clone = source.cloneNode(true);
    clone.classList.add('project-modal-media-inner');
    // Reset carousel position on clone
    const track = clone.querySelector('.carousel-track');
    if (track) track.style.transform = 'translateX(0)';
    const video = clone.querySelector('video');
    if (video) {
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.muted = true;
    }
    projectModalMedia.appendChild(clone);
    startCarousel(clone); // now runs fresh on the clone
  }
  const titleText = card.dataset.modalTitle || card.querySelector('h3')?.textContent.trim() || 'PROJECT DETAILS';
  const descriptionText = card.dataset.modalDescription || card.querySelector('.project-desc')?.textContent.trim() || '';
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
projectModalOverlay?.addEventListener('click', event => {
  if (event.target === projectModalOverlay) closeProjectModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && projectModalOverlay?.classList.contains('is-open')) closeProjectModal();
});