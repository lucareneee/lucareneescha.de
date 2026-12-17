// EUROPAFLIX – Story-Quiz "Hol dir die Förderung"
// Wird NACH europa.js geladen und nutzt dessen Funktionen.

const quizSzenen = [
  {
    titel: "Das Konto ist fast leer",
    text: "Du leitest eine kleine Produktionsfirma in Berlin. Deine erste Doku lief sogar im Ausland. Jetzt hast du drei neue Ideen: zwei Dokus und einen Spielfilm, aber kein Geld für die Entwicklung. Wo suchst du?",
    wahl: [
      ["Bei Erasmus+", 0, "Erasmus+ ist vor allem für Bildung, Jugend und Sport gedacht."],
      ["Bei Creative Europe MEDIA", 2, "Richtig. MEDIA ist der Teil von Creative Europe für Film und audiovisuelle Medien."],
      ["Bei Horizon Europe", 0, "Horizon Europe ist das EU-Programm für Forschung und Innovation."]
    ]
  },
  {
    titel: "Die richtige Förderlinie",
    text: "Deine Kollegin Sam legt dir die Ausschreibungen auf den Tisch. „Welche nehmen wir für unsere drei Projekte?“",
    wahl: [
      ["Mini-Slate: Paket aus 2 bis 3 Werken", 2, "Passt. Diese Linie ist für kleinere Projektpakete gedacht."],
      ["Slate: Paket aus 3 bis 5 Werken", 1, "Bei drei Werken formal denkbar, aber auf größere Pakete ausgerichtet."],
      ["Jedes Projekt irgendwo einzeln einreichen, Hauptsache schnell", 0, "Ohne passende Ausschreibung hat ein Antrag kaum Chancen."]
    ]
  },
  {
    titel: "Ein Anruf vom Sender",
    text: "„Wir übernehmen 60 % eurer Firma. Das Geld ist nächste Woche da.“ Die Miete ist fällig. Was tust du?",
    wahl: [
      ["Annehmen", 0, "Damit kontrolliert ein Sender deine Firma. Du giltst nicht mehr als unabhängig und darfst dich nicht bewerben.", true],
      ["Ablehnen und den Antrag stellen", 2, "Du bleibst unabhängig. Finanziell wird es aber eng."],
      ["Keine Anteile, aber über eine Lizenz für einen Film verhandeln", 2, "Klug: Deine Firma gehört weiter dir. Die Vertragsdetails solltest du prüfen lassen."]
    ]
  },
  {
    titel: "Nachts am Antrag",
    text: "Die Seiten sind begrenzt, die Frist rückt näher. Worauf legst du den Schwerpunkt?",
    wahl: [
      ["Europäisches Publikum, Vielfalt und Nachhaltigkeit mit konkretem Plan", 2, "Stark. Darauf achtet die Ausschreibung."],
      ["Möglichst berühmte Namen aufzählen", 0, "Namen ersetzen kein Konzept."],
      ["Alles auf die Berliner Kiez-Premiere ausrichten", 0, "Gefragt sind Werke, die auch über Grenzen hinweg ankommen können."]
    ]
  },
  {
    titel: "17. September, 16:40 Uhr",
    text: "Um 17 Uhr (Brüsseler Zeit) ist Schluss. Wie reichst du ein?",
    wahl: [
      ["Per Post an das EU-Parlament", 0, "Anträge per Post werden nicht angenommen. Zum Glück hält Sam dich noch auf und ihr ladet alles online hoch."],
      ["Online über das Funding & Tenders Portal", 2, "Hochgeladen. Durchatmen."],
      ["Per E-Mail an den Rat der EU", 0, "Der falsche Weg. Sam rettet dich in letzter Minute mit dem Online-Portal."]
    ]
  },
  {
    titel: "Das große Warten",
    text: "Das Ergebnis kommt laut Zeitplan erst im März 2027, der Vertrag im Juni. Wie überbrückst du die Zeit?",
    wahl: [
      ["Kleine Aufträge annehmen und regionale Förderung prüfen", 2, "Guter Plan. Für kleine Firmen ist diese Wartezeit eine echte Belastung."],
      ["Das Geld schon fest ausgeben", 0, "Riskant: Noch ist nichts zugesagt."],
      ["Einfach abwarten", 1, "Möglich, aber deine Rechnungen warten nicht."]
    ]
  }
];

let quizNr = 0;
let quizPunkte = 0;
let quizRaus = false;

