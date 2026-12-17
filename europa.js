/*
  EUROPAFLIX — THE EUROPEAN FILM COLLECTION

  Die fünf Film-Episoden enthalten die ausführlichen
  Rechercheergebnisse zur europäischen Filmförderung.

  Die anderen drei Themenbereiche bleiben erhalten.
*/

const shelvesData = [
  {
    name: "01 — EUROPE INVESTS",
    subtitle: "Welche europäischen Mitgliedstaaten fördern Kultur?",
    items: [
      ["Who Supports Culture?", "Wie fördern europäische Staaten ihre Kultur?", "MEMBER STATES", "#f6d65b", "EU"],
      ["Different Systems", "Warum funktioniert Kulturförderung überall anders?", "FUNDING SYSTEMS", "#ffad5c", "27"],
      ["Funding the Film Industry", "Wie Staaten ihre Filmbranche unterstützen", "FILM FUNDING", "#ff4c83", "FILM"],
      ["Music Gets Support Too", "Welche Unterstützung gibt es für Musik?", "MUSIC FUNDING", "#b99aff", "♫"],
      ["One Europe, Many Models", "Was unterscheidet nationale Fördermodelle?", "COMPARISON", "#5ce5e6", "↔"]
    ]
  },
  {
    name: "02 — MUSIC MATTERS",
    subtitle: "Musik, Streaming und die Zukunft europäischer Künstler*innen",
    items: [
      ["The Spotify Question", "Wie kommt Geld von Streams bei Artists an?", "STREAMING ECONOMY", "#b99aff", "♫"],
      ["Where Does the Money Go?", "Wer verdient an einem Song?", "ROYALTIES", "#ff4c83", "€"],
      ["Who Owns the Song?", "Urheberrecht und Musikrechte", "COPYRIGHT", "#f6d65b", "©"],
      ["Independent or Invisible?", "Wie sichtbar sind kleinere Artists?", "MUSIC INDUSTRY", "#5ce5e6", "♪"],
      ["Music Without Borders", "Europäische Musik im globalen Wettbewerb", "EUROPEAN MUSIC", "#ff884c", "MUSIC"]
    ]
  },
  {
    name: "03 — THE EUROPEAN FILM INDUSTRY",
    subtitle: "Wie schützt und fördert die EU den europäischen Film?",
    items: [
      ["Hollywood vs. Europe", "Wettbewerb und Marktposition", "FILM INDUSTRY", "#ff4c83", "VS"],
      ["Creative Europe: MEDIA", "Die konkrete Filmförderung der EU", "EU FUNDING", "#c99aff", "EU"],
      ["The 30% Rule", "Europäische Filme im Streaming sichtbar machen", "STREAMING RULES", "#5ce5e6", "30%"],
      ["A Film Without Borders", "Europäische Koproduktionen", "CO-PRODUCTION", "#ffad5c", "↗"],
      ["Is European Cinema Winning?", "Erfolge und Grenzen der Förderung", "THE BIG QUESTION", "#f6d65b", "?"]
    ]
  },
  {
    name: "04 — INSIDE THE EU",
    subtitle: "Welche Organe entscheiden über Europas Kulturpolitik?",
    items: [
      ["The European Commission", "Wer macht Vorschläge und setzt Programme um?", "EU INSTITUTIONS", "#5ce5e6", "EC"],
      ["The European Parliament", "Wie vertreten Abgeordnete die Bürger*innen?", "DEMOCRACY", "#b99aff", "EP"],
      ["The Council of the EU", "Wie bringen Mitgliedstaaten ihre Interessen ein?", "MEMBER STATES", "#f6d65b", "CO"],
      ["Who Makes the Rules?", "Wie entstehen EU-Gesetze?", "LEGISLATION", "#ff4c83", "§"],
      ["Who Decides the Funding?", "Wer gestaltet und beschließt Förderprogramme?", "EU FUNDING", "#ff884c", "€"]
    ]
  }
];


// --------------------------------------------------
// EPISODEN-INHALTE
// --------------------------------------------------

