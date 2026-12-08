/* ==========================================================================
   ValidPlan – OLDALSZÖVEGEK (HU / EN / DE)
   A HTML-ben a data-i18n="kulcs.alkulcs" attribútum hivatkozik ide.
   Új szöveg: adj hozzá egy kulcsot mindhárom nyelvhez, majd a HTML elemre
   tedd rá a data-i18n="..." attribútumot.
   Kód módosítása nélkül a content-overrides.json is felülírhatja ezeket.
   ========================================================================== */
const translations = {
  hu: {
    meta: {
      title: "ValidPlan | Hídtervezés és építőipari mérnöki tervezés",
      description: "ValidPlan - modern építőipari tervezés, hídtervezés, statikai koncepciók és műszaki dokumentáció."
    },
    brand: { aria: "ValidPlan főoldal" },
    nav: {
      aria: "Fő navigáció",
      expertise: "Szakértelem",
      about: "Rólunk",
      building: "Magasépítés",
      bridges: "Hidak",
      references: "Referenciák",
      process: "Folyamat",
      contact: "Kapcsolat",
      cta: "Ajánlatkérés"
    },
    lang: { aria: "Nyelvválasztó" },
    menu: { open: "Menü megnyitása" },
    hero: {
      eyebrow: "Építőipari és hídtervezési mérnökiroda",
      copy: "Precíz, átlátható és kivitelezhető tervek hidakhoz, műtárgyakhoz és összetett építőipari projektekhez.",
      primary: "Projekt indítása",
      secondary: "Tervezési területek",
      proofAria: "Tervezési alapelvek",
      proof1: "Eurocode szemlélet",
      proof2: "Kivitelezhető részletek",
      proof3: "Átlátható dokumentáció"
    },
    intro: {
      caption: "hídtervező mérnökiroda"
    },
    bridge: {
      aria: "Kirajzolódó blueprint tervrajz",
      header: "TERVRAJZ",
      axis: "tervezési tengely",
      note: "ív + pályalemez csomópont"
    },
    reference: {
      latestKicker: "Legutóbbi referencia",
      latestStatus: "Aktuális referencia",
      latestTitle: "2B117 hídépítési tervlap",
      latestMeta: "Általános terv és metszeti részletek",
      latestSpec1: "hossz- és keresztmetszet",
      latestSpec2: "PDF tervlap"
    },
    stats: {
      one: "Koncepció és előtervezés",
      two: "Statikai és kiviteli terv",
      three: "Műszaki támogatás a kivitelezésig"
    },
    page: {
      expertiseLead: "A ValidPlan a szerkezeti logikát, a részletek kivitelezhetőségét és a tiszta dokumentációt egyetlen tervezési rendszerként kezeli.",
      aboutLead: "A ValidPlan Kft. a közúti hidak, mérnöki műtárgyak és építési szerkezetek tervdokumentációját készíti átlátható, kivitelezhető mérnöki logikával.",
      buildingLead: "A magasépítési oldal a tartószerkezeti gondolkodást, a dokumentált döntéseket és a kivitelezhető részleteket helyezi középpontba.",
      bridgesLead: "A hídoldal külön mutatja meg, milyen szerkezeti helyzetekre készülhet koncepció, statika és kivitelezhető részletterv.",
      processLead: "A folyamatoldal a projekt döntési pontjait választja szét, hogy az igényfelméréstől a részlettervig követhető legyen a mérnöki út.",
      contactLead: "Írj röviden a helyszínről, a szerkezetről vagy a tervezési fázisról, és a ValidPlan innen építi tovább a műszaki irányt."
    },
    about: {
      eyebrow: "Rólunk",
      title: "ValidPlan Kft. - mérnöki létesítmények tervezése",
      profileAlt: "Bodor Dániel, a ValidPlan Kft. tulajdonosa és ügyvezetője",
      profileEyebrow: "Céges profil",
      profileTitle: "ValidPlan Kft. - mérnöki létesítmények tervezése",
      profileCopy: "A ValidPlan Kft. 2022 júliusában jött létre. Tulajdonosa és ügyvezetője Bodor Dániel okleveles építőmérnök. A cég közúti hidak komplett tervdokumentációjának elkészítésével foglalkozik tanulmánytervi, engedélyezési, kiviteli és megvalósulási tervfázisokban.",
      fact1: {
        label: "Profil",
        value: "Hidak, támfalak, mérnöki és magasépítési szerkezetek"
      },
      fact2: {
        label: "Módszer",
        value: "BIM-szemléletű munkafolyamatok és korszerű tervezőszoftverek"
      },
      fact3: {
        label: "Elérhetőség",
        value: "validplankft@gmail.com · +36 30 594 1881"
      },
      scopeEyebrow: "Céges profil",
      scopeTitle: "Tervfázistól a kivitelezhető dokumentációig",
      scope1: {
        title: "Közúti és kerékpáros hidak",
        copy: "Komplett tervdokumentáció tanulmánytervi, engedélyezési, kiviteli és megvalósulási tervfázisokban."
      },
      scope2: {
        title: "Mérnöki szerkezetek",
        copy: "Támfalak, meglévő hidak felújítása, magasépítési szerkezetek és kapcsolódó műtárgyak tervezése."
      },
      scope3: {
        title: "Közlekedési környezet",
        copy: "Kerékpárutak, alsóbbrendű közutak felújítási munkái és forgalomtechnikai tervezési feladatok."
      },
      referencesEyebrow: "Releváns referenciák",
      referencesTitle: "Kiemelt munkák a cégismertető alapján",
      reference1: "27. sz. főút, Szendrőládi Bódva-híd átépítése - kiviteli tervezés, 2022.",
      reference2: "Petőháza-Fertőd kerékpárút, 2 db kerékpáros műtárgy engedélyezési és kiviteli tervezése, 2022.",
      reference3: "Bokod-Oroszlány kerékpárút, 1 db kerékpáros műtárgy engedélyezési tervezése, 2022.",
      reference4: "Baja, Sportuszoda és élményfürdő gyalogos műtárgy kiviteli tervei, 2023.",
      reference5: "Miskolc, 3. sz. főút feletti híd átépítése - kiviteli tervezés, 2024."
    },
    building: {
      eyebrow: "Magasépítés",
      title: "Átlátható tartószerkezeti tervezés épületekhez",
      card1: {
        title: "Tartószerkezeti koncepció",
        copy: "Épületek szerkezeti rendszerének, raszterének, anyaghasználatának és megvalósíthatóságának összehangolása."
      },
      card2: {
        title: "Vasbeton és acél részletek",
        copy: "Csomópontok, vasalási elvek, acél kapcsolatok és kivitelezői döntések tiszta tervlapokra fordítva."
      },
      card3: {
        title: "Dokumentált ellenőrzés",
        copy: "Statikai logika, tervi követhetőség és egyeztethető dokumentáció engedélyezési vagy kiviteli szintig."
      }
    },
    expertise: {
      eyebrow: "Tervezési fókusz",
      title: "Hidakra hangolt mérnöki gondolkodás",
      card1: {
        title: "Hídtervezés",
        copy: "Gyalogos-, közúti és kisebb műtárgyhidak koncepciója, statikai rendszere és részlettervei."
      },
      card2: {
        title: "Szerkezeti tervezés",
        copy: "Vasbeton, acél és kompozit szerkezetek átgondolt, ellenőrizhető műszaki megoldásokkal."
      },
      card3: {
        title: "Dokumentáció",
        copy: "Engedélyezési és kiviteli tervcsomagok, részletrajzok, mennyiségi és műszaki egyeztetések."
      }
    },
    bridges: {
      eyebrow: "Hídstruktúrák",
      title: "A forma a teherúttal kezdődik",
      diagram: {
        kicker: "Terhelés -> szerkezet -> részlet",
        title: "A híd logikája láthatóvá válik"
      },
      type1: {
        meta: "Gyalogos hidak",
        title: "Könnyű, elegáns szerkezetek",
        copy: "Karcsú acél vagy vasbeton megoldások, ahol az arány, a rezgés és a részletképzés együtt számít."
      },
      type2: {
        meta: "Közúti műtárgyak",
        title: "Üzembiztos pályaszerkezetek",
        copy: "Tartós pályalemezek, alépítmények, saruk és dilatációk a kivitelezési realitásokhoz igazítva."
      },
      type3: {
        meta: "Felújítás és ellenőrzés",
        title: "Meglévő szerkezetek újragondolása",
        copy: "Állapotfelméréshez illesztett megerősítési koncepciók, javítási részletek és tervszintű döntéstámogatás."
      }
    },
    references: {
      eyebrow: "Referencia munkák",
      title: "Valódi tervlapok, mérnöki részletekkel",
      lead: "Válogatás olyan tervrajzokból, ahol a szerkezeti gondolkodás, a részletezés és a kivitelezhetőség együtt jelenik meg.",
      openPdf: "PDF megnyitása",
      card1: {
        meta: "Legutóbbi referencia",
        title: "2B117 hídépítési tervlap",
        copy: "Általános terv, hossz- és keresztmetszeti részletek, műszaki megjegyzésekkel."
      },
      card2: {
        meta: "Rámpa szerkezet",
        title: "B06/B713 rámpa vasalási terv",
        copy: "Részletes vasalási elrendezések, nézetek, metszetek és tételes táblázatok."
      },
      card3: {
        meta: "Támasz részletek",
        title: "B18/B777 támasz vasalási terv",
        copy: "Támasz, fejgerenda, keresztmetszetek és átmérő-tömeg összesítések."
      }
    },
    process: {
      eyebrow: "Módszer",
      title: "Tiszta tervút a felméréstől a megvalósításig",
      flow: {
        kicker: "Tervezési pálya",
        title: "A döntések egymásra épülnek"
      },
      step1: {
        title: "Felmérés",
        copy: "Igények, helyszíni adottságok, terhelési feltételek és szabványos keretek pontosítása."
      },
      step2: {
        title: "Koncepció",
        copy: "Alternatív szerkezeti rendszerek, anyagválasztás és megvalósíthatósági szempontok összevetése."
      },
      step3: {
        title: "Részletterv",
        copy: "Számítások, csomópontok, rajzok és kivitelezői egyeztetések összehangolása."
      }
    },
    landingProcess: {
      eyebrow: "Folyamatábra",
      title: "A projekt lépései már az első egyeztetésnél láthatók",
      step1: "Kiindulási adatok",
      step2: "Szerkezeti koncepció",
      step3: "Számítás és modell",
      step4: "Kiviteli tervcsomag"
    },
    software: {
      eyebrow: "Szoftver háttér",
      title: "Mérnöki eszközök, amelyekben a tervek készülnek",
      bridgeTitle: "Hídépítő szoftverek",
      buildingTitle: "Magasépítő szoftverek",
      bridge1: "AxisVM és végeselemes modellezés",
      bridge2: "AutoCAD / Civil 3D tervlapok",
      bridge3: "IDEA StatiCa csomóponti ellenőrzések",
      bridge4: "Sofistik / hídstatikai munkafolyamatok",
      building1: "Revit és BIM-koordináció",
      building2: "Tekla Structures acél- és vasbeton részletek",
      building3: "FEM-Design tartószerkezeti modellek",
      building4: "Allplan / részletrajzi dokumentáció"
    },
    partners: {
      eyebrow: "Partnereink",
      title: "Együttműködések és projektkörnyezet",
      country: "Magyarország",
      placeholder1: "Generáltervező partner",
      placeholder2: "Kivitelezői egyeztetés",
      placeholder3: "Önkormányzati / beruházói kapcsolat"
    },
    showcase: {
      eyebrow: "Blueprint szemlélet",
      title: "Minden vonalnak oka van.",
      copy: "A ValidPlan látványos, de fegyelmezett tervezési folyamatot képvisel: a forma, a statika és a kivitelezhetőség ugyanabban a tervben találkozik."
    },
    panel: {
      row1: { label: "fesztáv" },
      row2: { label: "anyag", value: "acél / vasbeton" },
      row3: { label: "kimenet", value: "engedélyezési + kiviteli terv" },
      row4: { label: "ellenőrzés", value: "teherút + részlet + ütemezés" }
    },
    contact: {
      eyebrow: "Kapcsolat",
      title: "Lépj kapcsolatba a ValidPlannel.",
      briefEyebrow: "Projektindítás",
      briefTitle: "Küldj rövid műszaki kiindulást.",
      briefCopy: "A legjobb első üzenet tartalmazza a helyszínt, a szerkezet típusát, a tervezési fázist és a rendelkezésre álló alapadatokat.",
      mailLabel: "Közvetlen email",
      formTitle: "Kapcsolati űrlap",
      name: "Név",
      reason: "Ok / projekt rövid leírása",
      phone: "Telefon",
      email: "E-mail",
      pdf: "PDF opcionális",
      pdfHelp: "Tervekhez PDF-et is kiválaszthatsz; az email kliensben csatold majd a fájlt.",
      submit: "Email előkészítése",
      status: "Az üzenet előkészítve. Ha PDF-et választottál, csatold az emailhez küldés előtt.",
      card1: {
        title: "Helyszín és cél",
        copy: "Hol készül a szerkezet, milyen funkciót szolgál, és milyen döntés előtt áll a projekt?"
      },
      card2: {
        title: "Meglévő alapadatok",
        copy: "Geodézia, fotók, korábbi rajzok, geotechnika vagy hatósági elvárások segítik a pontos indulást."
      },
      card3: {
        title: "Tervezési fázis",
        copy: "Koncepció, engedélyezés, kiviteli terv vagy meglévő szerkezet felülvizsgálata."
      },
      output1: "válasz műszaki iránnyal",
      output2: "következő egyeztetési lépés"
    }
  },
  en: {
    meta: {
      title: "ValidPlan | Bridge and structural design",
      description: "ValidPlan - modern structural engineering, bridge design, structural concepts and technical documentation."
    },
    brand: { aria: "ValidPlan home" },
    nav: {
      aria: "Primary navigation",
      expertise: "Expertise",
      about: "About",
      building: "Building design",
      bridges: "Bridges",
      references: "References",
      process: "Process",
      contact: "Contact",
      cta: "Request proposal"
    },
    lang: { aria: "Language selector" },
    menu: { open: "Open menu" },
    hero: {
      eyebrow: "Civil engineering and bridge design studio",
      copy: "Precise, transparent and buildable plans for bridges, civil structures and complex construction projects.",
      primary: "Start a project",
      secondary: "Design fields",
      proofAria: "Design principles",
      proof1: "Eurocode mindset",
      proof2: "Buildable details",
      proof3: "Clear documentation"
    },
    intro: {
      caption: "bridge design studio"
    },
    bridge: {
      aria: "Animated blueprint plan illustration",
      header: "BLUEPRINT PLAN",
      axis: "design axis",
      note: "arch + deck node"
    },
    reference: {
      latestKicker: "Latest reference",
      latestStatus: "Current reference",
      latestTitle: "2B117 bridge construction drawing",
      latestMeta: "General plan and sectional details",
      latestSpec1: "longitudinal and cross section",
      latestSpec2: "PDF drawing sheet"
    },
    stats: {
      one: "Concept and preliminary design",
      two: "Structural and construction drawings",
      three: "Technical support through delivery"
    },
    page: {
      expertiseLead: "ValidPlan treats structural logic, buildable details and clear documentation as one connected design system.",
      aboutLead: "ValidPlan Kft. prepares bridge, civil-structure and building documentation with transparent, buildable engineering logic.",
      buildingLead: "The building design page focuses on structural thinking, documented decisions and details that remain buildable on site.",
      bridgesLead: "The bridge page separates the structural situations where concept design, calculations and buildable details can be developed.",
      processLead: "The process page clarifies the project decision points, making the engineering route traceable from survey to detailed design.",
      contactLead: "Send a short note about the site, the structure or the design stage, and ValidPlan will build the technical direction from there."
    },
    about: {
      eyebrow: "About",
      title: "ValidPlan Kft. - engineering structures and building design",
      profileAlt: "Bodor Daniel, owner and managing director of ValidPlan Kft.",
      profileEyebrow: "Company profile",
      profileTitle: "ValidPlan Kft. - engineering structures and building design",
      profileCopy: "ValidPlan Kft. was founded in July 2022. Its owner and managing director is Bodor Daniel, a certified civil engineer. The company prepares complete design documentation for road bridges across study, permit, construction and as-built design phases.",
      fact1: {
        label: "Profile",
        value: "Bridges, retaining walls, civil structures and building structures"
      },
      fact2: {
        label: "Method",
        value: "BIM-oriented workflows and modern design software"
      },
      fact3: {
        label: "Contact",
        value: "validplankft@gmail.com · +36 30 594 1881"
      },
      scopeEyebrow: "Company profile",
      scopeTitle: "From design phase to buildable documentation",
      scope1: {
        title: "Road and cycle bridges",
        copy: "Complete design documentation across study, permit, construction and as-built design phases."
      },
      scope2: {
        title: "Engineering structures",
        copy: "Design of retaining walls, existing bridge renovations, building structures and related civil works."
      },
      scope3: {
        title: "Transport environment",
        copy: "Cycle routes, lower-order road renovation works and traffic engineering design tasks."
      },
      referencesEyebrow: "Relevant references",
      referencesTitle: "Selected work based on the company profile",
      reference1: "Road 27, reconstruction of the Bódva bridge at Szendrőlád - construction design, 2022.",
      reference2: "Petőháza-Fertőd cycle route, permit and construction design of two cycling structures, 2022.",
      reference3: "Bokod-Oroszlány cycle route, permit design of one cycling structure, 2022.",
      reference4: "Baja, pedestrian structure designs for the sports pool and adventure bath, 2023.",
      reference5: "Miskolc, reconstruction of the bridge over Road 3 - construction design, 2024."
    },
    building: {
      eyebrow: "Building design",
      title: "Clear structural design for building projects",
      card1: {
        title: "Structural concept",
        copy: "Coordinating the structural system, grid, material strategy and buildability of building projects."
      },
      card2: {
        title: "Concrete and steel details",
        copy: "Nodes, reinforcement principles, steel connections and construction decisions translated into clear drawings."
      },
      card3: {
        title: "Documented review",
        copy: "Structural logic, traceable drawings and coordinated documentation up to permit or construction design level."
      }
    },
    expertise: {
      eyebrow: "Design focus",
      title: "Engineering thinking shaped around bridges",
      card1: {
        title: "Bridge design",
        copy: "Concepts, structural systems and details for pedestrian, road and smaller civil-structure bridges."
      },
      card2: {
        title: "Structural design",
        copy: "Reinforced concrete, steel and composite structures with thoughtful, verifiable technical solutions."
      },
      card3: {
        title: "Documentation",
        copy: "Permit and construction design packages, detail drawings, quantity coordination and technical alignment."
      }
    },
    bridges: {
      eyebrow: "Bridge structures",
      title: "Form begins with the load path",
      diagram: {
        kicker: "Load -> structure -> detail",
        title: "The bridge logic becomes visible"
      },
      type1: {
        meta: "Pedestrian bridges",
        title: "Lightweight, elegant structures",
        copy: "Slender steel or reinforced-concrete solutions where proportion, vibration and detailing matter together."
      },
      type2: {
        meta: "Road structures",
        title: "Reliable deck systems",
        copy: "Durable decks, substructures, bearings and expansion details aligned with real construction conditions."
      },
      type3: {
        meta: "Renovation and review",
        title: "Rethinking existing structures",
        copy: "Strengthening concepts, repair details and design-level decision support based on condition assessment."
      }
    },
    references: {
      eyebrow: "Reference work",
      title: "Real drawings with engineering detail",
      lead: "A selection of drawings where structural thinking, detailing and buildability appear together.",
      openPdf: "Open PDF",
      card1: {
        meta: "Latest reference",
        title: "2B117 bridge construction drawing",
        copy: "General plan, longitudinal and cross-sectional details with technical notes."
      },
      card2: {
        meta: "Ramp structure",
        title: "B06/B713 ramp reinforcement drawing",
        copy: "Detailed reinforcement layouts, views, sections and itemized schedules."
      },
      card3: {
        meta: "Support details",
        title: "B18/B777 support reinforcement drawing",
        copy: "Support, head beam, cross-sections and diameter-to-weight summaries."
      }
    },
    process: {
      eyebrow: "Method",
      title: "A clear design route from survey to delivery",
      flow: {
        kicker: "Design route",
        title: "Each decision builds on the previous one"
      },
      step1: {
        title: "Survey",
        copy: "Clarifying needs, site constraints, loading conditions and the applicable standards framework."
      },
      step2: {
        title: "Concept",
        copy: "Comparing alternative structural systems, material choices and buildability considerations."
      },
      step3: {
        title: "Detailed design",
        copy: "Coordinating calculations, nodes, drawings and contractor-facing technical decisions."
      }
    },
    landingProcess: {
      eyebrow: "Process diagram",
      title: "The project route is visible from the first coordination",
      step1: "Base information",
      step2: "Structural concept",
      step3: "Calculation and model",
      step4: "Construction package"
    },
    software: {
      eyebrow: "Software background",
      title: "Engineering tools behind the drawings",
      bridgeTitle: "Bridge design software",
      buildingTitle: "Building design software",
      bridge1: "AxisVM and finite element modelling",
      bridge2: "AutoCAD / Civil 3D drawing sheets",
      bridge3: "IDEA StatiCa connection checks",
      bridge4: "Sofistik / bridge analysis workflows",
      building1: "Revit and BIM coordination",
      building2: "Tekla Structures steel and concrete details",
      building3: "FEM-Design structural models",
      building4: "Allplan / detail drawing documentation"
    },
    partners: {
      eyebrow: "Partners",
      title: "Cooperation and project environment",
      country: "Hungary",
      placeholder1: "Lead design partner",
      placeholder2: "Contractor coordination",
      placeholder3: "Municipal / client relationship"
    },
    showcase: {
      eyebrow: "Blueprint mindset",
      title: "Every line has a reason.",
      copy: "ValidPlan represents a visual but disciplined design process: form, structural logic and buildability meet in the same plan."
    },
    panel: {
      row1: { label: "span" },
      row2: { label: "material", value: "steel / reinforced concrete" },
      row3: { label: "output", value: "permit + construction design" },
      row4: { label: "review", value: "load path + detail + phasing" }
    },
    contact: {
      eyebrow: "Contact",
      title: "Get in touch with ValidPlan.",
      briefEyebrow: "Project start",
      briefTitle: "Send a short technical starting point.",
      briefCopy: "The best first message includes the location, structure type, design stage and available base information.",
      mailLabel: "Direct email",
      formTitle: "Contact form",
      name: "Name",
      reason: "Reason / short project description",
      phone: "Phone",
      email: "Email",
      pdf: "Optional PDF",
      pdfHelp: "You can select a PDF for plans; attach it in your email client before sending.",
      submit: "Prepare email",
      status: "The email has been prepared. If you selected a PDF, attach it before sending.",
      card1: {
        title: "Site and purpose",
        copy: "Where will the structure be built, what function will it serve, and what decision is the project facing?"
      },
      card2: {
        title: "Available inputs",
        copy: "Survey data, photos, previous drawings, geotechnics or authority requirements help start accurately."
      },
      card3: {
        title: "Design stage",
        copy: "Concept, permit design, construction drawings or review of an existing structure."
      },
      output1: "response with technical direction",
      output2: "next coordination step"
    }
  },
  de: {
    meta: {
      title: "ValidPlan | Brückenplanung und Tragwerksplanung",
      description: "ValidPlan - moderne Tragwerksplanung, Brückenplanung, statische Konzepte und technische Dokumentation."
    },
    brand: { aria: "ValidPlan Startseite" },
    nav: {
      aria: "Hauptnavigation",
      expertise: "Expertise",
      about: "Über uns",
      building: "Hochbau",
      bridges: "Brücken",
      references: "Referenzen",
      process: "Ablauf",
      contact: "Kontakt",
      cta: "Anfrage"
    },
    lang: { aria: "Sprachauswahl" },
    menu: { open: "Menü öffnen" },
    hero: {
      eyebrow: "Ingenieurbüro für Bauwesen und Brückenplanung",
      copy: "Präzise, transparente und ausführbare Pläne für Brücken, Ingenieurbauwerke und komplexe Bauprojekte.",
      primary: "Projekt starten",
      secondary: "Planungsbereiche",
      proofAria: "Planungsprinzipien",
      proof1: "Eurocode-orientiert",
      proof2: "Ausführbare Details",
      proof3: "Klare Dokumentation"
    },
    intro: {
      caption: "Ingenieurbüro für Brückenplanung"
    },
    bridge: {
      aria: "Animierter Blueprint-Bauplan",
      header: "BAUPLAN",
      axis: "Planungsachse",
      note: "Bogen + Fahrbahnplatte Knoten"
    },
    reference: {
      latestKicker: "Neueste Referenz",
      latestStatus: "Aktuelle Referenz",
      latestTitle: "2B117 Brückenbau-Planblatt",
      latestMeta: "Übersichtsplan und Schnittdetails",
      latestSpec1: "Längs- und Querschnitt",
      latestSpec2: "PDF-Planblatt"
    },
    stats: {
      one: "Konzept und Vorplanung",
      two: "Statik und Ausführungsplanung",
      three: "Technische Unterstützung bis zur Umsetzung"
    },
    page: {
      expertiseLead: "ValidPlan behandelt Tragwerkslogik, ausführbare Details und klare Dokumentation als ein zusammenhängendes Planungssystem.",
      aboutLead: "ValidPlan Kft. erstellt Planunterlagen für Brücken, Ingenieurbauwerke und Hochbaukonstruktionen mit nachvollziehbarer, ausführbarer Ingenieurlogik.",
      buildingLead: "Die Hochbau-Seite stellt Tragwerksdenken, dokumentierte Entscheidungen und ausführbare Details in den Mittelpunkt.",
      bridgesLead: "Die Brückenseite zeigt getrennt, für welche Tragwerkssituationen Konzept, Statik und ausführbare Details entstehen können.",
      processLead: "Die Ablaufseite trennt die Entscheidungspunkte des Projekts, damit der Planungsweg von der Aufnahme bis zur Detailplanung nachvollziehbar bleibt.",
      contactLead: "Schreiben Sie kurz zu Standort, Bauwerk oder Planungsphase, und ValidPlan entwickelt daraus die technische Richtung weiter."
    },
    about: {
      eyebrow: "Über uns",
      title: "ValidPlan Kft. - Planung von Ingenieurbauwerken",
      profileAlt: "Bodor Daniel, Eigentümer und Geschäftsführer der ValidPlan Kft.",
      profileEyebrow: "Unternehmensprofil",
      profileTitle: "ValidPlan Kft. - Planung von Ingenieurbauwerken",
      profileCopy: "Die ValidPlan Kft. wurde im Juli 2022 gegründet. Eigentümer und Geschäftsführer ist Bodor Daniel, Diplom-Bauingenieur. Das Unternehmen erstellt komplette Planunterlagen für Straßenbrücken in Studien-, Genehmigungs-, Ausführungs- und Bestandsplanungsphasen.",
      fact1: {
        label: "Profil",
        value: "Brücken, Stützwände, Ingenieur- und Hochbaukonstruktionen"
      },
      fact2: {
        label: "Methode",
        value: "BIM-orientierte Arbeitsprozesse und moderne Planungssoftware"
      },
      fact3: {
        label: "Kontakt",
        value: "validplankft@gmail.com · +36 30 594 1881"
      },
      scopeEyebrow: "Unternehmensprofil",
      scopeTitle: "Von der Planungsphase bis zur ausführbaren Dokumentation",
      scope1: {
        title: "Straßen- und Radwegbrücken",
        copy: "Komplette Planunterlagen in Studien-, Genehmigungs-, Ausführungs- und Bestandsplanungsphasen."
      },
      scope2: {
        title: "Ingenieurbauwerke",
        copy: "Planung von Stützwänden, Sanierung bestehender Brücken, Hochbaukonstruktionen und zugehörigen Bauwerken."
      },
      scope3: {
        title: "Verkehrsumfeld",
        copy: "Radwege, Sanierungen von Nebenstraßen und verkehrstechnische Planungsaufgaben."
      },
      referencesEyebrow: "Relevante Referenzen",
      referencesTitle: "Ausgewählte Arbeiten auf Basis des Unternehmensprofils",
      reference1: "Straße 27, Umbau der Bódva-Brücke bei Szendrőlád - Ausführungsplanung, 2022.",
      reference2: "Radweg Petőháza-Fertőd, Genehmigungs- und Ausführungsplanung von zwei Radwegbauwerken, 2022.",
      reference3: "Radweg Bokod-Oroszlány, Genehmigungsplanung eines Radwegbauwerks, 2022.",
      reference4: "Baja, Fußgängerbauwerk für Sportbad und Erlebnisbad - Ausführungspläne, 2023.",
      reference5: "Miskolc, Umbau der Brücke über die Straße 3 - Ausführungsplanung, 2024."
    },
    building: {
      eyebrow: "Hochbau",
      title: "Klare Tragwerksplanung für Gebäude",
      card1: {
        title: "Tragwerkskonzept",
        copy: "Abstimmung von Tragsystem, Raster, Materialstrategie und Ausführbarkeit für Gebäudeprojekte."
      },
      card2: {
        title: "Stahlbeton- und Stahldetails",
        copy: "Knoten, Bewehrungsprinzipien, Stahlanschlüsse und Ausführungsentscheidungen als klare Planunterlagen."
      },
      card3: {
        title: "Dokumentierte Prüfung",
        copy: "Tragwerkslogik, nachvollziehbare Pläne und abgestimmte Dokumentation bis zur Genehmigungs- oder Ausführungsplanung."
      }
    },
    expertise: {
      eyebrow: "Planungsschwerpunkt",
      title: "Ingenieurdenken mit Fokus auf Brücken",
      card1: {
        title: "Brückenplanung",
        copy: "Konzepte, Tragsysteme und Details für Fußgänger-, Straßen- und kleinere Ingenieurbauwerke."
      },
      card2: {
        title: "Tragwerksplanung",
        copy: "Stahlbeton-, Stahl- und Verbundkonstruktionen mit durchdachten, prüfbaren technischen Lösungen."
      },
      card3: {
        title: "Dokumentation",
        copy: "Genehmigungs- und Ausführungsunterlagen, Detailzeichnungen, Mengenabstimmung und technische Koordination."
      }
    },
    bridges: {
      eyebrow: "Brückentragwerke",
      title: "Die Form beginnt mit dem Lastpfad",
      diagram: {
        kicker: "Last -> Tragwerk -> Detail",
        title: "Die Brückenlogik wird sichtbar"
      },
      type1: {
        meta: "Fußgängerbrücken",
        title: "Leichte, elegante Konstruktionen",
        copy: "Schlanke Stahl- oder Stahlbetonlösungen, bei denen Proportion, Schwingung und Detailausbildung zusammenwirken."
      },
      type2: {
        meta: "Straßenbauwerke",
        title: "Zuverlässige Fahrbahnsysteme",
        copy: "Dauerhafte Fahrbahnplatten, Unterbauten, Lager und Dehnfugen im Einklang mit realen Bauabläufen."
      },
      type3: {
        meta: "Sanierung und Prüfung",
        title: "Bestehende Tragwerke neu denken",
        copy: "Verstärkungskonzepte, Instandsetzungsdetails und planerische Entscheidungshilfen auf Basis der Zustandserfassung."
      }
    },
    references: {
      eyebrow: "Referenzarbeiten",
      title: "Echte Planblätter mit technischen Details",
      lead: "Eine Auswahl von Zeichnungen, in denen Tragwerksdenken, Detailplanung und Ausführbarkeit zusammen erscheinen.",
      openPdf: "PDF öffnen",
      card1: {
        meta: "Neueste Referenz",
        title: "2B117 Brückenbau-Planblatt",
        copy: "Übersichtsplan, Längs- und Querschnittsdetails mit technischen Hinweisen."
      },
      card2: {
        meta: "Rampenbauwerk",
        title: "B06/B713 Bewehrungsplan Rampe",
        copy: "Detaillierte Bewehrungsanordnungen, Ansichten, Schnitte und Stücklisten."
      },
      card3: {
        meta: "Auflagerdetails",
        title: "B18/B777 Bewehrungsplan Auflager",
        copy: "Auflager, Kopfbalken, Querschnitte und Durchmesser-Gewicht-Zusammenstellungen."
      }
    },
    process: {
      eyebrow: "Methode",
      title: "Ein klarer Planungsweg von der Aufnahme bis zur Umsetzung",
      flow: {
        kicker: "Planungsweg",
        title: "Jede Entscheidung baut auf der vorherigen auf"
      },
      step1: {
        title: "Aufnahme",
        copy: "Klärung von Anforderungen, Standortbedingungen, Lastannahmen und normativen Rahmenbedingungen."
      },
      step2: {
        title: "Konzept",
        copy: "Vergleich alternativer Tragsysteme, Materialentscheidungen und Aspekte der Ausführbarkeit."
      },
      step3: {
        title: "Detailplanung",
        copy: "Abstimmung von Berechnungen, Knotenpunkten, Zeichnungen und ausführungsrelevanten Entscheidungen."
      }
    },
    landingProcess: {
      eyebrow: "Ablaufdiagramm",
      title: "Der Projektweg ist ab der ersten Abstimmung sichtbar",
      step1: "Grundlagen",
      step2: "Tragwerkskonzept",
      step3: "Berechnung und Modell",
      step4: "Ausführungsunterlagen"
    },
    software: {
      eyebrow: "Software-Basis",
      title: "Ingenieurwerkzeuge hinter den Plänen",
      bridgeTitle: "Brückenbau-Software",
      buildingTitle: "Hochbau-Software",
      bridge1: "AxisVM und FEM-Modellierung",
      bridge2: "AutoCAD / Civil 3D Planblätter",
      bridge3: "IDEA StatiCa Anschlussprüfungen",
      bridge4: "Sofistik / Brückenstatik-Workflows",
      building1: "Revit und BIM-Koordination",
      building2: "Tekla Structures Stahl- und Betondetails",
      building3: "FEM-Design Tragwerksmodelle",
      building4: "Allplan / Detailplandokumentation"
    },
    partners: {
      eyebrow: "Partner",
      title: "Zusammenarbeit und Projektumfeld",
      country: "Ungarn",
      placeholder1: "Generalplaner-Partner",
      placeholder2: "Ausführungskoordination",
      placeholder3: "Kommunale / Bauherren-Abstimmung"
    },
    showcase: {
      eyebrow: "Blueprint-Denkweise",
      title: "Jede Linie hat einen Grund.",
      copy: "ValidPlan steht für einen visuellen, aber disziplinierten Planungsprozess: Form, Tragwerkslogik und Ausführbarkeit treffen sich im selben Plan."
    },
    panel: {
      row1: { label: "Spannweite" },
      row2: { label: "Material", value: "Stahl / Stahlbeton" },
      row3: { label: "Leistung", value: "Genehmigungs- + Ausführungsplanung" },
      row4: { label: "Prüfung", value: "Lastpfad + Detail + Bauphase" }
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Kontaktieren Sie ValidPlan.",
      briefEyebrow: "Projektstart",
      briefTitle: "Senden Sie einen kurzen technischen Ausgangspunkt.",
      briefCopy: "Die beste erste Nachricht enthält Standort, Bauwerkstyp, Planungsphase und verfügbare Grundlagendaten.",
      mailLabel: "Direkte E-Mail",
      formTitle: "Kontaktformular",
      name: "Name",
      reason: "Grund / kurze Projektbeschreibung",
      phone: "Telefon",
      email: "E-Mail",
      pdf: "PDF optional",
      pdfHelp: "Sie können ein PDF auswählen; bitte vor dem Senden im E-Mail-Programm anhängen.",
      submit: "E-Mail vorbereiten",
      status: "Die E-Mail wurde vorbereitet. Wenn Sie ein PDF gewählt haben, hängen Sie es vor dem Senden an.",
      card1: {
        title: "Standort und Ziel",
        copy: "Wo entsteht das Bauwerk, welche Funktion erfüllt es, und vor welcher Entscheidung steht das Projekt?"
      },
      card2: {
        title: "Vorhandene Grundlagen",
        copy: "Vermessung, Fotos, frühere Pläne, Geotechnik oder behördliche Anforderungen helfen beim präzisen Start."
      },
      card3: {
        title: "Planungsphase",
        copy: "Konzept, Genehmigungsplanung, Ausführungsplanung oder Prüfung eines bestehenden Bauwerks."
      },
      output1: "Antwort mit technischer Richtung",
      output2: "nächster Abstimmungsschritt"
    }
  }
};
