
(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Language: ITA / ENG ---------- */
  var currentLang = "en";
  /* English overrides for the few strings that ship in Italian in the markup
     (the Europass CV download labels); everything else keeps its markup text. */
  var enOverrides = {
    cvVerb: "Download",
    cvDownload: "Download the Europass CV in Italian (PDF)",
    cvFooter: "Europass CV in Italian (PDF)"
  };
  var itText = {
    navLabel: "Principale",
    navAbout: "Chi sono",
    navProjects: "Progetti",
    navSkills: "Competenze",
    navEducation: "Istruzione",
    navContact: "Contatti",
    cvShort: "Scarica il CV",
    cvVerb: "Scarica il",
    cvDownload: "Scarica il CV Europass in italiano (PDF)",
    cvFooter: "CV Europass in italiano (PDF)",
    bergamoItaly: "Bergamo, Italia",
    avail: "Disponibile per un tirocinio junior retribuito o un lavoro vicino a Bergamo",
    heroLoc: "ADDIS ABEBA 2024–2026 → BERGAMO, ITALIA 2026/2027",
    rolePrefix: "Sono un",
    roleSuffix: "e costruisco cose che funzionano.",
    heroSub: "Studente etiope ITS in <strong>Impianti Civili e Industriali</strong>: ho studiato ad Addis Abeba dal 2024 al 2026 e ora continuo quel percorso a Bergamo, in Italia, nel 2026/2027 — con focus su sviluppo software, sviluppo web e programmazione Arduino, dalle web app sulla disponibilità di carburante ai semafori che cambiano davvero colore. Voglio lavorare e imparare anche in intelligenza artificiale, automazione, elettronica, robotica, sicurezza informatica e innovazione digitale.",
    seeProjects: "Guarda i miei progetti ↓",
    europassAlt: "Logo Europass",
    portraitAlt: "Ritratto di Mezmure Dawit",
    quickFactsLabel: "Informazioni rapide",
    quickFacts: "In breve",
    addisEthiopia: "Addis Abeba, Etiopia",
    courseLabel: "Corso",
    basedIn: "Vivo a",
    languagesLabel: "Lingue",
    languagesList: "Amarico · Inglese · Italiano",
    scrollHint: "Scorri per esplorare",
    printing3d: "Stampa 3D <b>✦</b>",
    aboutAlt: "Mezmure Dawit che sorride all’aperto",
    hiMez: "Ciao, sono Mez.",
    stat1: "Progetti di team realizzati — una web app e un sistema embedded",
    stat2num: "4<em> </em>persone",
    stat2: "Team guidato nel sistema semaforico con Arduino",
    stat3: "Lingue — amarico, inglese e italiano",
    stat4: "Iniziato ad Addis Abeba, in Etiopia — continua a Bergamo nel 2026/2027",
    projectsIndex: "01 — PROGETTI",
    projectsTitle: "Lavori<br>selezionati<em>.</em>",
    projectsIntro: "Tre progetti, tre mondi diversi: un’applicazione web che si apre nel browser, un sistema fisico che si guarda cambiare colore e questo stesso sito web.",
    filVisualLabel: "Illustrazione dell’interfaccia dell’applicazione web FIL per la disponibilità di carburante",
    filUrl: "fil — disponibilità carburante",
    filSub: "Disponibilità di carburante, a colpo d’occhio.",
    fuel1Title: "Disponibilità nelle stazioni",
    fuel1Sub: "Panoramica dei livelli in tempo reale",
    fuel2Title: "Livelli di carburante",
    fuel2Sub: "Controllati prima di partire",
    fuel3Title: "Pianifica la sosta",
    fuel3Sub: "Niente viaggi a vuoto",
    filKicker: "Applicazione web · Creatore dell’idea",
    filTitle: "FIL — Applicazione web per la disponibilità di carburante",
    filDesc: "La mia idea, realizzata come progetto di team nel 2026: una soluzione digitale per monitorare in tempo reale la disponibilità di carburante in Etiopia, così un viaggio alla stazione non finisce mai davanti a una pompa vuota. Realizzata con HTML e CSS.",
    filRoleTitle: "Il mio ruolo — creatore dell’idea",
    filRoleDesc: "Ho ideato il progetto, coordinato il team di studenti per la progettazione e la presentazione formale presso ITS Academy e implementato le interfacce utente fondamentali che rendono le informazioni facili da raggiungere.",
    tagOwner: "Creatore dell’idea",
    tagCoordination: "Coordinamento del team",
    tlVisualLabel: "Illustrazione del sistema semaforico con Arduino che cicla tra rosso, giallo e verde",
    tlCodeComment: "// logica del semaforo",
    tlKicker: "Sistema embedded",
    tlTitle: "Sistema semaforico con Arduino",
    tlDesc: "Un sistema semaforico funzionante realizzato con Arduino — cicli di luci temporizzati, cablati e programmati da zero. Le luci qui accanto eseguono la stessa sequenza rosso → giallo → verde.",
    myRole: "Il mio ruolo",
    tlRoleDesc: "Leader di un team di quattro persone — organizzazione del lavoro e integrazione del sistema.",
    tagTeamLeader: "Leader del team",
    siteVisualLabel: "Illustrazione di questo sito portfolio nel browser, con il selettore di lingua ITA ed ENG",
    siteUrl: "mezmure dawit — portfolio",
    siteLine: "Sono uno <b>sviluppatore web</b> e costruisco cose che funzionano — in italiano e in inglese.",
    siteChipCv: "CV Europass ↓",
    siteKicker: "Sito personale · Lo stai guardando",
    siteTitle: "Questo sito portfolio",
    siteDesc: "Questo sito è il mio portfolio: un unico link da condividere per mostrare chi sono, cosa ho costruito, dove sto imparando e dove voglio crescere — con il mio CV Europass pronto da scaricare in italiano.",
    siteToolsTitle: "Cosa uso qui",
    siteToolsDesc: "HTML5 per la struttura, CSS3 per layout, colori e animazioni su telefono e computer, e JavaScript per il cambio di lingua ITA / ENG, il ruolo che ruota, il semaforo e gli effetti allo scorrimento.",
    tagResponsive: "Responsive",
    skillsIndex: "02 — COMPETENZE",
    skillsTitle: "Competenze e<br>campi<em>.</em>",
    skillsIntro: "Sei campi, uno accanto all’altro: gli strumenti che uso oggi e la direzione in cui sto crescendo in ciascuno.",
    skillField1Desc: "Imparo come i sistemi intelligenti apprendono dai dati e supportano decisioni utili.",
    skillPython: "Python <span>script</span>",
    skillDataLogic: "Dati e logica <span>apprendimento</span>",
    skillField2Desc: "Imparo come i sistemi rilevano, decidono e agiscono da soli in sicurezza.",
    skillArduinoControl: "Arduino <span>controllo</span>",
    skillField3Desc: "Capisco circuiti, componenti e segnali dentro l’hardware con cui costruisco.",
    skillArduinoBoards: "Schede Arduino <span>hardware</span>",
    skillCircuits: "Circuiti <span>segnali</span>",
    skillField4Desc: "Unisco codice, elettronica e meccanica in macchine che si muovono.",
    skillAutocad: "AutoCAD <span>disegno</span>",
    skill3d: "Stampa 3D <span>prototipazione</span>",
    skillField5Desc: "Imparo come proteggere sistemi connessi e dati, partendo dalle reti.",
    skillCisco: "Cisco Packet Tracer <span>reti</span>",
    skillNetworks: "Reti <span>basi</span>",
    skillField6Desc: "Trasformo le idee in soluzioni digitali utili ed esperienze web per le persone.",
    skillHtmlCss: "HTML5 e CSS3 <span>web</span>",
    skillWebDev: "Sviluppo web <span>front-end</span>",
    softTitle: "Competenze trasversali<em>.</em>",
    softDesc: "Imparo meglio attraverso l’applicazione pratica e il lavoro di squadra. Attraverso i miei studi e i progetti accademici ho sviluppato solide capacità comunicative e di problem solving — sono motivato, affidabile e sempre alla ricerca di nuove sfide tecniche.",
    soft1Title: "Lavoro di squadra e collaborazione",
    soft1Desc: "Lavorare e costruire insieme, in classe e nei progetti",
    soft2Title: "Comunicazione",
    soft2Desc: "Comunicazione chiara, anche nella presentazione dei progetti",
    soft3Title: "Problem solving",
    soft3Desc: "Trovare soluzioni pratiche a problemi tecnici",
    soft4Title: "Leadership e coordinamento del team",
    soft4Desc: "Ho guidato un team di quattro persone e coordinato il team del progetto FIL",
    soft5Title: "Motivazione e affidabilità",
    soft5Desc: "Motivato, affidabile e costante nel lavoro",
    soft6Title: "Apprendimento pratico",
    soft6Desc: "Imparare applicando — costruire, testare, migliorare",
    growthTitle: "Campi che voglio padroneggiare.",
    growthDesc: "Voglio lavorare e continuare a imparare in questi campi — e padroneggiarli. È la direzione in cui voglio crescere.",
    fieldToolsLabel: "Da cosa parto",
    growth1Title: "Intelligenza Artificiale",
    growth1Desc: "Voglio imparare come i sistemi intelligenti imparano dai dati e li trasformano in decisioni utili per le persone. Python è il mio punto di partenza: il linguaggio che già uso per costruire la logica passo dopo passo.",
    growth1Tools: "Python · logica · dati",
    growth1Alt: "Ingegnere che studia un modello di machine learning e codice su un monitor",
    growth2Title: "Automazione",
    growth2Desc: "Voglio costruire sistemi che rilevano cosa sta succedendo, decidono e agiscono da soli — in modo sicuro e preciso. Il mio semaforo con Arduino è stato un primo passo: tempi e controllo che lavorano insieme.",
    growth2Tools: "Arduino · C++ · sensori",
    growth2Alt: "Sensore e braccio robotico su una linea di produzione automatizzata",
    growth3Title: "Elettronica",
    growth3Desc: "Voglio capire l’hardware dall’interno — circuiti, componenti e segnali — non solo il codice che ci gira sopra. Lavorare con le schede Arduino mi sta insegnando come il software incontra il mondo fisico.",
    growth3Tools: "Schede Arduino · circuiti",
    growth3Alt: "Saldatore al lavoro su una scheda elettronica verde",
    growth4Title: "Robotica",
    growth4Desc: "La robotica è dove codice, elettronica e meccanica si muovono insieme, e voglio imparare a unirli tutti e tre in un’unica macchina. Arduino, AutoCAD e la stampa 3D mi danno gli strumenti per prototipare e testare le idee.",
    growth4Tools: "Arduino · AutoCAD · stampa 3D",
    growth4Alt: "Studenti che costruiscono e testano insieme un piccolo robot",
    growth5Title: "Sicurezza informatica",
    growth5Desc: "Man mano che tutto si connette, proteggere sistemi e dati conta ogni giorno di più, e voglio imparare a farlo bene. Cresco dalle reti, che pratico con Cisco Packet Tracer.",
    growth5Tools: "Cisco Packet Tracer · reti",
    growth5Alt: "Centro operativo di sicurezza con una parete di schermi di monitoraggio",
    growth6Title: "Innovazione Digitale",
    growth6Desc: "Voglio trasformare le idee in soluzioni digitali utili per le persone reali — come FIL affronta la disponibilità di carburante e questo sito presenta il mio lavoro. HTML, CSS e JavaScript sono gli strumenti che uso per costruirle e condividerle.",
    growth6Tools: "HTML · CSS · JavaScript",
    growth6Alt: "Sviluppatore che costruisce un sito web su un portatile, con il codice sullo schermo dietro",
    eduIndex: "03 — ISTRUZIONE",
    eduTitle: "Dove sto<br>imparando<em>.</em>",
    eduIntro: "Iniziato ad Addis Abeba, in Etiopia, e ora continuo a Bergamo, in Italia — parlando tre lingue lungo il percorso.",
    eduWhen: "ADDIS ABEBA → BERGAMO",
    itsAlt: "Logo Nuove Tecnologie della Vita — ITS Academy",
    eduCourse: "Il mio percorso di studi, dall’Etiopia all’Italia",
    eduStep1Desc: "Dove ho iniziato il percorso di Impianti Civili e Industriali, con focus su fondamenti di sviluppo software, AutoCAD e programmazione Arduino.",
    eduStep2Desc: "Continuo a Bergamo per completare il percorso iniziato in Etiopia.",
    eduStep3Desc: "Diploma di scuola superiore.",
    tagSoftwareDev: "Sviluppo software",
    tagArduinoProg: "Programmazione Arduino",
    langIntro: "A mio agio in tre lingue — utile in qualsiasi team.",
    langAmharic: "Amarico",
    langNative: "Madrelingua",
    langEnglish: "Inglese",
    langAdvanced: "Avanzato",
    langItalian: "Italiano",
    langIntermediate: "Intermedio · In miglioramento",
    langNote: "<em>In miglioramento</em> — il mio italiano è intermedio e sta migliorando attivamente mentre studio e vivo a Bergamo.",
    contactIndex: "04 — CONTATTI",
    contactTitle: "Costruiamo<br>qualcosa<em>.</em>",
    contactLead: "Cerco un tirocinio junior retribuito o un lavoro vicino a Bergamo dove continuare a costruire e imparare — nella programmazione e anche in intelligenza artificiale, automazione, elettronica, robotica, sicurezza informatica e innovazione digitale. Il modo più veloce per contattarmi è via email o telefono.",
    phoneLabel: "Telefono",
    locationLabel: "Sede",
    emailMe: "Scrivimi un’email",
    backToTop: "Torna su ↑"
  };
  var metaDescriptions = {
    en: "Mezmure Dawit — ITS student from Addis Ababa, continuing in Bergamo, building web and embedded systems and growing toward AI, automation, electronics, robotics, cybersecurity and digital innovation. Projects, skills, education and downloadable Europass CV in italiano.",
    it: "Mezmure Dawit — studente ITS da Addis Abeba, ora a Bergamo, che costruisce sistemi web ed embedded e cresce verso intelligenza artificiale, automazione, elettronica, robotica, sicurezza informatica e innovazione digitale. Progetti, competenze, istruzione e CV Europass scaricabile in italiano."
  };
  var rolesByLang = {
    en: ["web developer", "Arduino builder", "ITS student", "team leader"],
    it: ["sviluppatore web", "maker Arduino", "studente ITS", "leader di team"]
  };
  var statementByLang = {
    en: {
      text: "I build for the web and the physical world — clean interfaces in HTML & CSS, logic in Python, and hardware that responds with Arduino.",
      hot: { "web":1, "physical":1, "HTML":1, "CSS,":1, "Python,":1, "Arduino.":1 }
    },
    it: {
      text: "Costruisco per il web e per il mondo fisico — interfacce pulite in HTML e CSS, logica in Python e hardware che risponde con Arduino.",
      hot: { "web":1, "fisico":1, "HTML":1, "CSS,":1, "Python":1, "Arduino.":1 }
    }
  };

  /* Duplicate marquee content for a seamless loop (before collecting
     translatable elements, so the copy translates too). */
  var track = document.getElementById("marqueeTrack");
  track.innerHTML += track.innerHTML;

  /* Remember the markup (English) version of every translatable element. */
  var textEls = document.querySelectorAll("[data-i18n]");
  textEls.forEach(function(el){ el._enHtml = el.innerHTML; });
  var attrSpecs = [
    ["data-i18n-aria", "aria-label"],
    ["data-i18n-title", "title"],
    ["data-i18n-alt", "alt"]
  ];
  var attrEls = [];
  attrSpecs.forEach(function(spec){
    document.querySelectorAll("[" + spec[0] + "]").forEach(function(el){
      attrEls.push({ el: el, key: el.getAttribute(spec[0]), attr: spec[1], en: el.getAttribute(spec[1]) });
    });
  });

  var langButtons = document.querySelectorAll(".lang-toggle button[data-lang]");
  var roleEl = document.getElementById("roleSwap");
  var ri = 0;

  function applyLang(lang){
    currentLang = lang;
    document.documentElement.lang = lang;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", metaDescriptions[lang]);
    textEls.forEach(function(el){
      var key = el.getAttribute("data-i18n");
      el.innerHTML = lang === "it"
        ? (itText[key] !== undefined ? itText[key] : el._enHtml)
        : (enOverrides[key] !== undefined ? enOverrides[key] : el._enHtml);
    });
    attrEls.forEach(function(item){
      var value = lang === "it"
        ? (itText[item.key] !== undefined ? itText[item.key] : item.en)
        : (enOverrides[item.key] !== undefined ? enOverrides[item.key] : item.en);
      if (value !== null && value !== undefined) item.el.setAttribute(item.attr, value);
    });
    langButtons.forEach(function(btn){
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    roleEl.textContent = rolesByLang[lang][ri];
    buildStatement(lang);
    setMenu(document.body.classList.contains("menu-open"));
  }
  langButtons.forEach(function(btn){
    btn.addEventListener("click", function(){ applyLang(btn.getAttribute("data-lang")); });
  });

  /* Mobile menu */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");
  function setMenu(open){
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", currentLang === "it"
      ? (open ? "Chiudi il menu" : "Apri il menu")
      : (open ? "Close menu" : "Open menu"));
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", function(){
    setMenu(!document.body.classList.contains("menu-open"));
  });
  menu.querySelectorAll("a.big").forEach(function(a){
    a.addEventListener("click", function(){ setMenu(false); });
  });

  /* Rotating role word */
  if (!reduced) {
    setInterval(function(){
      ri = (ri + 1) % rolesByLang[currentLang].length;
      roleEl.textContent = rolesByLang[currentLang][ri];
      roleEl.classList.remove("swap");
      void roleEl.offsetWidth;
      roleEl.classList.add("swap");
    }, 2600);
  }

  /* Scroll reveals (also triggers meter / language bar fills) */
  var revealEls = document.querySelectorAll(".reveal, .project, .lang-card");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.16 });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  }

  /* Statement word-by-word lighting on scroll */
  var st = document.getElementById("statementText");
  var words = [];
  function escapeHtml(text){
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function buildStatement(lang){
    var data = statementByLang[lang];
    st.innerHTML = data.text.split(/\s+/).map(function(w){
      return '<span class="w' + (data.hot[w] ? " hot" : "") + '">' + escapeHtml(w) + "</span>";
    }).join(" ");
    words = st.querySelectorAll(".w");
    if (reduced) {
      words.forEach(function(w){ w.classList.add("lit"); });
    } else {
      lightWords();
    }
  }
  function lightWords(){
    var r = st.getBoundingClientRect();
    var vh = window.innerHeight || 800;
    var progress = (vh * 0.88 - r.top) / (r.height + vh * 0.35);
    progress = Math.max(0, Math.min(1, progress));
    var lit = Math.round(progress * words.length);
    words.forEach(function(w, i){ w.classList.toggle("lit", i < lit); });
  }
  if (!reduced) {
    var ticking = false;
    window.addEventListener("scroll", function(){
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(function(){ lightWords(); ticking = false; });
      }
    }, { passive: true });
  }

  /* Start in English; the ITA / ENG toggle switches the whole page. */
  applyLang("en");

  /* Traffic light cycle: green -> amber -> red */
  var lamps = {};
  document.querySelectorAll("[data-lamp]").forEach(function(el){
    lamps[el.getAttribute("data-lamp")] = el;
  });
  function setLamp(name){
    Object.keys(lamps).forEach(function(k){
      lamps[k].classList.toggle("on", k === name);
    });
  }
  var seq = [["green", 3200], ["amber", 1300], ["red", 3200]];
  var si = 0;
  setLamp("green");
  if (!reduced) {
    (function cycle(){
      setTimeout(function(){
        si = (si + 1) % seq.length;
        setLamp(seq[si][0]);
        cycle();
      }, seq[si][1]);
    })();
  }
})();