const episodes = {

  // FILM 1
  "Hollywood vs. Europe": {
    intro: "Zwei Filmwelten, ein Kinomarkt. Hollywood ist international enorm präsent. Doch wie kann sich das europäische Kino gegen große Studios behaupten – und warum ist das mehr als nur eine wirtschaftliche Frage?",
    accent: "#ff4c83",
    kind: "film",
    sections: [
      [
        "1.1 — UNTERSCHIEDLICHE AUSGANGSBEDINGUNGEN",
        "Die europäische Filmbranche besteht aus vielen einzelnen nationalen Märkten. Filme werden in unterschiedlichen Sprachen produziert und müssen für andere Länder häufig synchronisiert oder untertitelt werden. Außerdem unterscheiden sich Förderstrukturen, Vertriebswege und Publikumsgewohnheiten. US-amerikanische Produktionen können dagegen von einem großen gemeinsamen Heimatmarkt und etablierten internationalen Vertriebs- und Marketingstrukturen profitieren. Große Studios verfügen häufig über hohe Produktions- und Werbebudgets. Das verschafft ihnen Vorteile bei der weltweiten Veröffentlichung und Bewerbung ihrer Filme. Das bedeutet nicht, dass europäische Filme grundsätzlich weniger erfolgreich oder qualitativ schlechter sind. Die wirtschaftlichen Ausgangsbedingungen sind jedoch unterschiedlich."
      ],
      [
        "1.2 — WAS SAGEN DIE ZAHLEN?",
        "2024 erreichten europäische Filme ungefähr 33 % der Kinobesuche in Europa. US-amerikanische Filme kamen auf ungefähr 63 %. Die übrigen Marktanteile entfielen auf andere Produktionen beziehungsweise Kategorien. Gleichzeitig wurden 2024 in 36 europäischen Märkten insgesamt 2.514 Spielfilme produziert – ein neuer Höchstwert in der Statistik der Europäischen Audiovisuellen Informationsstelle. Die Zahlen zeigen: Europa produziert eine große Vielfalt an Filmen, während US-amerikanische Produktionen einen deutlich größeren Anteil der Kinobesuche erreichen. Die Marktanteile unterscheiden sich allerdings von Land zu Land."
      ],
      [
        "1.3 — WARUM IST DAS EIN PROBLEM?",
        "Wenn sich die Aufmerksamkeit des Publikums stark auf wenige internationale Produktionen konzentriert, kann es für kleinere europäische Filme schwieriger werden, Zuschauer*innen zu erreichen. Besonders Produktionen aus Ländern mit kleinen Sprachräumen oder weniger entwickelten internationalen Vertriebsstrukturen können betroffen sein. Ein Film kann im eigenen Land erfolgreich sein und außerhalb davon trotzdem kaum wahrgenommen werden. Dabei geht es nicht nur um wirtschaftlichen Erfolg: Filme vermitteln Geschichten, gesellschaftliche Perspektiven, Geschichte und kulturelle Identität. Wenn bestimmte Länder und Sprachen im internationalen Angebot kaum sichtbar sind, kann das die kulturelle Vielfalt einschränken."
      ],
      [
        "1.4 — WAS KANN DIE EU DAGEGEN TUN?",
        "Die EU kann nicht bestimmen, welche Filme Menschen anschauen sollen. Sie kann aber Rahmenbedingungen schaffen, die europäischen Produktionen bessere Chancen ermöglichen. Dazu gehören die Förderung von Filmproduktionen und internationaler Zusammenarbeit, Unterstützung für Filmverleih und Verbreitung, Filmfestivals und Netzwerke sowie Maßnahmen, die europäische Filme auf Streamingplattformen sichtbarer machen."
      ],
      [
        "ZWISCHENFAZIT",
        "Das Ziel ist nicht, Hollywood zu verbieten oder europäische Filme künstlich erfolgreicher zu machen. Vielmehr soll verhindert werden, dass europäische Geschichten aufgrund wirtschaftlicher Nachteile und fehlender Sichtbarkeit im internationalen Wettbewerb untergehen."
      ]
    ],
    sources: [
      {
        label: "European Audiovisual Observatory — Kinobesuche 2024",
        url: "https://www.obs.coe.int/en/web/observatoire/-/european-films-made-up-a-third-of-all-cinema-admissions-in-europe-in-2024"
      },
      {
        label: "European Audiovisual Observatory — Filmproduktion und Verbreitung",
        url: "https://www.obs.coe.int/en/web/observatoire"
      }
    ]
  },


  // FILM 2
  "Creative Europe: MEDIA": {
    intro: "Ein Film braucht mehr als eine gute Idee. Drehbücher müssen entwickelt, Produktionen finanziert und Filme anschließend verbreitet werden. Mit Creative Europe MEDIA unterstützt die EU die europäische Film- und audiovisuelle Branche entlang dieser Wertschöpfungskette.",
    accent: "#c99aff",
    kind: "funding",
    video: "HuBNDoNOb6g",
    sections: [
      [
        "2.1 — WAS IST CREATIVE EUROPE?",
        "Creative Europe ist das Förderprogramm der Europäischen Union für den Kultur- und Kreativsektor. Es unterstützt unter anderem Kulturorganisationen, Künstler*innen, Medienunternehmen und die audiovisuelle Branche. Das Programm läuft in der Förderperiode 2021–2027 und verfügt über ein Gesamtbudget von rund 2,44 Milliarden Euro. Es besteht aus drei Bereichen: CULTURE unterstützt den Kultur- und Kreativsektor, MEDIA stärkt die Film- und audiovisuelle Branche und CROSS-SECTORAL fördert sektorübergreifende Zusammenarbeit, Innovation und ein vielfältiges Medienumfeld."
      ],
      [
        "2.2 — WAS IST MEDIA?",
        "MEDIA ist der Bereich von Creative Europe, der speziell auf die europäische Film- und audiovisuelle Branche ausgerichtet ist. Ziel ist es, europäische Produktionen wettbewerbsfähiger zu machen, kulturelle Vielfalt zu stärken und die Verbreitung europäischer Werke innerhalb und außerhalb Europas zu verbessern. Dabei geht es nicht nur um die direkte Finanzierung von Filmen: MEDIA unterstützt verschiedene Phasen – von der Entwicklung einer Filmidee bis zur Verbreitung und Vermittlung an das Publikum."
      ],
      [
        "2.3 A — ENTWICKLUNG VON FILMPROJEKTEN",
        "Noch bevor ein Film gedreht wird, entstehen Kosten. Drehbücher müssen entwickelt, Finanzierungspartner gefunden und Produktionskonzepte ausgearbeitet werden. MEDIA unterstützt unter bestimmten Förderbedingungen die Entwicklung europäischer Film- und audiovisueller Projekte. Dadurch sollen innovative und international konkurrenzfähige Produktionen entstehen können."
      ],
      [
        "2.3 B — INTERNATIONALE ZUSAMMENARBEIT",
        "Europäische Produktionsfirmen können gemeinsam an Filmprojekten arbeiten. Eine deutsche Produktionsfirma kann beispielsweise mit einer französischen oder polnischen Firma zusammenarbeiten. Solche Koproduktionen ermöglichen eine gemeinsame Finanzierung, den Austausch von Fachwissen und kreativen Ideen sowie Zugang zu neuen Märkten und Publikumsschichten. Gerade für kleinere Produktionsländer kann das wichtig sein, um größere Filmprojekte realisieren zu können."
      ],
      [
        "2.3 C — FILMVERLEIH UND VERBREITUNG",
        "Ein Film ist nicht automatisch erfolgreich, nur weil er produziert wurde. Er muss auch ein Publikum erreichen. MEDIA unterstützt deshalb Maßnahmen, die den internationalen Vertrieb europäischer Filme erleichtern. Dazu gehören beispielsweise Fördermöglichkeiten für den Verleih nicht-nationaler europäischer Filme. Ein französischer Film soll dadurch beispielsweise auch in deutschen Kinos eine Chance bekommen können."
      ],
      [
        "2.3 D — FILMFESTIVALS UND NETZWERKE",
        "Filmfestivals sind wichtige Orte, an denen europäische Filme präsentiert und internationale Kontakte geknüpft werden. MEDIA unterstützt unter anderem Netzwerke europäischer Festivals. Diese können zusammenarbeiten, Wissen austauschen und europäische Produktionen einem breiteren Publikum zugänglich machen."
      ],
      [
        "2.3 E — PUBLIKUM UND FILMBILDUNG",
        "Ein weiterer Bereich ist die Publikumsentwicklung. Dabei geht es darum, Menschen für europäische Filme zu interessieren und insbesondere jüngere Zielgruppen anzusprechen. Dazu können Filmveranstaltungen, Filmvermittlungsangebote und grenzüberschreitende Bildungsprojekte beitragen."
      ],
      [
        "2.4 — WARUM IST MEDIA WICHTIG?",
        "Die Förderung setzt nicht erst dann ein, wenn ein Film an den Kinokassen scheitert. Sie soll die Branche bereits bei Entwicklung, Finanzierung, Zusammenarbeit und Verbreitung unterstützen. Damit verfolgt die EU sowohl wirtschaftliche als auch kulturelle Ziele: Europäische Unternehmen sollen international konkurrenzfähig bleiben, während Filme aus unterschiedlichen Ländern und Sprachräumen bessere Chancen auf Verbreitung erhalten."
      ],
      [
        "ZWISCHENFAZIT",
        "Creative Europe MEDIA ist eines der wichtigsten konkreten Instrumente der EU zur Förderung der europäischen Film- und audiovisuellen Branche. Das Programm unterstützt nicht nur die Herstellung von Filmen, sondern auch ihre Verbreitung und die Entwicklung eines europäischen Publikums."
      ]
    ],
    sources: [
      {
        label: "Europäische Kommission — Creative Europe MEDIA",
        url: "https://culture.ec.europa.eu/creative-europe/creative-europe-media-strand"
      },
      {
        label: "Rat der Europäischen Union — Creative Europe 2021–2027",
        url: "https://www.consilium.europa.eu/en/policies/creative-europe-2021-2027/"
      },
      {
        label: "Europäische Kommission — MEDIA Audience Cluster",
        url: "https://culture.ec.europa.eu/creative-europe/creative-europe-media-strand/audience-cluster"
      }
    ]
  },


  // FILM 3
  "The 30% Rule": {
    intro: "Wie sichtbar sind europäische Filme auf Streamingplattformen? Die EU hat dafür eine konkrete Regel geschaffen: Bestimmte Video-on-Demand-Dienste müssen mindestens 30 % europäische Werke in ihren Katalogen anbieten und diese angemessen hervorheben.",
    accent: "#5ce5e6",
    kind: "quota",
    sections: [
      [
        "3.1 — DAS PROBLEM DER SICHTBARKEIT",
        "Die Produktion eines Films ist nur ein Teil des Weges zum Publikum. Selbst wenn ein Film fertiggestellt ist, muss er noch in Kinos, auf Streamingplattformen oder bei Festivals angeboten werden. Gerade kleinere europäische Produktionen haben dabei Schwierigkeiten: Sie verfügen häufig über geringere Marketingbudgets und können außerhalb ihres Herkunftslandes weniger bekannt sein. Streamingplattformen verändern zusätzlich, wie Menschen Filme konsumieren. Viele Zuschauer*innen nutzen internationale Plattformen, deren Kataloge zahlreiche Produktionen aus den USA und anderen großen Märkten enthalten."
      ],
      [
        "3.2 — DIE 30-%-REGEL",
        "Ein wichtiges Beispiel ist die Richtlinie über audiovisuelle Mediendienste (Audiovisual Media Services Directive, AVMSD). Nach Artikel 13 müssen die Mitgliedstaaten sicherstellen, dass audiovisuelle Mediendienste auf Abruf, die ihrer Rechtshoheit unterliegen, mindestens 30 % europäische Werke in ihren Katalogen anbieten. Außerdem müssen diese Werke angemessen hervorgehoben werden. Die Regel betrifft Video-on-Demand-Angebote und nicht automatisch jede Form von Streaming oder jede beliebige Medienplattform."
      ],
      [
        "WAS BEDEUTET DAS KONKRET?",
        "Mindestens 30 % der Werke in den betreffenden Katalogen müssen europäische Werke sein. Europäische Werke sollen nicht nur vorhanden sein, sondern auch eine angemessene Sichtbarkeit erhalten. Die Richtlinie enthält außerdem Regelungen, nach denen Mitgliedstaaten unter bestimmten Voraussetzungen finanzielle Beiträge von Mediendiensten zur Produktion europäischer Werke verlangen können. Das kann beispielsweise über direkte Investitionen oder Beiträge zu nationalen Filmfonds geschehen."
      ],
      [
        "3.3 — WAS SIND EUROPÄISCHE WERKE?",
        "Die Richtlinie enthält Kriterien dafür, welche audiovisuellen Produktionen als europäische Werke gelten. Dabei spielen unter anderem die Herkunft der Produktion, die beteiligten Produktionsunternehmen und die Mitwirkung europäischer Filmschaffender eine Rolle. Ein europäischer Film muss nicht zwangsläufig in einer Sprache der Europäischen Union gedreht worden sein. Die rechtliche Einordnung richtet sich nach den Kriterien der Richtlinie und nicht allein nach der verwendeten Sprache."
      ],
      [
        "3.4 — REICHT DIE QUOTE ALLEIN AUS?",
        "Ein Film kann zwar in einem Streamingkatalog vorhanden sein, aber trotzdem kaum wahrgenommen werden. Deshalb ist die zusätzliche Vorgabe zur Hervorhebung wichtig. Sie soll dazu beitragen, dass europäische Werke nicht nur formal die Quote erfüllen, sondern auch für Zuschauer*innen auffindbar sind. Trotzdem bleibt eine entscheidende Frage offen: Werden europäische Filme auf der Startseite präsentiert und in Empfehlungen aufgenommen – oder müssen Nutzer*innen gezielt nach ihnen suchen?"
      ],
      [
        "3.5 — FILMFESTIVALS UND INTERNATIONALE VERBREITUNG",
        "Neben Streamingregeln spielen Filmfestivals und internationale Vertriebsnetzwerke eine wichtige Rolle. Festivals können europäische Produktionen einem internationalen Publikum vorstellen und Kontakte zwischen Filmschaffenden, Produktionsfirmen und Verleihern ermöglichen. Creative Europe MEDIA unterstützt unter anderem Festivalnetzwerke, Verleihstrukturen und Maßnahmen zur Publikumsentwicklung."
      ],
      [
        "ZWISCHENFAZIT",
        "Die Quote garantiert weder eine bestimmte Anzahl an Aufrufen noch wirtschaftlichen Erfolg. Sie schafft zunächst einen verbindlichen Mindestanteil und eine Verpflichtung zur angemessenen Hervorhebung. Damit ist sie ein konkretes Beispiel dafür, wie die EU kulturelle Vielfalt im digitalen Markt berücksichtigen will."
      ]
    ],
    sources: [
      {
        label: "EUR-Lex — Richtlinie über audiovisuelle Mediendienste, Artikel 13",
        url: "https://eur-lex.europa.eu/eli/dir/2010/13/2025-02-08/eng"
      },
      {
        label: "Europäische Kommission — MEDIA Audience Cluster",
        url: "https://culture.ec.europa.eu/creative-europe/creative-europe-media-strand/audience-cluster"
      }
    ]
  },


  // FILM 4
  "A Film Without Borders": {
    intro: "Ein Film aus Deutschland, Frankreich und Polen? Internationale Koproduktionen bringen europäische Filmschaffende zusammen. Sie teilen Kosten, Wissen und kreative Ideen – und eröffnen Filmen neue Wege zu einem internationalen Publikum.",
    accent: "#ffad5c",
    kind: "coproduction",
    video: "HuBNDoNOb6g",
    sections: [
      [
        "4.1 — WARUM SIND KOPRODUKTIONEN WICHTIG?",
        "Europa besteht aus vielen Ländern mit unterschiedlichen Filmindustrien. Nicht jedes Land verfügt über dieselben finanziellen Möglichkeiten, Produktionsstrukturen oder Absatzmärkte. Bei einer internationalen Koproduktion arbeiten Produktionsfirmen aus mehreren Ländern gemeinsam an einem Film. Sie können Finanzierung, Personal, technische Ausstattung und kreative Ideen miteinander teilen. Dadurch entstehen Möglichkeiten, die eine einzelne Produktionsfirma unter Umständen nicht hätte."
      ],
      [
        "4.2 — GEMEINSAME FINANZIERUNG",
        "Mehrere Produktionspartner können Geld und andere Ressourcen bereitstellen. Dadurch lassen sich größere oder aufwendigere Projekte realisieren. Gerade für kleinere Produktionsländer kann die Zusammenarbeit mit Partnern aus anderen Ländern neue Möglichkeiten eröffnen."
      ],
      [
        "ZUGANG ZU NEUEN MÄRKTEN",
        "Ein Film kann durch Partner in mehreren Ländern leichter Zugang zu unterschiedlichen Kinomärkten und Verleihstrukturen erhalten. Ein Projekt kann dadurch von Beginn an für ein Publikum in mehreren Ländern entwickelt werden."
      ],
      [
        "KULTURELLER AUSTAUSCH",
        "Filmschaffende können unterschiedliche Perspektiven, Sprachen und Erzähltraditionen zusammenbringen. Koproduktionen können so nicht nur wirtschaftlich sinnvoll sein, sondern auch die kulturelle Vielfalt europäischer Filme sichtbar machen."
      ],
      [
        "4.3 — WELCHE ROLLE SPIELT DIE EU?",
        "Creative Europe MEDIA unterstützt die internationale Zusammenarbeit in der europäischen audiovisuellen Branche. Dazu gehören unter anderem Fördermöglichkeiten für europäische Koproduktionen und die Entwicklung grenzüberschreitender Projekte. Zusätzlich existieren internationale Abkommen, die die Zusammenarbeit bei Filmproduktionen erleichtern."
      ],
      [
        "EU ODER EUROPARAT?",
        "Hier ist eine wichtige Unterscheidung notwendig: Die Europäische Konvention über die Gemeinschaftsproduktion von Kinofilmen ist ein Instrument des Europarats und nicht der Europäischen Union. Sie schafft einen gemeinsamen rechtlichen Rahmen für internationale Koproduktionen zwischen den beteiligten Staaten. Die überarbeitete Konvention wurde 2017 zur Unterzeichnung aufgelegt und soll die Zusammenarbeit an die veränderten Bedingungen der Filmbranche anpassen."
      ],
      [
        "4.4 — EIN BEISPIEL",
        "Ein Film kann beispielsweise von Produktionsfirmen aus Deutschland, Frankreich und Polen gemeinsam hergestellt werden. Die Partner können sich an Finanzierung und Produktion beteiligen. Außerdem können Filmschaffende aus den beteiligten Ländern zusammenarbeiten. So entsteht ein Film, der mehrere europäische Perspektiven vereinen kann und potenziell Zugang zu verschiedenen nationalen Märkten erhält. Das Beispiel ist vereinfacht: Die genaue rechtliche Einordnung als Koproduktion hängt von den jeweiligen Förderbedingungen und den anwendbaren Abkommen ab."
      ],
      [
        "ZWISCHENFAZIT",
        "Koproduktionen helfen dabei, die europäischen Filmindustrien miteinander zu vernetzen. Sie können Produktionsmöglichkeiten erweitern, internationale Verbreitung erleichtern und kulturellen Austausch fördern."
      ]
    ],
    sources: [
      {
        label: "Europäische Kommission — Creative Europe MEDIA",
        url: "https://culture.ec.europa.eu/creative-europe/creative-europe-media-strand"
      },
      {
        label: "Europarat — Revised Convention on Cinematographic Co-production",
        url: "https://www.coe.int/en/web/culture-and-heritage/cinematographic-coproduction"
      }
    ]
  },


  // FILM 5
  "Is European Cinema Winning?": {
    intro: "Die EU investiert in europäische Filme, unterstützt internationale Zusammenarbeit und schafft Regeln für Streamingplattformen. Aber reicht das aus? Ein Blick auf Erfolge, Herausforderungen und die Grenzen europäischer Filmförderung.",
    accent: "#f6d65b",
    kind: "evaluation",
    sections: [
      [
        "5.1 — WAS HAT EUROPA ERREICHT?",
        "Die europäischen Förder- und Unterstützungsmaßnahmen schaffen Möglichkeiten für Produktionen, die ohne öffentliche Unterstützung möglicherweise schwieriger zu realisieren oder international zu verbreiten wären. Die Filmbranche in Europa ist weiterhin sehr produktiv: 2024 wurden in 36 europäischen Märkten insgesamt 2.514 Spielfilme produziert. Das war der höchste Wert in der Statistik der Europäischen Audiovisuellen Informationsstelle. Europäische Produktionen erreichten im selben Jahr rund 33 % aller Kinobesuche in Europa."
      ],
      [
        "WAS BEWEISEN DIE ZAHLEN?",
        "Die Zahlen zeigen, dass europäische Filme eine wichtige Rolle spielen und eine große Produktionslandschaft existiert. Allerdings lässt sich daraus nicht direkt ableiten, dass die EU-Förderung allein für diese Entwicklung verantwortlich ist. Auch nationale Förderungen, private Investitionen, erfolgreiche Produktionen und die Nachfrage des Publikums beeinflussen den Markt."
      ],
      [
        "5.2 — UNGLEICHE WIRTSCHAFTLICHE VORAUSSETZUNGEN",
        "Große internationale Produktionsunternehmen können oft mit deutlich höheren Budgets arbeiten als kleinere europäische Firmen. Unterschiedliche Sprachen, nationale Märkte und Vertriebsstrukturen erschweren außerdem die internationale Verbreitung europäischer Filme."
      ],
      [
        "DIE SICHTBARKEIT IM STREAMING",
        "Ein europäischer Film kann in einem Streamingkatalog vorhanden sein, ohne tatsächlich viele Zuschauer*innen zu erreichen. Die 30-%-Regel schafft einen Mindestanteil und eine Verpflichtung zur angemessenen Hervorhebung, garantiert aber keine hohen Abrufzahlen."
      ],
      [
        "ABHÄNGIGKEIT VON FÖRDERMITTELN",
        "Öffentliche Förderung kann wichtige Produktionen ermöglichen. Gleichzeitig bleibt die Frage, wie nachhaltig Unternehmen wirtschaftlich arbeiten können, wenn sie stark auf Förderprogramme angewiesen sind. Förderung kann die Finanzierung erleichtern, aber nicht jede wirtschaftliche Unsicherheit beseitigen."
      ],
      [
        "VERÄNDERTES KONSUMVERHALTEN",
        "Streaming, soziale Medien und neue digitale Technologien verändern, wie Filme entdeckt und konsumiert werden. Europäische Produktionen müssen deshalb nicht nur im Kino, sondern auch in digitalen Angeboten und bei jüngeren Zielgruppen sichtbar bleiben."
      ],
      [
        "5.3 — WAS MÜSSTE SICH VERBESSERN?",
        "Mögliche Ansätze für die Zukunft sind bessere internationale Vertriebs- und Verleihstrukturen, mehr Sichtbarkeit europäischer Filme auf digitalen Plattformen, bessere Möglichkeiten für kleinere Produktionsunternehmen, mehr Zusammenarbeit zwischen europäischen Ländern, eine stärkere Ansprache jüngerer Zuschauer*innen und die Förderung neuer Erzählformen und digitaler Technologien."
      ],
      [
        "5.4 — DIE KRITISCHE BEWERTUNG",
        "Die EU kann wichtige Rahmenbedingungen schaffen, aber sie kann nicht garantieren, dass europäische Filme weltweit erfolgreich werden. Förderung allein sorgt nicht automatisch dafür, dass ein Film ein großes Publikum findet. Auch die 30-%-Regel garantiert keine hohen Zuschauerzahlen. Die eigentliche Herausforderung besteht darin, wirtschaftliche Wettbewerbsfähigkeit und kulturelle Vielfalt miteinander zu verbinden."
      ],
      [
        "FAZIT — IS EUROPEAN CINEMA WINNING?",
        "Die EU schützt und fördert den europäischen Film durch finanzielle Unterstützung, internationale Zusammenarbeit und gesetzliche Rahmenbedingungen. Diese Maßnahmen stärken die europäische Filmbranche und sollen dafür sorgen, dass unterschiedliche kulturelle Perspektiven auch in einer globalisierten Medienlandschaft sichtbar bleiben. Sie können die Herausforderungen des Marktes jedoch nicht vollständig lösen."
      ]
    ],
    sources: [
      {
        label: "European Audiovisual Observatory — Kinomarkt und Filmproduktion 2024",
        url: "https://www.obs.coe.int/en/web/observatoire/-/european-films-made-up-a-third-of-all-cinema-admissions-in-europe-in-2024"
      },
      {
        label: "Europäische Kommission — Creative Europe MEDIA",
        url: "https://culture.ec.europa.eu/creative-europe/creative-europe-media-strand"
      }
    ]
  },


  // DIE ANDEREN THEMENBEREICHE BLEIBEN ERHALTEN

  "Who Supports Culture?": {
    intro: "Kulturförderung ist in Europa nicht überall gleich organisiert. Welche Rolle spielen die einzelnen Mitgliedstaaten – und warum gibt es so unterschiedliche Modelle?",
    accent: "#f6d65b",
    kind: "levels",
    sections: [
      ["DIE GRUNDIDEE", "Die Mitgliedstaaten haben eigene Kultur- und Fördersysteme. Sie entscheiden beispielsweise, welche nationalen Programme und Institutionen sie unterstützen."],
      ["UNTERSCHIEDLICHE MODELLE", "Förderung kann unter anderem durch staatliche Filmförderfonds, Kulturministerien, regionale Einrichtungen oder öffentliche Kulturinstitutionen erfolgen."],
      ["DIE EUROPÄISCHE EBENE", "Die EU kann nationale Kulturpolitik ergänzen und grenzüberschreitende Projekte unterstützen. Sie ersetzt aber nicht die Kulturpolitik der Mitgliedstaaten."],
      ["DIE FRAGE", "Sollten alle europäischen Länder ähnlich viel in Kultur investieren – oder sind unterschiedliche Fördermodelle sinnvoll?"]
    ]
  },

  "The Spotify Question": {
    intro: "Millionen Menschen hören täglich Musik über Streamingdienste. Doch wie kommt das Geld von einem Abo bei den Künstler*innen an?",
    accent: "#b99aff",
    kind: "music",
    sections: [
      ["DAS GESCHÄFTSMODELL", "Streamingdienste erzielen Einnahmen unter anderem durch Abos und Werbung. Ein Teil davon fließt über Lizenzvereinbarungen an Rechteinhaber."],
      ["DIE AKTEURE", "Musiker*innen, Labels, Musikverlage, Verwertungsgesellschaften und Streamingplattformen sind an der Verteilung beteiligt."],
      ["DIE VERGÜTUNG", "Einen einheitlichen festen Betrag pro Stream, der direkt bei allen Künstler*innen ankommt, gibt es nicht. Verträge und Rechte spielen eine wichtige Rolle."],
      ["DIE DEBATTE", "Wie kann eine faire und transparente Vergütung für Musikschaffende aussehen?"]
    ]
  },

  "The European Commission": {
    intro: "Die Europäische Kommission ist ein zentrales Organ der EU. Doch welche Rolle spielt sie bei Kulturförderung und europäischen Förderprogrammen?",
    accent: "#5ce5e6",
    kind: "legislation",
    video: "4sJ2gYPsrAI",
    sections: [
      ["DIE AUFGABE", "Die Kommission schlägt neue EU-Rechtsakte vor und achtet darauf, dass beschlossene EU-Regeln umgesetzt werden."],
      ["BEI DER FÖRDERUNG", "Sie verwaltet EU-Förderprogramme wie Creative Europe und setzt die dafür beschlossenen Programme und Budgets um."],
      ["ZUSAMMENSPIEL", "Bei vielen Gesetzesvorhaben beraten und entscheiden das Europäische Parlament und der Rat der EU gemeinsam mit."],
      ["DIE FRAGE", "Wie viel Einfluss sollte die Kommission auf die europäische Kultur- und Medienlandschaft haben?"]
    ]
  },

  "The European Parliament": {
    intro: "Das Europäische Parlament vertritt die Bürgerinnen und Bürger der EU. Es ist an vielen Entscheidungen über Gesetze und den EU-Haushalt beteiligt.",
    accent: "#b99aff",
    kind: "legislation",
    video: "4sJ2gYPsrAI",
    sections: [
      ["WER SITZT IM PARLAMENT?", "Die Abgeordneten werden alle fünf Jahre direkt von den Bürgerinnen und Bürgern der EU gewählt."],
      ["DIE GESETZGEBUNG", "Bei vielen EU-Gesetzen entscheidet das Parlament gemeinsam mit dem Rat der EU. Es kann Vorschläge beraten, verändern und annehmen oder ablehnen."],
      ["DER HAUSHALT", "Das Parlament wirkt gemeinsam mit dem Rat an der Verabschiedung des EU-Haushalts mit."],
      ["DIE FRAGE", "Wie können die Interessen von Kultur- und Medienschaffenden in die europäische Politik eingebracht werden?"]
    ]
  },

  "The Council of the EU": {
    intro: "Im Rat der Europäischen Union treffen sich Ministerinnen und Minister der Mitgliedstaaten. Hier bringen die nationalen Regierungen ihre Interessen ein.",
    accent: "#f6d65b",
    kind: "legislation",
    video: "4sJ2gYPsrAI",
    sections: [
      ["WER IST DER RAT?", "Im Rat sitzen je nach Thema die zuständigen Ministerinnen und Minister aller EU-Mitgliedstaaten."],
      ["DIE GESETZGEBUNG", "Gemeinsam mit dem Europäischen Parlament beschließt der Rat in vielen Bereichen EU-Rechtsakte."],
      ["KULTURPOLITIK", "Die Mitgliedstaaten behalten in der Kulturpolitik eine wichtige Rolle. Die EU unterstützt und ergänzt ihre Maßnahmen."],
      ["DIE FRAGE", "Wie lassen sich die unterschiedlichen Interessen von 27 Mitgliedstaaten zusammenbringen?"]
    ]
  },

  "Who Makes the Rules?": {
    intro: "EU-Gesetze entstehen nicht an einem einzigen Ort. Drei Institutionen arbeiten zusammen – und jede hat eine andere Rolle.",
    accent: "#ff4c83",
    kind: "legislation",
    video: "4sJ2gYPsrAI",
    sections: [
      ["DER VORSCHLAG", "Nur die Europäische Kommission kann einen Gesetzentwurf vorlegen. Anstöße können aber auch vom Parlament, vom Rat oder von Bürger*innen kommen."],
      ["DIE BERATUNG", "Das Europäische Parlament und der Rat der EU prüfen den Vorschlag und können Änderungen vorschlagen."],
      ["DER BESCHLUSS", "Einigen sich Parlament und Rat auf einen gemeinsamen Text, wird der Vorschlag zu EU-Recht und im Amtsblatt der EU veröffentlicht."],
      ["DIE UMSETZUNG", "Je nach Rechtsakt gilt ein Gesetz direkt in allen Mitgliedstaaten oder muss in nationales Recht übertragen werden. Kommission und Gerichtshof achten auf die richtige Anwendung."]
    ],
    sources: [
      {
        label: "Europäische Union — How EU policy is decided",
        url: "https://european-union.europa.eu/institutions-law-budget/law/how-eu-policy-decided_en"
      },
      {
        label: "Europäische Union — How EU law is made",
        url: "https://europa.eu/stories/how-EU-law-is-made/"
      }
    ]
  }
};


