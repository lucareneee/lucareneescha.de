
const shelvesData = [
  {
    name: "01 — EUROPE INVESTS",
    subtitle: "Welche europäischen Mitgliedstaaten fördern Kultur?",
    accent: "#f6d65b",
    items: [
      ["Who Supports Culture?", "Wie fördern europäische Staaten ihre Kultur?", "MEMBER STATES", "#f6d65b", "EU"],
      ["Different Systems", "Warum funktioniert Kulturförderung überall anders?", "FUNDING SYSTEMS", "#ffad5c", "27"],
      ["Funding the Film Industry", "Wie Staaten ihre Filmbranche unterstützen", "FILM FUNDING", "#ff4c83", "🎬"],
      ["Music Gets Support Too", "Welche Unterstützung gibt es für Musik?", "MUSIC FUNDING", "#b99aff", "♫"],
      ["One Europe, Many Models", "Was unterscheidet nationale Fördermodelle?", "COMPARISON", "#5ce5e6", "↔"]
    ]
  },
  {
    name: "02 — MUSIC MATTERS",
    subtitle: "Musik, Streaming und die Zukunft europäischer Künstler*innen",
    accent: "#b99aff",
    items: [
      ["The Spotify Question", "Wie kommt Geld von Streams bei Artists an?", "STREAMING ECONOMY", "#b99aff", "♫"],
      ["Where Does the Money Go?", "Wer verdient an einem Song?", "ROYALTIES", "#ff4c83", "€"],
      ["Who Owns the Song?", "Urheberrecht und Musikrechte", "COPYRIGHT", "#f6d65b", "©"],
      ["Independent or Invisible?", "Wie sichtbar sind kleinere Artists?", "MUSIC INDUSTRY", "#5ce5e6", "♪"],
      ["Music Without Borders", "Europäische Musik im globalen Wettbewerb", "EUROPEAN MUSIC", "#ff884c", "🌍"]
    ]
  },
  {
    name: "03 — THE EUROPEAN FILM INDUSTRY",
    subtitle: "Film, Kino und die europäische Filmbranche",
    accent: "#ff4c83",
    items: [
      ["Hollywood vs. Europe", "Wer dominiert die Kinoleinwände?", "FILM INDUSTRY", "#ff4c83", "VS"],
      ["Creative Europe: MEDIA", "Wie die EU Film und Kino fördert", "EU FUNDING", "#c99aff", "EU"],
      ["The Box Office Battle", "Europäische Filme im Wettbewerb", "FILM MARKET", "#ffad5c", "€"],
      ["A Film Without Borders", "Europäische Koproduktionen", "CO-PRODUCTION", "#5ce5e6", "↗"],
      ["The Festival Circuit", "Filmfestivals als internationale Bühne", "FESTIVALS", "#f6d65b", "✦"]
    ]
  },
  {
    name: "04 — INSIDE THE EU",
    subtitle: "Welche Organe entscheiden über Europas Kulturpolitik?",
    accent: "#5ce5e6",
    items: [
      ["The European Commission", "Wer macht Vorschläge und setzt Programme um?", "EU INSTITUTIONS", "#5ce5e6", "EC"],
      ["The European Parliament", "Wie vertreten Abgeordnete die Bürger*innen?", "DEMOCRACY", "#b99aff", "EP"],
      ["The Council of the EU", "Wie bringen Mitgliedstaaten ihre Interessen ein?", "MEMBER STATES", "#f6d65b", "CO"],
      ["Who Makes the Rules?", "Wie entstehen EU-Gesetze?", "LEGISLATION", "#ff4c83", "§"],
      ["Who Decides the Funding?", "Wer gestaltet und beschließt Förderprogramme?", "EU FUNDING", "#ff884c", "€"]
    ]
  }
];