function openQuiz() {
  quizNr = 0;
  quizPunkte = 0;
  quizRaus = false;

  document.getElementById("home").classList.add("hidden");
  document.getElementById("detail").classList.remove("hidden");
  currentEpisodeIndex = -1;
  updateEpisodeNav(false);

  document.getElementById("detail-content").innerHTML = `
    <div class="episode-hero" style="--episode-accent: #c99aff">
      <div class="episode-label">EUROPAFLIX INTERACTIVE</div>
      <h1>HOL DIR DIE FÖRDERUNG.</h1>
      <p>Eine kleine Firma, drei Ideen, sechs Entscheidungen. Kommt dein Antrag durch?</p>
    </div>
    <section class="episode-visual" id="quiz-buehne" aria-live="polite"></section>
  `;

  zeigeSzene();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function zeigeSzene() {
  const szene = quizSzenen[quizNr];
  const buehne = document.getElementById("quiz-buehne");
  const chance = Math.round(quizPunkte / (quizSzenen.length * 2) * 100);

  buehne.innerHTML = `
    <div class="visual-heading">
      <span>SZENE ${quizNr + 1} VON ${quizSzenen.length}</span>
      <strong>FÖRDERCHANCE (SPIELWERT): ${chance} %</strong>
    </div>
    <div class="quiz-meter"><div style="width:${chance}%"></div></div>
    <h2>${szene.titel}</h2>
    <p class="quiz-text">${szene.text}</p>
    <div class="quiz-wahl">
      ${szene.wahl.map((w, i) => `<button type="button" class="challenge-option" data-i="${i}">${w[0]}</button>`).join("")}
    </div>
  `;

  buehne.querySelectorAll(".challenge-option").forEach(knopf => {
    knopf.addEventListener("click", () => waehle(knopf));
  });
}

function waehle(knopf) {
  const buehne = document.getElementById("quiz-buehne");
  const [, punkte, folge, raus] = quizSzenen[quizNr].wahl[knopf.dataset.i];

  buehne.querySelectorAll(".challenge-option").forEach(k => k.disabled = true);
  knopf.classList.add("selected");
  quizPunkte += punkte;
  if (raus) quizRaus = true;

  const letzte = quizRaus || quizNr === quizSzenen.length - 1;

  buehne.insertAdjacentHTML("beforeend", `
    <div class="challenge-feedback">${folge}</div>
    <button type="button" class="primary-button quiz-weiter">${letzte ? "Post aus Brüssel öffnen" : "Nächste Szene"}</button>
  `);

  buehne.querySelector(".quiz-weiter").addEventListener("click", () => {
    if (letzte) return zeigeBrief();
    quizNr++;
    zeigeSzene();
    buehne.scrollIntoView({ behavior: "smooth" });
  });
}

function zeigeBrief() {
  const buehne = document.getElementById("quiz-buehne");
  const zusage = !quizRaus && quizPunkte >= 9;

  let grund = "Dein Antrag hatte zu viele Lücken. Viele Projekte konkurrieren um das Geld.";
  if (quizRaus) grund = "Deine Firma wird von einem Sender kontrolliert und ist damit nicht antragsberechtigt.";
  if (zusage) grund = "Dein Konzept passt zur Ausschreibung. In echt wäre trotzdem keine Zusage garantiert.";

  buehne.innerHTML = `
    <div class="quiz-brief ${zusage ? "zusage" : "absage"}">
      <div class="eyebrow">POST AUS BRÜSSEL</div>
      <h2>${zusage ? "Zusage!" : "Leider eine Absage."}</h2>
      <p>${grund}</p>
      <small>Vereinfachtes Spiel nach der Ausschreibung 2026, kein echter Bescheid.</small>
    </div>
    <div class="quiz-ende">
      <button type="button" class="primary-button quiz-mehr">Mehr erfahren? Zum Thema Funding</button>
      <button type="button" class="secondary-button quiz-neu">Nochmal spielen</button>
    </div>
  `;

  buehne.querySelector(".quiz-mehr").addEventListener("click", () => {
    openEpisode("Creative Europe: MEDIA", "#c99aff", "EU FUNDING", "", "03 — THE EUROPEAN FILM INDUSTRY");
  });
  buehne.querySelector(".quiz-neu").addEventListener("click", openQuiz);
  buehne.scrollIntoView({ behavior: "smooth" });
}