// --------------------------------------------------
// POSTER-KATALOG
// --------------------------------------------------

function renderShelves() {
  const container = document.getElementById("shelves");

  if (!container) {
    console.error("Das Element #shelves wurde in der HTML nicht gefunden.");
    return;
  }

  container.innerHTML = "";

  shelvesData.forEach(shelf => {
    const section = document.createElement("section");
    section.className = "shelf";

    const heading = document.createElement("div");
    heading.className = "shelf-heading";
    heading.innerHTML = `
      <h3>${shelf.name}</h3>
      <span>${shelf.subtitle}</span>
    `;

    const track = document.createElement("div");
    track.className = "poster-track";

    shelf.items.forEach(([title, subtitle, tag, accent, symbol]) => {
      const poster = document.createElement("button");
      poster.className = "poster";
      poster.style.setProperty("--poster-accent", accent);
      poster.setAttribute("aria-label", `Episode öffnen: ${title}`);

      poster.innerHTML = `
        <div class="poster-art">
          <div class="art-shape"></div>
          <div class="art-symbol">${symbol}</div>
        </div>
        <div class="poster-play">▶</div>
        <div class="poster-content">
          <div class="poster-tag">${tag}</div>
          <div class="poster-title">${title}</div>
          <div class="poster-subtitle">${subtitle}</div>
        </div>
      `;

      poster.addEventListener("click", () => {
        openEpisode(title, accent, tag, subtitle, shelf.name);
      });

      track.appendChild(poster);
    });

    section.appendChild(heading);
    section.appendChild(track);
    container.appendChild(section);
  });
}


