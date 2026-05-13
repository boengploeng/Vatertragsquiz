const solution = "ALLES GUTE ZUM VATERTAG";
const solutionLetters = solution.replaceAll(" ", "").split("");
const revealOrder = [13, 2, 18, 7, 0, 15, 4, 10, 19, 5, 12, 1, 16, 8, 3, 11, 6, 14, 9, 17];
const topics = [
  "Weilheim", "Handwerk", "Bundeswehr", "Computertechnik", "Elektrotechnik",
  "Transrapid", "Shanghai", "Astronomie", "Nordlichter", "München",
  "Alter Peter", "Popkultur", "Technik 1979", "Physik", "Vatertag",
  "Zeitgeschichte", "Apollo 11", "Literatur", "Relativität", "Vatertag"
];

const questions = [
  {
    question: "Warum trägt die Lohgasse in Weilheim diesen spezifischen Namen?",
    answers: [
      "Weil dort im 18. Jahrhundert städtische Lohnschreiber die Abgaben verwalteten.",
      "Da dort die Lohgerber ansässig waren, die zur Lederherstellung Lohe aus Baumrinde verwendeten.",
      "Weil dort Schmieden standen, deren Feuer ständig Funken sprühten."
    ],
    correct: 1
  },
  {
    question: "Was war die primäre Aufgabe eines Handwerkers, der im Spätmittelalter als Plattner bezeichnet wurde?",
    answers: [
      "Die Fertigung von maßgeschneiderten Plattenpanzern und Harnischen.",
      "Die Herstellung von Bodenplatten und Fliesen für den Kirchenbau.",
      "Das Walzen dünner Blechplatten als Schreibunterlage in Kanzleien."
    ],
    correct: 0
  },
  {
    question: "Welcher hochrangige deutsche Offizier begann seine Karriere 1966 in der Rommel-Kaserne in Dornstadt?",
    answers: [
      "Klaus Naumann, der spätere Vorsitzende des NATO-Militärausschusses.",
      "Volker Wieker, der am längsten amtierende Generalinspekteur.",
      "Wolfgang Schneiderhan, der 14. Generalinspekteur der Bundeswehr."
    ],
    correct: 2
  },
  {
    question: "Wie lautet der Name des von Heinz Zemanek entwickelten Rechners, der als einer der ersten transistorisierten Computer der Welt Geschichte schrieb?",
    answers: ["Wiener Wirbelwind.", "Mailüfterl.", "Donau-Digitalis."],
    correct: 1
  },
  {
    question: "Wie verändert sich die elektrische Leistung in einem Stromkreis, wenn man bei gleichbleibendem Widerstand die Spannung verdoppelt?",
    answers: [
      "Die Leistung bleibt gleich, da der Widerstand den Strom begrenzt.",
      "Die Leistung verdoppelt sich proportional zur Spannung.",
      "Die Leistung vervierfacht sich, da sich mit der Spannung auch der Strom verdoppelt."
    ],
    correct: 2
  },
  {
    question: "Welchen technischen Vorteil besaß der Transrapid gegenüber herkömmlichen Rad-Schiene-Zügen wie dem ICE in Bezug auf die Trassenführung in hügeligem Gelände?",
    answers: [
      "Er konnte Kurvenradien von unter 100 Metern bei Vollgeschwindigkeit durchfahren.",
      "Er konnte Steigungen von bis zu 10 Prozent bewältigen, was mehr als doppelt so viel ist wie bei einem ICE 3.",
      "Er konnte durch einen eingebauten Raketenantrieb Steigungen ohne Energieverlust aus dem Stromnetz überwinden."
    ],
    correct: 1
  },
  {
    question: "Mit welcher Geschwindigkeit verkehrt der Transrapid in Shanghai im regulären Hochgeschwindigkeitsmodus zwischen Flughafen Pudong und Stadt?",
    answers: ["431 km/h.", "350 km/h.", "505 km/h."],
    correct: 0
  },
  {
    question: "Welches Rekord-Instrument befindet sich auf dem Roque de los Muchachos auf La Palma?",
    answers: [
      "Das größte Radioteleskop der Welt mit 100 Metern Durchmesser.",
      "Ein Neutrino-Observatorium in einer tiefen Höhle unter dem Vulkangestein.",
      "Das Gran Telescopio Canarias, das weltweit größte optische Einzelspiegelteleskop."
    ],
    correct: 2
  },
  {
    question: "Warum leuchten Nordlichter in extremen Höhen über 200 km oft tiefrot, während sie tiefer grün erscheinen?",
    answers: [
      "Weil Sauerstoff in der Höhe thermisch glüht wie eine Herdplatte.",
      "Weil angeregter Sauerstoff in dünner Luft lange braucht, um Energie abzugeben.",
      "Weil rotes Sonnenlicht an Stickstoffmolekülen reflektiert wird."
    ],
    correct: 1
  },
  {
    question: "Welcher weltberühmte Physiker arbeitete als Jugendlicher auf dem Oktoberfest und schraubte dort Glühlampen ein?",
    answers: ["Albert Einstein.", "Max Planck.", "Werner Heisenberg."],
    correct: 0
  },
  {
    question: "Was ist der wahre Grund dafür, dass das Turmkreuz des Alten Peter in München um 90 Grad gedreht auf der Spitze sitzt?",
    answers: [
      "Es ist ein geheimes Zeichen der Maurerzunft.",
      "Es erinnert an die verkehrte Kreuzigung des Heiligen Petrus.",
      "Um dem starken Westwind weniger Angriffsfläche zu bieten."
    ],
    correct: 2
  },
  {
    question: "Welche weltbekannte Comic-Serie feierte im Oktober 1950 ihre Premiere in US-Zeitungen?",
    answers: ["Micky Maus.", "Die Peanuts mit Charlie Brown.", "Asterix und Obelix."],
    correct: 1
  },
  {
    question: "Welches bahnbrechende Gerät der Unterhaltungselektronik kam 1979 auf den Markt und veränderte das Freizeitverhalten von Millionen Menschen?",
    answers: ["Der Sony Walkman.", "Der Apple II Computer.", "Der erste VHS-Videorekorder."],
    correct: 0
  },
  {
    question: "Für welche technologische Entwicklung erhielten Bloembergen und Schawlow 1981 den Nobelpreis für Physik?",
    answers: [
      "Für die Erfindung des ersten Mikroprozessors.",
      "Für die Entdeckung der kosmischen Hintergrundstrahlung.",
      "Für ihre Pionierarbeit in der Laserspektroskopie."
    ],
    correct: 2
  },
  {
    question: "Was war die ursprüngliche Motivation von Sonora Louisa Dodd, als sie 1910 in den USA den Vorläufer des heutigen Vatertags ins Leben rief?",
    answers: [
      "Sie wollte den Absatz von Tabakwaren und Spirituosen ankurbeln.",
      "Sie wollte ihren Vater ehren, der nach dem Tod seiner Frau sechs Kinder allein großgezogen hatte.",
      "Es war eine Protestaktion gegen die Einführung des Muttertags."
    ],
    correct: 1
  },
  {
    question: "Wer war der verantwortliche DDR-Offizier an der Bornholmer Straße, der am 9. November 1989 eigenmächtig die Grenze öffnete?",
    answers: ["Harald Jäger.", "Günter Schabowski.", "Heinz Schäfer."],
    correct: 0
  },
  {
    question: "Welches Schicksal teilte Michael Collins während der historischen ersten Mondlandung von Apollo 11?",
    answers: [
      "Er musste die Mission vorzeitig abbrechen, weil der Sauerstoff knapp wurde.",
      "Er war der erste Mensch, der auf der Rückseite des Mondes landete.",
      "Er umkreiste den Mond allein im Kommandomodul und hatte zeitweise keinen Funkkontakt zur Menschheit."
    ],
    correct: 2
  },
  {
    question: "Was war 1972 die offizielle Begründung für den Literaturnobelpreis an Heinrich Böll?",
    answers: [
      "Seine mutige Berichterstattung als Kriegsreporter.",
      "Seine Erneuerung der deutschen Literatur durch zeitgeschichtlichen Weitblick und Einfühlungsvermögen.",
      "Sein lebenslanges Engagement für den Katholizismus."
    ],
    correct: 1
  },
  {
    question: "Wenn ein Zwilling mit 99,5 % der Lichtgeschwindigkeit für 10 Jahre Bordzeit reist: Wie viele Jahre sind für seinen Bruder auf der Erde etwa vergangen?",
    answers: ["Etwa 12 Jahre.", "Etwa 1.000 Jahre.", "Etwa 100 Jahre."],
    correct: 2
  },
  {
    question: "Seit welchem Jahr ist Christi Himmelfahrt in Deutschland gesetzlicher Feiertag und damit eng mit der Vatertags-Tradition verbunden?",
    answers: ["1934.", "1910.", "1950."],
    correct: 0
  }
];

