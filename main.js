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
      interestText: 'I have a strong interest in anime and manga, as well as digital media and creative storytelling. Attack on Titan is my all-time favourite anime and manga. I am inspired by visual styles, world-building, and character design.',
      freeTimeLabel: 'Free Time',
      freeTimeText: 'In my free time, I like watching anime, reading manga, and gaming. Rainbow Six Siege is my all-time favourite game. These activities help me relax and also inspire my creativity and design work.',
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
      caseDescriptionText: 'POKR is a goal management app designed for small and medium-sized businesses (SMEs). The app helps teams set, track, and achieve objectives in a simple and organized way.<br><br>The main focus of POKR was to create a platform that feels approachable and easy to use while still maintaining a professional appearance. To support this identity, we designed &ldquo;Chip the Fox&rdquo; as the mascot of the app. Chip adds a playful and recognizable personality that reflects intelligence, flexibility, and growth.<br><br>With its clean and minimal design, POKR combines professionalism with a more engaging and user-friendly experience for businesses.<br><br>During the design process, we focused heavily on accessibility, clarity, and consistency throughout the application. We wanted users to navigate through the platform without feeling overwhelmed by complicated interfaces or unnecessary features. Research played an important role in understanding how SMEs manage their goals and how we could simplify that process through design.<br><br>The project also included creating a complete visual identity for the app, including branding elements, color choices, typography, and interface components. By combining functionality with a more human and playful approach, POKR creates an experience that is both productive and enjoyable for its users.',
      myContribution: 'MY CONTRIBUTION',
      myContributionText: 'As one of the three designers working on POKR, I contributed to multiple stages of the project development process. My role included conducting research, developing wireframes, and creating visual designs for the application.<br><br>I also worked on the branding of the project, including the visual identity, logo design, and other creative elements that helped shape the overall look and feel of POKR. Throughout the project, we collaborated closely to ensure the app remained both professional and user-friendly while maintaining a playful and approachable identity.<br><br>In addition to the design work, I participated in brainstorming sessions and discussions about user experience and functionality. Together as a team, we explored different concepts and tested ideas to determine which designs best matched the goals of the project. This process helped us create a consistent and clear user journey throughout the application.<br><br>Working on POKR allowed me to strengthen my skills in UI/UX design, teamwork, and creative problem-solving. It also gave me more experience in translating research and ideas into visual solutions that support both the user and the identity of the brand.',
      whatILearned: 'WHAT I LEARNED',
      whatILearnedText: 'Working on POKR taught me how important collaboration and communication are within a design team. Since we worked closely together throughout the project, I learned how to combine ideas, give and receive feedback, and make design decisions as a group.<br><br>I also improved my skills in research, wireframing, branding, and UI/UX design. Through the process of creating a professional but playful application, I gained a better understanding of how visual identity and user experience work together to create a strong and consistent product.<br><br>Overall, the project helped me grow both creatively and professionally as a designer.',
      finalResult: 'FINAL RESULT',
      finalResultText: 'The final outcome of the POKR project included a complete and polished design solution for the application. Throughout the project, we developed a professional and user-friendly platform focused on helping SMEs manage their goals in a simple and engaging way.',
      endReflection: 'END REFLECTION',
      endReflectionText: '<span class="reflection-sub-title">AIM Reflection</span>During Work Placement Learning 2, I worked together with my team on POKR, an application designed for small and medium-sized businesses to help teams manage and track their goals. Within this project, I contributed to research, wireframes, branding, and the final interface design. This experience gave me the opportunity to further develop my creative skills while also gaining experience in professional teamwork within a design environment.<br><br>One of the most positive aspects of Work Placement Learning 2 was collaborating with other designers to create one final product together. I enjoyed exchanging ideas, giving feedback, and finding solutions as a team. One of the most enjoyable parts of the project was developing the branding and designing &ldquo;Chip the Fox&rdquo; as the mascot of the application. It was motivating to see the project grow step by step from early sketches and wireframes into a complete and polished design.<br><br>Of course, there were also some challenging moments during the project. Sometimes it was difficult to make design decisions that everyone agreed on or to keep all ideas visually consistent within one style. In addition, finding the right balance between a playful appearance and a professional interface was not always easy. Through feedback sessions and team discussions, I learned how to better handle criticism and think more critically about why certain design choices work or do not work.<br><br>Through Work Placement Learning 2, I gained many new insights into the full design process. I learned how important research and usability are within UI/UX design and how branding strongly influences the identity of a product. I also realized that communication and teamwork are just as important as technical and creative skills. These are valuable lessons that I will definitely take with me into future projects and the next period of work placement learning.<br><br>One of my personal achievements during this project was gaining more confidence in my own design decisions and creative ideas. I am proud of the contribution I made to the visual identity of POKR and of how our team managed to create a strong final result together. Work Placement Learning 2 not only helped me improve my skills as a designer, but also gave me a better understanding of how a professional design process works in practice.<br><br><span class="reflection-sub-title">What I Will Take Into the Next Work Placement</span><br>Core Quadrant 1<br>Core Quality: Creativity<br>Pitfall: Focusing too much on details<br>Challenge: Learning to work more efficiently and make decisions faster<br>Allergy: Messy or inconsistent work<br><br>During Work Placement Learning, I was able to strongly apply my creativity while designing interfaces, branding, and visual elements for POKR. However, I noticed that I sometimes spent too much time perfecting small details, which caused certain tasks to take longer than necessary. Because of this, I want to improve my ability to make faster decisions and work more efficiently without losing quality. I also realized that I strongly dislike inconsistent or poorly thought-out design because I value a clear and polished user experience. To grow further in this area, I want to improve my planning and prioritization skills during the design process.<br><br>Core Quadrant 2<br>Core Quality: Collaboration<br>Pitfall: Being too careful when sharing my own ideas<br>Challenge: Communicating more confidently within a team<br>Allergy: Poor communication or lack of feedback<br><br>During the project, I learned how important teamwork and communication are within the design process. I enjoyed collaborating with my teammates and contributing to group decisions and brainstorming sessions. At the same time, I noticed that I can sometimes be too careful when expressing my ideas. Because of this, I want to become more confident in sharing my opinions and participating actively in group discussions during future projects. Good communication and constructive feedback are very important to me because they help create stronger final results. In the future, I would like to further improve my collaboration, presentation, and professional communication skills.<br><br><span class="reflection-sub-title">Reflection on the X-factor</span>During the past semester, different aspects of the X-factor were clearly reflected in both Work Placement Learning and other courses. An important aspect was passion and motivation. While working on POKR, I was highly motivated during the creation of the branding, wireframes, and UI designs. Designing the mascot &ldquo;Chip the Fox&rdquo; especially gave me the opportunity to work creatively and further develop my passion for design.<br><br>Another important aspect was entrepreneurial and innovative thinking. Together with my team, we searched for creative solutions to make the application user-friendly and accessible for SMEs. During brainstorming sessions and feedback moments, we learned to think critically about solving problems and improving our ideas.<br><br>Collaboration and networking also played a major role throughout the semester. During Work Placement Learning, I worked closely together with other designers and learned how to take different opinions and feedback into account. This collaboration taught me the importance of communication and good task distribution within a project team.<br><br>Finally, international and intercultural awareness was also present throughout the semester, mainly because we frequently worked with English documentation, presentations, and design terminology. This helped me improve my professional communication skills in English and gave me a better understanding of international design standards and workflows.',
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
      interestText: 'Ik heb een sterke interesse in anime en manga, evenals digitale media en creatief verhalen vertellen. Attack on Titan is mijn favoriete anime en manga ooit. Ik word geïnspireerd door visuele stijlen, wereldopbouw en karakterontwerp.',
      freeTimeLabel: 'Vrije Tijd',
      freeTimeText: 'In mijn vrije tijd kijk ik graag anime, lees ik manga en game ik. Rainbow Six Siege is mijn favoriete game ooit. Deze activiteiten helpen me ontspannen en inspireren ook mijn creativiteit en designwerk.',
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
      caseDescriptionText: 'POKR is een doelbeheersapp ontworpen voor kleine en middelgrote bedrijven (mkb). De app helpt teams om doelstellingen op een eenvoudige en georganiseerde manier te stellen, bij te houden en te bereiken.<br><br>De focus van POKR lag op het creëren van een platform dat toegankelijk en gebruiksvriendelijk aanvoelt, terwijl het toch een professionele uitstraling behoudt. Als ondersteuning voor deze identiteit hebben we &ldquo;Chip de Vos&rdquo; ontworpen als mascotte van de app. Chip voegt een speelse en herkenbare persoonlijkheid toe die intelligentie, flexibiliteit en groei uitstraalt.<br><br>Met zijn strakke en minimalistische design combineert POKR professionaliteit met een toegankelijkere en gebruiksvriendelijkere ervaring voor bedrijven.<br><br>Tijdens het ontwerpproces lag de nadruk sterk op toegankelijkheid, duidelijkheid en consistentie binnen de applicatie. We wilden dat gebruikers door het platform konden navigeren zonder overweldigd te raken door ingewikkelde interfaces of onnodige functies. Onderzoek speelde een belangrijke rol bij het begrijpen hoe mkb-bedrijven hun doelen beheren en hoe we dat proces via design konden vereenvoudigen.<br><br>Het project omvatte ook het ontwikkelen van een complete visuele identiteit voor de app, inclusief brandingelementen, kleurkeuzes, typografie en interface-componenten. Door functionaliteit te combineren met een meer menselijke en speelse aanpak, creëert POKR een ervaring die zowel productief als prettig is voor zijn gebruikers.',
      myContribution: 'MIJN BIJDRAGE',
      myContributionText: 'Als een van de drie designers die aan POKR werkten, heb ik bijgedragen aan meerdere fases van het projectontwikkelingsproces. Mijn rol omvatte het uitvoeren van onderzoek, het ontwikkelen van wireframes en het maken van visuele ontwerpen voor de applicatie.<br><br>Ik heb ook gewerkt aan de branding van het project, waaronder de visuele identiteit, het logoontwerp en andere creatieve elementen die hebben bijgedragen aan de algehele look en feel van POKR. Gedurende het hele project werkten we nauw samen om ervoor te zorgen dat de app zowel professioneel als gebruiksvriendelijk bleef, met behoud van een speelse en toegankelijke identiteit.<br><br>Naast het ontwerpwerk nam ik deel aan brainstormsessies en discussies over gebruikerservaring en functionaliteit. Als team verkenden we verschillende concepten en testten we ideeën om te bepalen welke ontwerpen het beste aansloten bij de doelen van het project. Dit proces hielp ons een consistente en duidelijke gebruikersreis door de applicatie te creëren.<br><br>Werken aan POKR stelde me in staat mijn vaardigheden in UI/UX design, teamwork en creatief probleemoplossen te versterken. Het gaf me ook meer ervaring in het vertalen van onderzoek en ideeën naar visuele oplossingen die zowel de gebruiker als de identiteit van het merk ondersteunen.',
      whatILearned: 'WAT IK GELEERD HEB',
      whatILearnedText: 'Werken aan POKR heeft me geleerd hoe belangrijk samenwerking en communicatie zijn binnen een designteam. Doordat we gedurende het hele project nauw samengewerkt hebben, heb ik geleerd hoe ik ideeën kan combineren, feedback kan geven en ontvangen, en ontwerpbeslissingen als groep kan nemen.<br><br>Ik heb ook mijn vaardigheden verbeterd op het gebied van onderzoek, wireframing, branding en UI/UX design. Door het proces van het ontwikkelen van een professionele maar speelse applicatie heb ik een beter begrip gekregen van hoe visuele identiteit en gebruikerservaring samenwerken om een sterk en consistent product te creëren.<br><br>Over het geheel genomen heeft het project me geholpen om zowel creatief als professioneel te groeien als designer.',
      finalResult: 'EINDRESULTAAT',
      finalResultText: 'The final outcome of the POKR project included a complete and polished design solution for the application. Throughout the project, we developed a professional and user-friendly platform focused on helping SMEs manage their goals in a simple and engaging way.',
      endReflection: 'EINDREFLECTIE',
      endReflectionText: '<span class="reflection-sub-title">AIM Reflectie</span>Tijdens Werkplekleren 2 heb ik samen met mijn team gewerkt aan POKR, een applicatie ontworpen voor kleine en middelgrote bedrijven om teams te helpen hun doelen te beheren en bij te houden. Binnen dit project heb ik bijgedragen aan onderzoek, wireframes, branding en het definitieve interface-ontwerp. Deze ervaring gaf me de mogelijkheid om mijn creatieve vaardigheden verder te ontwikkelen en tegelijkertijd ervaring op te doen in professioneel teamwork binnen een designomgeving.<br><br>Een van de meest positieve aspecten van Werkplekleren 2 was het samenwerken met andere designers om samen één eindproduct te maken. Ik genoot van het uitwisselen van ideeën, het geven van feedback en het vinden van oplossingen als team. Een van de leukste onderdelen van het project was het ontwikkelen van de branding en het ontwerpen van &ldquo;Chip de Vos&rdquo; als mascotte van de applicatie. Het was motiverend om te zien hoe het project stap voor stap groeide van vroege schetsen en wireframes naar een compleet en afgewerkt ontwerp.<br><br>Natuurlijk waren er ook uitdagende momenten tijdens het project. Soms was het moeilijk om ontwerpbeslissingen te nemen waar iedereen het mee eens was, of om alle ideeën visueel consistent te houden binnen één stijl. Daarnaast was het niet altijd gemakkelijk om de juiste balans te vinden tussen een speelse uitstraling en een professionele interface. Via feedbacksessies en teamdiscussies leerde ik beter omgaan met kritiek en kritischer nadenken over waarom bepaalde ontwerpkeuzes wel of niet werken.<br><br>Via Werkplekleren 2 heb ik veel nieuwe inzichten opgedaan in het volledige ontwerpproces. Ik leerde hoe belangrijk onderzoek en bruikbaarheid zijn binnen UI/UX design en hoe branding de identiteit van een product sterk beïnvloedt. Ik realiseerde me ook dat communicatie en teamwork net zo belangrijk zijn als technische en creatieve vaardigheden. Dit zijn waardevolle lessen die ik zeker meeneem naar toekomstige projecten en de volgende periode van werkplekleren.<br><br>Een van mijn persoonlijke prestaties tijdens dit project was het krijgen van meer vertrouwen in mijn eigen ontwerpbeslissingen en creatieve ideeën. Ik ben trots op de bijdrage die ik heb geleverd aan de visuele identiteit van POKR en op hoe ons team erin geslaagd is samen een sterk eindresultaat te creëren. Werkplekleren 2 hielp me niet alleen mijn vaardigheden als designer te verbeteren, maar gaf me ook een beter begrip van hoe een professioneel ontwerpproces in de praktijk werkt.<br><br><span class="reflection-sub-title">Wat ik meeneem naar het volgende werkplekleren</span><br>Kernkwadrant 1<br>Kernkwaliteit: Creativiteit<br>Valkuil: Te veel focussen op details<br>Uitdaging: Efficiënter leren werken en sneller beslissingen nemen<br>Allergie: Rommelig of inconsistent werk<br><br>Tijdens Werkplekleren kon ik mijn creativiteit sterk inzetten bij het ontwerpen van interfaces, branding en visuele elementen voor POKR. Toch merkte ik dat ik soms te veel tijd besteedde aan het perfectioneren van kleine details, waardoor bepaalde taken langer duurden dan nodig. Daarom wil ik mijn vermogen verbeteren om sneller beslissingen te nemen en efficiënter te werken zonder in kwaliteit te verliezen. Ik realiseerde me ook dat ik een sterke afkeer heb van inconsistent of slecht doordacht ontwerp, omdat ik een duidelijke en afgewerkte gebruikerservaring waardeer. Om verder te groeien op dit gebied, wil ik mijn plannings- en prioriteringsvaardigheden tijdens het ontwerpproces verbeteren.<br><br>Kernkwadrant 2<br>Kernkwaliteit: Samenwerking<br>Valkuil: Te voorzichtig zijn bij het delen van eigen ideeën<br>Uitdaging: Zelfverzekerder communiceren binnen een team<br>Allergie: Slechte communicatie of gebrek aan feedback<br><br>Tijdens het project leerde ik hoe belangrijk teamwork en communicatie zijn binnen het ontwerpproces. Ik genoot van de samenwerking met mijn teamleden en het bijdragen aan groepsbeslissingen en brainstormsessies. Tegelijkertijd merkte ik dat ik soms te voorzichtig ben bij het uiten van mijn ideeën. Daarom wil ik in toekomstige projecten zelfverzekerder worden in het delen van mijn mening en actiever deelnemen aan groepsdiscussies. Goede communicatie en constructieve feedback zijn voor mij erg belangrijk, omdat ze helpen sterkere eindresultaten te creëren. In de toekomst wil ik mijn samenwerkings-, presentatie- en professionele communicatievaardigheden verder verbeteren.<br><br><span class="reflection-sub-title">Reflectie op de X-factor</span>Tijdens het afgelopen semester kwamen verschillende aspecten van de X-factor duidelijk naar voren in zowel Werkplekleren als andere vakken. Een belangrijk aspect was passie en motivatie. Tijdens het werken aan POKR was ik sterk gemotiveerd bij het maken van de branding, wireframes en UI-ontwerpen. Het ontwerpen van de mascotte &ldquo;Chip de Vos&rdquo; gaf me in het bijzonder de mogelijkheid om creatief te werken en mijn passie voor design verder te ontwikkelen.<br><br>Een ander belangrijk aspect was ondernemend en innovatief denken. Samen met mijn team zochten we naar creatieve oplossingen om de applicatie gebruiksvriendelijk en toegankelijk te maken voor mkb-bedrijven. Tijdens brainstormsessies en feedbackmomenten leerden we kritisch na te denken over het oplossen van problemen en het verbeteren van onze ideeën.<br><br>Samenwerking en netwerken speelden ook een grote rol gedurende het semester. Tijdens Werkplekleren werkte ik nauw samen met andere designers en leerde ik hoe ik rekening moest houden met verschillende meningen en feedback. Deze samenwerking leerde me het belang van communicatie en een goede taakverdeling binnen een projectteam.<br><br>Tot slot was internationale en interculturele bewustwording ook aanwezig gedurende het semester, voornamelijk omdat we regelmatig werkten met Engelstalige documentatie, presentaties en designterminologie. Dit hielp me mijn professionele communicatievaardigheden in het Engels te verbeteren en gaf me een beter begrip van internationale designstandaarden en werkprocessen.',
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
  const interval = parseInt(imageDiv.dataset.interval, 10) || 2000;
  let current = 0;
  setInterval(() => {
    current = (current + 1) % imgs.length;
    track.style.transform = `translateX(-${current * 100}%)`;
  }, interval);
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