// --------------------------------------------------
// WEITERBLÄTTERN ZWISCHEN THEMEN
// --------------------------------------------------

const allEpisodes = shelvesData.flatMap(shelf =>
  shelf.items.map(([title, subtitle, tag, accent]) => ({
    title, subtitle, tag, accent, category: shelf.name
  }))
);

let currentEpisodeIndex = -1;

function updateEpisodeNav(show) {
  const nav = document.getElementById("episode-nav");
  if (!nav) return;

  nav.classList.toggle("hidden", !show);
  if (!show) return;

  const total = allEpisodes.length;
  const prev = allEpisodes[(currentEpisodeIndex - 1 + total) % total];
  const next = allEpisodes[(currentEpisodeIndex + 1) % total];

  const prevBtn = nav.querySelector(".nav-prev");
  const nextBtn = nav.querySelector(".nav-next");
  prevBtn.title = "Zurück: " + prev.title;
  prevBtn.setAttribute("aria-label", "Vorheriges Thema: " + prev.title);
  nextBtn.title = "Weiter: " + next.title;
  nextBtn.setAttribute("aria-label", "Nächstes Thema: " + next.title);
}

function goEpisode(step) {
  if (currentEpisodeIndex < 0) return;
  const total = allEpisodes.length;
  const target = allEpisodes[(currentEpisodeIndex + step + total) % total];
  openEpisode(target.title, target.accent, target.tag, target.subtitle, target.category);
}

