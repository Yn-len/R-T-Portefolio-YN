/* Bascule FR / EN — le français est écrit directement dans le HTML (langue par défaut).
   Ici, seul l'anglais est stocké. Pour traduire un nouvel élément :
   1) ajoute data-i18n="ma_cle" sur l'élément (texte français dedans)
   2) ajoute ma_cle: `...` dans l'objet EN ci-dessous.
   Pour un attribut (aria-label, alt, content...) : data-i18n-attr="aria-label:ma_cle" */
(function () {
  "use strict";

  var EN = {
    meta_desc: `Portfolio of Nissam Yainssa, a Networks and Telecommunications student interested in networks, systems and cybersecurity.`,
    brand_aria: `Back to home`,
    menu_aria: `Open menu`,
    nav_aria: `Main navigation`,
    lang_aria: `Switch the site to French`,
    nav_home: `HOME`,
    nav_about: `ABOUT`,
    nav_career: `CAREER`,
    nav_projects: `PROJECTS`,
    nav_skills: `SKILLS`,
    nav_contact: `CONTACT<span>↗</span>`,

    eyebrow: `<span class="status-dot"></span> PERSONAL PORTFOLIO <span class="eyebrow-line"></span> 2026`,
    hero_kicker: `Student in Networks &amp; Telecommunications`,
    hero_desc: `I am building my foundations in computer science, networks and systems with one goal: to move towards cybersecurity.`,
    btn_profile: `Discover my profile <span>↘</span>`,
    btn_cv: `My CV<span>↗</span>`,
    map_aria: `Stylized map linking Mayotte to Béziers`,
    art_top: `NETWORKS · SYSTEMS · SECURITY`,
    svg_aria: `Route from Mayotte to Béziers, about 7,500 kilometres`,
    map_equator: `EQUATOR`,
    map_distance: `≈ 7,500 KM`,
    scroll: `<span></span> SCROLL`,

    about_index: `01 / ABOUT`,
    about_title: `Acquire.<br><span>Build knowledge.</span> Progress.`,
    portrait_alt: `Portrait of Nissam Yainssa`,
    portrait_caption: `STUDENT · IUT BÉZIERS`,
    about_lead: `I am a first-year student in the three-year Networks and Telecommunications technical degree (BUT) at the University Institute of Technology of Béziers.`,
    about_p1: `After studying applied arts in high school, I chose to switch to computer science. This transition allowed me to discover a field in which I want to learn, practice, and continuously improve.`,
    about_p2: `I am particularly interested in networks, Linux, systems, and programming. Ultimately, I would like to move into cybersecurity, first building a solid technical foundation.`,
    fact1: `Learning by doing`,
    fact2: `Understand before automating`,
    fact3: `Progress step by step`,

    path_index: `02 / CAREER`,
    path_title: `A career with <span>steady progression</span>`,
    path_intro: `The steps that gradually led me towards careers in networking and cybersecurity.`,
    tl1_meta: `2026 — TODAY`,
    tl1_type: `CURRENT FORMATION`,
    tl1_title: `Networks and Telecommunications`,
    tl1_desc: `An introduction to networks, operating systems, programming, electronics, and the technical basics of telecommunications.`,
    tl2_meta: `EXPERIENCE`,
    tl2_type: `DISCOVERY INTERNSHIP`,
    tl2_sub: `Discovering the work involved in electrical installations`,
    tl2_desc: `First experience in the professional world: installing sockets, running cables and discovering electrical connections.`,
    tl3_type: `PREVIOUS FORMATION`,
    tl3_title: `Baccalaureate STD2A`,
    tl3_desc: `This journey has given me a sensitivity to design, an eye for detail, and a talent for finding visual solutions.`,

    projects_index: `03 / PROJECTS`,
    projects_title: `Documented <span>projects.</span>`,
    projects_intro: `For each project: what I had to do, what I did, with which tools, what proves it and what I take away from it.`,
    lbl_goal: `Goal`,
    lbl_role: `My role`,
    lbl_tools: `Tools`,
    lbl_proof: `Proof`,
    lbl_learned: `What I learned`,
    p1_title: `SAÉ 1.04: Presenting myself online`,
    p1_goal: `Present my background and skills online clearly, honestly showing what I master and what I am still learning.`,
    p1_role: `I created this portfolio and wrote its content, in French and in English.`,
    p1_tools: `HTML, CSS, JavaScript, VS Code, GitHub.`,
    p1_proof: `This website and my <a href="https://www.linkedin.com/in/nissam-yainssa-149417414/" target="_blank" rel="noopener">LinkedIn profile</a>.`,
    p1_learned: `Building a website from scratch, publishing it on GitHub and offering it in two languages.`,
    p2_title: `SAÉ 1.01: Raising awareness of IT hygiene and cybersecurity`,
    p2_goal: `Explain to employees with no networking background what cryptojacking is, how to spot it and how to protect themselves.`,
    p2_role: `Presentation given as a pair, entirely in English, playing a member of the IT department of an international company.`,
    p2_tools: `Canva, documentary research, ANSSI MOOC.`,
    p2_proof: `The slide deck of the presentation.`,
    p2_learned: `Making a technical threat understandable to a non-specialist audience and presenting orally in English.`,
    p3_title: `R103: Designing the AdopteUnRT.com network`,
    p3_goal: `Design a company network: addressing plan, DNS and web servers, VLANs and traffic filtering with ACLs.`,
    p3_role: `I built and configured the network model, from the addressing plan to the filtering rules.`,
    p3_tools: `Packet Tracer, Cisco router and switches, command line (CLI).`,
    p3_proof: `The Packet Tracer files of the lab.`,
    p3_learned: `Segmenting a network with VLANs, configuring router sub-interfaces and filtering traffic with ACLs.`,
    p4_title: `R107: Battleship in Python`,
    p4_goal: `Program a text-mode battleship game that can be played in the terminal.`,
    p4_role: `I wrote the program step by step: grid, display, coordinate conversion, shots, move counter and end of game.`,
    p4_tools: `Python, VS Code.`,
    p4_proof: `The bataille.py file.`,
    p4_learned: `Working with lists of lists, writing functions and loops, and splitting a program into testable steps.`,

    skills_index: `04 / SKILLS`,
    skills_title: `Foundations that I <span>reinforce.</span>`,
    skills_intro: `I prefer to honestly present what I know and what I am still learning.`,
    s1_title: `Web Development`,
    s1_text: `HTML, CSS and first steps in JavaScript.`,
    s2_title: `Programming`,
    s2_text: `Python and programming logic. Gradually going deeper.`,
    s3_title: `Systems`,
    s3_text: `Discovering Linux, the terminal and essential commands.`,
    s4_title: `Networking`,
    s4_text: `Addressing, protocols and how network infrastructures work.`,
    s5_title: `Technical Environment`,
    s5_text: `VS Code, configuration and exploring PC components.`,
    s6_title: `Cybersecurity`,
    s6_text: `A field I want to dive deeper into once I have consolidated my foundations in networking and systems.`,
    tag_learning: `LEARNING`,
    tag_training: `IN TRAINING`,
    tag_personal: `PERSONAL PRACTICE`,
    tag_goal: `GOAL`,

    contact_index: `05 / CONTACT`,
    contact_title: `Let's talk<br><span>whenever you like.</span>`,
    contact_text: `To discuss a career, training or an opportunity, you can contact me here.`,
    btn_cv2: `View my CV <span>↗</span>`,
    back_top: `BACK TO THE TOP ↑`
  };

  var textNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var attrNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-attr]"));
  var button = document.getElementById("lang-toggle");

  // On mémorise le français d'origine (écrit dans le HTML)
  textNodes.forEach(function (el) {
    el._fr = el.innerHTML;
  });
  attrNodes.forEach(function (el) {
    el._frAttrs = {};
    el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
      var attr = pair.split(":")[0].trim();
      el._frAttrs[attr] = el.getAttribute(attr);
    });
  });

  function setLang(lang) {
    if (lang !== "en") lang = "fr";
    document.documentElement.lang = lang;

    textNodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (lang === "en" && EN[key] !== undefined) {
        el.innerHTML = EN[key];
      } else {
        el.innerHTML = el._fr;
      }
    });

    attrNodes.forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var attr = parts[0].trim();
        var key = parts[1].trim();
        if (lang === "en" && EN[key] !== undefined) {
          el.setAttribute(attr, EN[key]);
        } else {
          el.setAttribute(attr, el._frAttrs[attr]);
        }
      });
    });

    if (button) button.textContent = lang === "fr" ? "EN" : "FR";
  }

  // Toujours en français à l'ouverture de la page
  setLang("fr");

  if (button) {
    button.addEventListener("click", function () {
      setLang(document.documentElement.lang === "fr" ? "en" : "fr");
    });
  }
})();