let currentIndex = 0;
let score = 0;
let revealed = Array(questions.length).fill(false);
let answered = false;

const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const finalScreen = document.querySelector("#final-screen");
const startButton = document.querySelector("#start-button");
const nextButton = document.querySelector("#next-button");
const restartButton = document.querySelector("#restart-button");
const counter = document.querySelector("#question-counter");
const scoreValue = document.querySelector("#score-value");
const progressFill = document.querySelector("#progress-fill");
const letterStrip = document.querySelector("#letter-strip");
const topicChip = document.querySelector("#topic-chip");
const letterPreview = document.querySelector("#letter-preview");
const questionText = document.querySelector("#question-text");
const answerList = document.querySelector("#answer-list");
const feedbackBox = document.querySelector("#feedback-box");
const feedbackTitle = document.querySelector("#feedback-title");
const feedbackText = document.querySelector("#feedback-text");
const wheelBoard = document.querySelector("#wheel-board");
const finalSubtitle = document.querySelector("#final-subtitle");
const solutionForm = document.querySelector("#solution-form");
const solutionInput = document.querySelector("#solution-input");
const solutionFeedback = document.querySelector("#solution-feedback");
const celebration = document.querySelector("#celebration");
const confettiLayer = document.querySelector("#confetti-layer");

function renderLetters(target, final = false) {
  target.innerHTML = "";
  solutionLetters.forEach((letter, index) => {
    const cell = document.createElement("span");
    cell.className = "letter-cell";
    if ([4, 8, 11].includes(index)) cell.classList.add("space-after");

    if (revealed[index]) {
      cell.textContent = letter;
      cell.classList.add("revealed");
    } else {
      cell.textContent = final ? "?" : "";
      cell.classList.add("missing");
    }
    target.append(cell);
  });
}