function buildEpisodeNav() {
  const detail = document.getElementById("detail");
  if (!detail || document.getElementById("episode-nav")) return;

  const nav = document.createElement("div");
  nav.id = "episode-nav";
  nav.className = "episode-nav hidden";
  nav.innerHTML = `
    <button class="episode-nav-btn nav-prev" type="button">‹</button>
    <button class="episode-nav-btn nav-next" type="button">›</button>
  `;
  nav.querySelector(".nav-prev").addEventListener("click", () => goEpisode(-1));
  nav.querySelector(".nav-next").addEventListener("click", () => goEpisode(1));
  detail.appendChild(nav);
}

document.addEventListener("keydown", e => {
  const detail = document.getElementById("detail");
  if (!detail || detail.classList.contains("hidden") || currentEpisodeIndex < 0) return;
  if (e.key === "ArrowRight") goEpisode(1);
  if (e.key === "ArrowLeft") goEpisode(-1);
});


// --------------------------------------------------
// NAVIGATION
// --------------------------------------------------

function scrollToCatalogue() {
  document.getElementById("catalogue")?.scrollIntoView({
    behavior: "smooth"
  });
}

function showHome() {
  document.getElementById("home").classList.remove("hidden");
  document.getElementById("detail").classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openTopic(topicName) {
  if (topicName === "challenge") {
    openChallenge();
  } else if (topicName === "intro") {
    openIntro();
  } else {
    openEpisode(topicName);
  }
}


// --------------------------------------------------
// DETAILANSICHT
// --------------------------------------------------

function openEpisode(title, accent = "#ff3d91", tag = "EUROPAFLIX ORIGINAL", subtitle = "", category = "") {
  const data = episodes[title] || {
    intro: subtitle || "Entdecke, welche Bedeutung dieses Thema für Europas Kultur- und Kreativwirtschaft hat.",
    accent,
    sections: [
      ["DAS THEMA", "Hier wird das konkrete Thema dieser Episode erklärt."],
      ["DIE AKTEURE", "Hier werden die beteiligten Länder, Institutionen und Interessengruppen vorgestellt."],
      ["DIE EUROPÄISCHE EBENE", "Hier wird erklärt, welche Rolle die EU bei diesem Thema spielt."],
      ["DIE DEBATTE", "Hier werden unterschiedliche Perspektiven und offene Fragen dargestellt."]
    ]
  };

  let visual = "";

  if (data.kind === "film") {
    visual = `
      <section class="episode-visual">
        <div class="visual-heading">
          <span>EUROPEAN FILM INDUSTRY</span>
          <strong>ZWEI FILMWELTEN — EIN KINOMARKT</strong>
        </div>
        <div class="comparison">
          <div class="comparison-side hollywood">
            <div class="comparison-symbol">★</div>
            <h3>HOLLYWOOD</h3>
            <p>US-amerikanische Filme</p>
            <strong>63 %</strong>
            <small>der Kinobesuche 2024</small>
          </div>
          <div class="comparison-vs">VS.</div>
          <div class="comparison-side europe">
            <div class="comparison-symbol">✦</div>
            <h3>EUROPE</h3>
            <p>Europäische Filme</p>
            <strong>33 %</strong>
            <small>der Kinobesuche 2024</small>
          </div>
        </div>
        <div class="share-bar" aria-hidden="true">
          <div class="share-us" style="width:63%">US 63 %</div>
          <div class="share-eu" style="width:33%">EU 33 %</div>
          <div class="share-rest" style="width:4%"></div>
        </div>
        <p class="visual-caption">Anteile an den Kinobesuchen in Europa 2024. Quelle: European Audiovisual Observatory. Die übrigen Marktanteile entfallen auf andere Produktionen beziehungsweise Kategorien.</p>
      </section>
    `;
  }

  if (data.kind === "funding") {
    visual = `
      <section class="episode-visual">
        <div class="visual-heading">
          <span>EUROPEAN SUPPORT</span>
          <strong>CREATIVE EUROPE MEDIA</strong>
        </div>
        <div class="funding-grid">
          <div>✍️<strong>Entwicklung</strong><small>Neue Filmideen und Projekte</small></div>
          <div>🌍<strong>Koproduktion</strong><small>Internationale Zusammenarbeit</small></div>
          <div>🎬<strong>Verleih</strong><small>Filme über Grenzen bringen</small></div>
          <div>🎪<strong>Festivals</strong><small>Europäische Filme präsentieren</small></div>
          <div>🎓<strong>Filmbildung</strong><small>Publikum und Nachwuchs erreichen</small></div>
        </div>
        <p class="visual-caption">Beispiele für Förder- und Unterstützungsbereiche des MEDIA-Programms.</p>
      </section>
    `;
  }

  if (data.kind === "quota") {
    visual = `
      <section class="episode-visual">
        <div class="visual-heading">
          <span>THE STREAMING RULE</span>
          <strong>30 % EUROPEAN WORKS</strong>
        </div>
        <div class="quota-visual">
          <div class="quota-number">30<span>%</span></div>
          <div class="quota-copy">
            <strong>MINDESTENS 30 %</strong>
            <p>Europäische Werke in den Katalogen der betreffenden Video-on-Demand-Dienste.</p>
            <small>Zusätzlich müssen europäische Werke angemessen hervorgehoben werden.</small>
          </div>
        </div>
        <div class="quota-grid" aria-hidden="true">
          ${Array.from({ length: 10 }, (_, i) => `<div class="quota-tile ${i < 3 ? "european" : ""}">${i < 3 ? "EU" : ""}</div>`).join("")}
        </div>
        <p class="visual-caption">Beispiel: 3 von 10 Titeln im Katalog sind europäische Werke (30 %). Grundlage: Artikel 13 der Richtlinie über audiovisuelle Mediendienste (AVMSD).</p>
      </section>
    `;
  }

  if (data.kind === "coproduction") {
    visual = `
      <section class="episode-visual">
        <div class="visual-heading">
          <span>ONE FILM — MANY COUNTRIES</span>
          <strong>HOW A COPRODUCTION WORKS</strong>
        </div>
        <div class="coproduction-visual">
          <div class="copro-country">🇩🇪<strong>GERMANY</strong><small>Produktion</small></div>
          <div class="copro-plus">+</div>
          <div class="copro-country">🇫🇷<strong>FRANCE</strong><small>Finanzierung</small></div>
          <div class="copro-plus">+</div>
          <div class="copro-country">🇵🇱<strong>POLAND</strong><small>Kreatives Team</small></div>
        </div>
        <div class="copro-result">↓</div>
        <div class="copro-film">🎬 EIN GEMEINSAMER EUROPÄISCHER FILM</div>
        <p class="visual-caption">Vereinfachtes Beispiel einer internationalen Koproduktion. Die tatsächliche Aufgaben- und Finanzierungsverteilung kann unterschiedlich sein.</p>
      </section>
    `;
  }

  if (data.kind === "evaluation") {
    visual = `
      <section class="episode-visual">
        <div class="visual-heading">
          <span>THE BIG QUESTION</span>
          <strong>IS EUROPEAN CINEMA WINNING?</strong>
        </div>
        <div class="evaluation-grid">
          <div class="evaluation-positive">
            <strong>WHAT WORKS</strong>
            <p>✓ Große Produktionsvielfalt</p>
            <p>✓ EU-Förderprogramme</p>
            <p>✓ Internationale Zusammenarbeit</p>
            <p>✓ Mehr Sichtbarkeit durch Regeln</p>
          </div>
          <div class="evaluation-challenge">
            <strong>WHAT'S STILL HARD</strong>
            <p>! Starke internationale Konkurrenz</p>
            <p>! Viele kleine Märkte</p>
            <p>! Ungleiche Budgets</p>
            <p>! Sichtbarkeit ist nicht garantiert</p>
          </div>
        </div>
        <p class="visual-caption">Die europäische Filmbranche ist produktiv und vielfältig. Trotzdem bleiben wirtschaftliche und strukturelle Herausforderungen bestehen.</p>
      </section>
    `;
  }

  if (data.kind === "music") {
    visual = `
      <section class="episode-visual">
        <div class="visual-heading">
          <span>VOM ABO ZUM SONG</span>
          <strong>WOHIN FLIESST DAS GELD?</strong>
        </div>
        <div class="money-flow">
          <div class="flow-step"><span>1</span><strong>ABO</strong><small>Dein Monatsbeitrag</small></div>
          <div class="flow-arrow">→</div>
          <div class="flow-step"><span>2</span><strong>PLATTFORM</strong><small>Streamingdienst</small></div>
          <div class="flow-arrow">→</div>
          <div class="flow-step"><span>3</span><strong>RECHTE</strong><small>Labels, Verlage etc.</small></div>
          <div class="flow-arrow">→</div>
          <div class="flow-step"><span>4</span><strong>KREATIV</strong><small>Künstler*innen</small></div>
        </div>
        <p class="visual-caption">Vereinfachtes Modell. Die tatsächliche Verteilung hängt von Verträgen und Rechteketten ab.</p>
      </section>
    `;
  }

  if (data.kind === "legislation") {
    visual = `
      <section class="episode-visual">
        <div class="visual-heading">
          <span>VOM VORSCHLAG ZUM GESETZ</span>
          <strong>SO ENTSTEHT EU-RECHT</strong>
        </div>
        <div class="law-flow">
          <div class="law-step"><span>1</span><strong>KOMMISSION</strong><small>macht den Vorschlag</small></div>
          <div class="law-arrow">→</div>
          <div class="law-step"><span>2</span><strong>PARLAMENT + RAT</strong><small>beraten und ändern gemeinsam</small></div>
          <div class="law-arrow">→</div>
          <div class="law-step"><span>3</span><strong>GESETZ</strong><small>gemeinsamer Text wird beschlossen</small></div>
          <div class="law-arrow">→</div>
          <div class="law-step"><span>4</span><strong>UMSETZUNG</strong><small>Mitgliedstaaten wenden es an</small></div>
        </div>
        <p class="visual-caption">Vereinfachte Darstellung des ordentlichen Gesetzgebungsverfahrens. Es gibt auch Sonderverfahren.</p>
      </section>
    `;
  }

  if (data.kind === "levels") {
    visual = `
      <section class="episode-visual">
        <div class="visual-heading">
          <span>WER FÖRDERT KULTUR?</span>
          <strong>DREI EBENEN</strong>
        </div>
        <div class="levels">
          <div class="level level-eu"><strong>EU</strong><small>ergänzt und unterstützt, z. B. mit Creative Europe</small></div>
          <div class="level level-state"><strong>MITGLIEDSTAATEN</strong><small>haben eigene Kultur- und Fördersysteme</small></div>
          <div class="level level-local"><strong>REGIONEN &amp; INSTITUTIONEN</strong><small>Förderfonds, Ministerien, öffentliche Einrichtungen</small></div>
        </div>
        <p class="visual-caption">Die EU ersetzt die Kulturpolitik der Mitgliedstaaten nicht, sie ergänzt sie.</p>
      </section>
    `;
  }

  if (!visual) {
    visual = `
      <section class="episode-visual">
        <div class="visual-heading">
          <span>EUROPAFLIX ORIGINAL</span>
          <strong>THE STORY SO FAR</strong>
        </div>
        <div class="placeholder-visual">
          <div class="placeholder-symbol">✦</div>
          <p>EUROPEAN CULTURE</p>
          <small>Entdecke die Hintergründe dieses Themas.</small>
        </div>
      </section>
    `;
  }

  const video = data.video
    ? `
      <section class="episode-video">
        <div class="video-frame">
          <iframe
            src="https://www.youtube-nocookie.com/embed/${data.video}"
            title="Video zu ${title}"
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen></iframe>
        </div>
      </section>
    `
    : "";

    const sections = data.sections.map((section, index) => `
    <article class="episode-accordion-item">
      <button
        class="episode-accordion-trigger"
        type="button"
        aria-expanded="false"
      >
        <span class="episode-accordion-number">
          ${String(index + 1).padStart(2, "0")}
        </span>

        <span class="episode-accordion-title">
          ${section[0]}
        </span>

        <span class="episode-accordion-icon">+</span>
      </button>

      <div class="episode-accordion-content" hidden>
        <p>${section[1]}</p>
      </div>
    </article>
  `).join("");

  const sources = data.sources?.length
    ? `
      <section class="episode-sources">
        <div class="eyebrow">WEITERLESEN & NACHPRÜFEN</div>
        <h2>Quellen dieser Episode</h2>
        <ul>
          ${data.sources.map(source => `
            <li>
              <a href="${source.url}" target="_blank" rel="noopener noreferrer">
                ${source.label}
              </a>
            </li>
          `).join("")}
        </ul>
      </section>
    `
    : "";

  document.getElementById("home").classList.add("hidden");
  document.getElementById("detail").classList.remove("hidden");

  document.getElementById("detail-content").innerHTML = `
    <div class="episode-hero" style="--episode-accent: ${data.accent || accent}">
      <div class="episode-label">${category || tag}</div>
      <h1>${title}</h1>
      <p>${data.intro}</p>
      <div class="episode-meta">EUROPAFLIX ORIGINAL <span>•</span> INTERAKTIVE EPISODE</div>
    </div>

    ${video}

    ${visual}

    <div class="episode-section-heading">
      <div class="eyebrow">DIE HINTERGRÜNDE</div>
      <h2>Was steckt dahinter?</h2>
    </div>

    <div class="episode-cards">${sections}</div>

    ${sources}

    <div class="episode-end">
      <div>
        <div class="eyebrow">ENDE DER EPISODE</div>
        <h2>Weiter geht's.</h2>
        <p>Entdecke weitere Geschichten aus Europas Kultur- und Kreativwirtschaft.</p>
      </div>
      <button class="primary-button" onclick="showHome()">← Zurück zum Katalog</button>
    </div>
  `;

  currentEpisodeIndex = allEpisodes.findIndex(e => e.title === title);
  updateEpisodeNav(currentEpisodeIndex !== -1);

  window.scrollTo({ top: 0, behavior: "smooth" });
}


// --------------------------------------------------
// EINLEITUNG
// --------------------------------------------------

function openIntro() {
  document.getElementById("home").classList.add("hidden");
  document.getElementById("detail").classList.remove("hidden");

  document.getElementById("detail-content").innerHTML = `
    <div class="episode-hero" style="--episode-accent: #5ce5e6">
      <div class="episode-label">EUROPAFLIX ORIGINAL</div>
      <h1>THE SHOW IS EUROPE.</h1>
      <p>Film, Musik und Medien in Europa – wie schützt und fördert die EU die europäische Kultur und Kreativwirtschaft?</p>
    </div>

    <section class="episode-video">
      <div class="video-frame">
        <iframe
          src="https://www.youtube-nocookie.com/embed/VcFUBZ9PJ5A"
          title="Einführungsvideo"
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen></iframe>
      </div>
    </section>

    <div class="episode-section-heading">
      <div class="eyebrow">DIE IDEE</div>
      <h2>Warum gibt es EUROPAFLIX?</h2>
    </div>

    <div class="episode-cards">
      <article class="episode-card">
        <span>01</span>
        <h3>EUROPA IST VIELFALT</h3>
        <p>In Europa entstehen Filme, Musik und Medien in vielen Sprachen und mit unterschiedlichen kulturellen Perspektiven. Diese Vielfalt ist eine Stärke, aber sie steht auch im Wettbewerb mit großen internationalen Märkten.</p>
      </article>
      <article class="episode-card">
        <span>02</span>
        <h3>WER ENTSCHEIDET?</h3>
        <p>Die EU und ihre Mitgliedstaaten schaffen Förderprogramme und Regeln, um Kultur und Kreativwirtschaft zu unterstützen. Dabei spielen unterschiedliche Institutionen und politische Entscheidungen eine Rolle.</p>
      </article>
      <article class="episode-card">
        <span>03</span>
        <h3>WAS ERWARTET DICH?</h3>
        <p>Entdecke vier Themenwelten: nationale Kulturförderung, Musik, Film und die europäischen Institutionen. Jede Episode zeigt einen anderen Teil der europäischen Kulturpolitik.</p>
      </article>
    </div>

    <div class="episode-end">
      <div>
        <div class="eyebrow">READY TO EXPLORE?</div>
        <h2>Dein Programm wartet.</h2>
        <p>Wähle einen Titel und entdecke die Geschichten hinter Europas Kultur.</p>
      </div>
      <button class="primary-button" onclick="showHome()">← Zum Katalog</button>
    </div>
  `;

  currentEpisodeIndex = -1;
  updateEpisodeNav(false);

  window.scrollTo({ top: 0, behavior: "smooth" });
}


// --------------------------------------------------
// FINALE CHALLENGE
// --------------------------------------------------

function openChallenge() {
  document.getElementById("home").classList.add("hidden");
  document.getElementById("detail").classList.remove("hidden");

  document.getElementById("detail-content").innerHTML = `
    <div class="episode-hero" style="--episode-accent: #ff3d91">
      <div class="episode-label">EUROPAFLIX INTERACTIVE</div>
      <h1>DU BIST AM DRÜCKER.</h1>
      <p>Du bist Programmchef*in eines europäischen Streamingdienstes. Deine Aufgabe: europäische Geschichten sichtbar machen. Welche Strategie wählst du?</p>
    </div>

    <section class="episode-visual">
      <div class="visual-heading">
        <span>DEINE ENTSCHEIDUNG</span>
        <strong>WIE SOLL EUROPAFLIX AUSSEHEN?</strong>
      </div>
      <div class="challenge-options">
        <button class="challenge-option" onclick="chooseChallenge('quota', this)">
          <strong>30%-Quote</strong>
          <small>Europäische Werke müssen einen festen Platz im Katalog haben.</small>
        </button>
        <button class="challenge-option" onclick="chooseChallenge('funding', this)">
          <strong>Mehr Förderung</strong>
          <small>Europäische Produktionen und Talente finanziell unterstützen.</small>
        </button>
        <button class="challenge-option" onclick="chooseChallenge('freedom', this)">
          <strong>Weniger Regeln</strong>
          <small>Plattformen sollen selbst entscheiden, was sie anbieten.</small>
        </button>
      </div>
      <div class="challenge-feedback" id="challenge-feedback">
        Wähle eine Strategie, um die Folgen zu entdecken.
      </div>
    </section>
  `;

  currentEpisodeIndex = -1;
  updateEpisodeNav(false);

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function chooseChallenge(choice, button) {
  document.querySelectorAll(".challenge-option").forEach(option => {
    option.classList.remove("selected");
  });

  button.classList.add("selected");

  const responses = {
    quota: "Du setzt auf Sichtbarkeit: Die 30-%-Quote sichert europäischen Werken einen Platz in den betreffenden Streamingkatalogen. Aber ein Platz im Katalog bedeutet noch nicht automatisch, dass sie auch gefunden werden.",
    funding: "Du setzt auf Förderung: Programme wie Creative Europe MEDIA unterstützen die europäische Filmbranche. Die große Frage ist, wie die Mittel verteilt werden und wer davon profitiert.",
    freedom: "Du setzt auf weniger Regulierung: Plattformen behalten mehr Entscheidungsfreiheit. Das kann aber dazu führen, dass kleinere europäische Produktionen im Wettbewerb schwerer sichtbar werden."
  };

  document.getElementById("challenge-feedback").textContent = responses[choice];
}


// --------------------------------------------------
// START
// --------------------------------------------------

renderShelves();
buildEpisodeNav();

// --------------------------------------------------
// ACCORDION – IMMER NUR EIN THEMA GEÖFFNET
// --------------------------------------------------

document.addEventListener("click", event => {
  const trigger = event.target.closest(".episode-accordion-trigger");

  if (!trigger) return;

  const item = trigger.closest(".episode-accordion-item");
  const container = item.parentElement;
  const isOpen = item.classList.contains("is-open");

  // Alle Themen schließen
  container.querySelectorAll(".episode-accordion-item").forEach(otherItem => {
    otherItem.classList.remove("is-open");

    const button = otherItem.querySelector(".episode-accordion-trigger");
    const content = otherItem.querySelector(".episode-accordion-content");
    const icon = otherItem.querySelector(".episode-accordion-icon");

    button.setAttribute("aria-expanded", "false");
    content.hidden = true;
    icon.textContent = "+";
  });

  // Angeclicktes Thema öffnen, sofern es vorher geschlossen war
  if (!isOpen) {
    item.classList.add("is-open");

    trigger.setAttribute("aria-expanded", "true");

    item.querySelector(".episode-accordion-content").hidden = false;
    item.querySelector(".episode-accordion-icon").textContent = "−";
  }
});

// Navigationslinks funktionieren auch aus der Detailansicht
document.querySelectorAll(".navbar nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    showHome();
    const target = document.querySelector(link.getAttribute("href"));
    setTimeout(() => target?.scrollIntoView({ behavior: "smooth" }), 60);
  });
});