const episodes = {
  "Who Supports Culture?": {
    intro: "Kulturförderung ist in Europa nicht überall gleich organisiert. Welche Rolle spielen die einzelnen Mitgliedstaaten – und warum gibt es so unterschiedliche Modelle?",
    accent: "#f6d65b",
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

  "Hollywood vs. Europe": {
    intro: "Zwei Filmwelten, ein Kinomarkt. Wie behauptet sich das europäische Kino gegen die internationale Konkurrenz?",
    accent: "#ff4c83",
    kind: "film",
    sections: [
      ["DAS UNGLEICHE SPIEL", "US-amerikanische Produktionen sind international sehr präsent. Europäische Filme konkurrieren mit großen internationalen Studios und Vertriebsstrukturen."],
      ["DIE EUROPÄISCHE FILMLANDSCHAFT", "Europa hat viele unterschiedliche Filmkulturen, Sprachen und Produktionsmärkte. Das schafft Vielfalt, macht internationale Verbreitung aber auch anspruchsvoll."],
      ["DIE EU", "Mit Creative Europe MEDIA unterstützt die EU unter anderem die Entwicklung, Verbreitung und internationale Zusammenarbeit europäischer Filme."],
      ["DIE DEBATTE", "Wie kann europäisches Kino sichtbarer werden, ohne dass künstlerische Vielfalt verloren geht?"]
    ]
  },

  "Creative Europe: MEDIA": {
    intro: "Europäische Filme brauchen mehr als gute Ideen. Sie brauchen Finanzierung, Vertrieb und ein Publikum. Hier setzt das EU-Programm MEDIA an.",
    accent: "#c99aff",
    kind: "funding",
    sections: [
      ["DAS ZIEL", "Die europäische Film- und audiovisuelle Branche stärken und grenzüberschreitende Zusammenarbeit ermöglichen."],
      ["DIE FÖRDERUNG", "Unterstützt werden unter anderem Entwicklung, Verleih, Festivals, Netzwerke, Weiterbildung und internationale Kooperation."],
      ["DIE EU", "MEDIA ist der audiovisuelle Bereich des Förderprogramms Creative Europe 2021–2027."],
      ["DIE DEBATTE", "Wie werden Fördermittel verteilt? Erreichen sie auch kleinere Produktionsfirmen und Länder mit kleineren Märkten?"]
    ]
  },

  "The European Commission": {
    intro: "Die Europäische Kommission ist ein zentrales Organ der EU. Doch welche Rolle spielt sie bei Kulturförderung und europäischen Förderprogrammen?",
    accent: "#5ce5e6",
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
    sections: [
      ["WER IST DER RAT?", "Im Rat sitzen je nach Thema die zuständigen Ministerinnen und Minister aller EU-Mitgliedstaaten."],
      ["DIE GESETZGEBUNG", "Gemeinsam mit dem Europäischen Parlament beschließt der Rat in vielen Bereichen EU-Rechtsakte."],
      ["KULTURPOLITIK", "Die Mitgliedstaaten behalten in der Kulturpolitik eine wichtige Rolle. Die EU unterstützt und ergänzt ihre Maßnahmen."],
      ["DIE FRAGE", "Wie lassen sich die unterschiedlichen Interessen von 27 Mitgliedstaaten zusammenbringen?"]
    ]
  }
};

function renderShelves() {
  const container = document.getElementById("shelves");
  if (!container) {
    console.error("Das Element #shelves wurde in der HTML nicht gefunden.");
    return;
  }

  container.innerHTML = "";

  shelvesData.forEach((shelf, index) => {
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

function scrollToCatalogue() {
  document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth" });
}

function showHome() {
  document.getElementById("home").classList.remove("hidden");
  document.getElementById("detail").classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openTopic(topicName) {
  if (topicName === "challenge") {
    openChallenge();
  } else {
    openEpisode(topicName);
  }
}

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
          <span>ZWEI FILMWELTEN</span>
          <strong>WER BEKOMMT DAS RAMPENLICHT?</strong>
        </div>
        <div class="comparison">
          <div class="comparison-side hollywood">
            <div class="comparison-symbol">★</div>
            <h3>HOLLYWOOD</h3>
            <p>Internationale Studios</p>
            <strong>GLOBAL</strong>
            <small>Internationale Reichweite</small>
          </div>
          <div class="comparison-vs">VS.</div>
          <div class="comparison-side europe">
            <div class="comparison-symbol">✦</div>
            <h3>EUROPE</h3>
            <p>Viele Filmkulturen</p>
            <strong>VIELFALT</strong>
            <small>Viele Sprachen und Märkte</small>
          </div>
        </div>
        <p class="visual-caption">Die Grafik stellt unterschiedliche Strukturen gegenüber – sie ist kein zahlenbasierter Marktvergleich.</p>
      </section>
    `;
  } else if (data.kind === "music") {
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
  } else if (data.kind === "funding") {
    visual = `
      <section class="episode-visual">
        <div class="visual-heading">
          <span>EUROPEAN SUPPORT</span>
          <strong>CREATIVE EUROPE MEDIA</strong>
        </div>
        <div class="funding-grid">
          <div>🎬<strong>Entwicklung</strong><small>Neue Filmideen und Projekte</small></div>
          <div>🌍<strong>Verleih</strong><small>Filme über Grenzen bringen</small></div>
          <div>🎓<strong>Weiterbildung</strong><small>Wissen und Fähigkeiten stärken</small></div>
          <div>🎪<strong>Festivals</strong><small>Europäische Filme präsentieren</small></div>
        </div>
        <p class="visual-caption">Beispiele für Förderbereiche des MEDIA-Programms.</p>
      </section>
    `;
  } else {
    visual = `
      <section class="episode-visual">
        <div class="visual-heading">
          <span>DEIN EPISODEN-ÜBERBLICK</span>
          <strong>THE STORY SO FAR</strong>
        </div>
        <div class="placeholder-visual">
          <div class="placeholder-symbol">✦</div>
          <p>HIER KOMMT DEINE GRAFIK HIN</p>
          <small>Zum Beispiel: Karte, Zahlenvergleich, Akteursübersicht oder Zeitstrahl</small>
        </div>
      </section>
    `;
  }

  const sections = data.sections.map((section, index) => `
    <article class="episode-card">
      <span>0${index + 1}</span>
      <h3>${section[0]}</h3>
      <p>${section[1]}</p>
    </article>
  `).join("");

  document.getElementById("home").classList.add("hidden");
  document.getElementById("detail").classList.remove("hidden");

  document.getElementById("detail-content").innerHTML = `
    <div class="episode-hero" style="--episode-accent: ${data.accent || accent}">
      <div class="episode-label">${category || tag}</div>
      <h1>${title}</h1>
      <p>${data.intro}</p>
      <div class="episode-meta">EUROPAFLIX ORIGINAL <span>•</span> INTERAKTIVE EPISODE</div>
    </div>

    ${visual}

    <div class="episode-section-heading">
      <div class="eyebrow">DIE HINTERGRÜNDE</div>
      <h2>Was steckt dahinter?</h2>
    </div>

    <div class="episode-cards">${sections}</div>

    <div class="episode-end">
      <div>
        <div class="eyebrow">ENDE DER EPISODE</div>
        <h2>Weiter geht's.</h2>
        <p>Entdecke weitere Geschichten aus Europas Kultur- und Kreativwirtschaft.</p>
      </div>
      <button class="primary-button" onclick="showHome()">← Zurück zum Katalog</button>
    </div>
  `;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function revealFact(button) {
  const answer = button.nextElementSibling;
  answer.classList.toggle("hidden");
  button.textContent = answer.classList.contains("hidden")
    ? "Mehr erfahren"
    : "Weniger anzeigen";
}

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
      <div class="challenge-feedback" id="challenge-feedback">Wähle eine Strategie, um die Folgen zu entdecken.</div>
    </section>
  `;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function chooseChallenge(choice, button) {
  document.querySelectorAll(".challenge-option").forEach(option => {
    option.classList.remove("selected");
  });

  button.classList.add("selected");

  const responses = {
    quota: "Du setzt auf Sichtbarkeit: Die 30%-Quote sichert europäischen Werken einen Platz im Katalog. Aber ein Platz im Katalog bedeutet noch nicht automatisch, dass sie auch gefunden werden.",
    funding: "Du setzt auf Förderung: Programme wie Creative Europe MEDIA unterstützen die europäische Filmbranche. Die große Frage ist, wie die Mittel verteilt werden und wer davon profitiert.",
    freedom: "Du setzt auf weniger Regulierung: Plattformen behalten mehr Entscheidungsfreiheit. Das kann aber dazu führen, dass kleinere europäische Produktionen im Wettbewerb schwerer sichtbar werden."
  };

  document.getElementById("challenge-feedback").textContent = responses[choice];
}

renderShelves();