function renderQuestion() {
  answered = false;
  const question = questions[currentIndex];
  counter.textContent = `Frage ${currentIndex + 1} von ${questions.length}`;
  scoreValue.textContent = score;
  progressFill.style.width = `${(currentIndex / questions.length) * 100}%`;
  topicChip.textContent = topics[currentIndex];
  letterPreview.textContent = `Buchstabe ${currentIndex + 1} zu gewinnen`;
  questionText.textContent = question.question;
  feedbackBox.className = "feedback hidden";
  answerList.innerHTML = "";

  question.answers.forEach((answer, answerIndex) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = `${String.fromCharCode(65 + answerIndex)}) ${answer}`;
    button.addEventListener("click", () => handleAnswer(answerIndex));
    answerList.append(button);
  });

  renderLetters(letterStrip);
}

function handleAnswer(answerIndex) {
  if (answered) return;
  answered = true;
  const question = questions[currentIndex];
  const isCorrect = answerIndex === question.correct;

  [...answerList.children].forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add("correct");
    if (index === answerIndex && !isCorrect) button.classList.add("wrong");
  });

  if (isCorrect) {
    const revealIndex = revealOrder[currentIndex];
    score += 1;
    revealed[revealIndex] = true;
    scoreValue.textContent = score;
    feedbackTitle.textContent = `Richtig. Buchstabe ${solutionLetters[revealIndex]} gehört dir.`;
    feedbackText.textContent = "";
    feedbackBox.className = "feedback good";
    renderLetters(letterStrip);
    burstConfetti(28);
  } else {
    feedbackTitle.textContent = "Leider falsch.";
    feedbackText.textContent = "";
    feedbackBox.className = "feedback bad";
  }
}

function showFinal() {
  quizScreen.classList.add("hidden");
  finalScreen.classList.remove("hidden");
  progressFill.style.width = "100%";
  const missing = questions.length - score;
  finalSubtitle.textContent = missing === 0
    ? "Alle Buchstaben sind eingesammelt. Das ist ein lupenreiner Vatertagsdurchmarsch."
    : `${score} von ${questions.length} Buchstaben sind aufgedeckt. Die übrigen darfst du jetzt kombinieren.`;
  renderLetters(wheelBoard, true);
  if (missing === 0) {
    revealCelebration();
  }
}

function normalize(text) {
  return text
    .toUpperCase()
    .replaceAll("Ä", "AE")
    .replaceAll("Ö", "OE")
    .replaceAll("Ü", "UE")
    .replaceAll("ß", "SS")
    .replace(/[^A-Z]/g, "");
}

function revealCelebration() {
  revealed = Array(questions.length).fill(true);
  renderLetters(wheelBoard, true);
  solutionFeedback.textContent = "Richtig gelöst. Bühne frei fürs Finale.";
  solutionFeedback.style.color = "var(--green)";
  celebration.classList.remove("hidden");
  burstConfetti(120);
  celebration.scrollIntoView({ behavior: "smooth", block: "center" });
}

function burstConfetti(amount) {
  const colors = ["#ef6f61", "#f5b842", "#20a873", "#2f80ed", "#7056d9"];
  for (let i = 0; i < amount; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 240}ms`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    confettiLayer.append(piece);
    setTimeout(() => piece.remove(), 1300);
  }
}

startButton.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  renderQuestion();
});

nextButton.addEventListener("click", () => {
  if (currentIndex < questions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showFinal();
  }
});

solutionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (normalize(solutionInput.value) === normalize(solution)) {
    revealCelebration();
  } else {
    solutionFeedback.textContent = "Noch nicht ganz. Denk an den Anlass, dann wird es warm.";
    solutionFeedback.style.color = "var(--coral)";
  }
});

restartButton.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  revealed = Array(questions.length).fill(false);
  solutionInput.value = "";
  solutionFeedback.textContent = "";
  celebration.classList.add("hidden");
  finalScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});
