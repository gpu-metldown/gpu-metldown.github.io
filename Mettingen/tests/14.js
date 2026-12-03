/* Übungstest 14 – Kurztest 30 Minuten: jede Mettingen-Aufgabe einmal */
(function(){
const WF = ["Wahr", "Falsch"];

const bar = (label, val, max, txt) => `<div class="b"><span class="l">${label}</span><span class="t"><i style="width:${Math.round(val / max * 100)}%"></i></span><span class="v">${txt}</span></div>`;

const CHART1 = `
<figure class="chart">
  <figcaption>Wie kommen Studierende zur Hochschule?<br><span>Anteil der Befragten in Prozent*</span></figcaption>
  <div class="bars">
    ${bar("Bus und Bahn", 38, 38, "38 %")}
    ${bar("Fahrrad", 31, 38, "31 %")}
    ${bar("Auto", 17, 38, "17 %")}
    ${bar("zu Fuß", 14, 38, "14 %")}
  </div>
  <div class="src">* eine Antwort pro Person. Übungsdaten.</div>
</figure>`;

const CHART2 = `
<figure class="chart">
  <figcaption>Wo kaufen Studierende hauptsächlich ihre Lebensmittel?<br><span>Anteil der Befragten in Prozent*</span></figcaption>
  <div class="bars">
    ${bar("Discounter", 46, 46, "46 %")}
    ${bar("Supermarkt", 29, 46, "29 %")}
    ${bar("Bioladen", 12, 46, "12 %")}
    ${bar("Wochenmarkt", 8, 46, "8 %")}
    ${bar("online", 5, 46, "5 %")}
  </div>
  <div class="src">* eine Antwort pro Person. Übungsdaten.</div>
</figure>`;

const TEXT = `<h3>Gebraucht statt neu</h3>
  <p>Immer mehr junge Menschen kaufen Kleidung, Möbel und Elektrogeräte gebraucht. Über Apps lassen sich die Sachen schnell und unkompliziert verkaufen. Viele Käufer wollen dabei nicht nur Geld sparen, sondern auch die Umwelt schützen, denn für die Herstellung neuer Produkte werden viel Wasser und Energie benötigt.</p>
  <p>Händler sehen den Trend mit gemischten Gefühlen. Einige große Modeketten haben inzwischen eigene Second-Hand-Bereiche eröffnet. Kleine Geschäfte, die nur neue Ware verkaufen, beklagen dagegen sinkende Umsätze.</p>`;

window.TEST = {
  id: "14",
  kind: "exam",
  minutes: 30,
  intro: `<b>Kurztest für 30 Minuten</b>: alle Aufgabentypen des Mettingen-Tests in der richtigen Reihenfolge (Wahr oder Falsch → Relativpronomen → Aufnahme C-Test → Multiple Choice), aber von jeder Aufgabe <b>nur ein Beispiel</b>. Der C-Test hat 20 Lücken.<br>
    Ideal zum schnellen Wiederholen. Die Grafikdaten sind erfunden.`,
  tasks: [
    /* ---------------- WAHR ODER FALSCH ---------------- */
    { section: "Wahr oder Falsch",
      type: "single", plain: true,
      instr: "Entscheiden Sie anhand der Grafik: Ist die Aussage wahr oder falsch?",
      prompt: CHART1,
      items: [
        { prompt: "Mehr als zwei Drittel der Studierenden fahren mit Bus, Bahn oder Fahrrad zur Hochschule.", options: WF, correct: 0, expl: "38 + 31 = 69 %. Zwei Drittel sind etwa 67 %, also sind 69 % mehr." }
      ]
    },

    /* ---------------- RELATIVPRONOMEN ---------------- */
    { section: "Relativpronomen",
      type: "single",
      instr: "Ergänzen Sie die Lücke durch ein Relativpronomen, indem Sie die richtige Form ankreuzen.",
      items: [
        { prompt: "Meine Mitbewohnerin, ___ Zimmer neben meinem liegt, studiert Medizin.", options: ["dessen", "deren", "der"], correct: 1, expl: "Besitz (<i>ihr</i> Zimmer), Bezugswort feminin → <b>deren</b>. Auch wenn <i>Zimmer</i> neutral ist: Es zählt die Besitzerin!" }
      ]
    },

    /* ---------------- C-TEST ---------------- */
    { section: "Aufnahme C-Test",
      type: "gaps",
      instr: "Vervollständigen Sie die jeweiligen Lücken durch die Eingabe der fehlenden Buchstaben. Achten Sie dabei auf die orthografische und grammatische Korrektheit.",
      hint: "Beispiel: D<u>er</u> Zug na<u>ch</u> Berlin i<u>st</u> heute ga<u>nz</u> pünktlich abgef<u>ahren</u>. Achten Sie bei Wortendungen auf die grammatikalische Anpassung.",
      text: "Kaffee ist das beliebteste Getränk der Deutschen. Im Durchs{chnitt} trinkt je{der} Erwachsene et{wa} drei Tas{sen} pro T{ag}. Besonders a{m} Morgen möc{hten} viele Mens{chen} nicht a{uf} ihren Kaf{fee} verzichten. Frü{her} wurde e{r} meistens z{u} Hause gek{ocht}, heute kau{fen} ihn vi{ele} unterwegs i{n} einem Bec{her}. Das i{st} zwar prak{tisch}, aber dadurch entsteht sehr viel Müll. Deshalb bieten manche Cafés einen Rabatt an, wenn man seinen eigenen Becher mitbringt.",
      expl: "Wichtige Stellen: <i>je<b>der</b> Erwachsene</i> (maskulin), <i>Tas<b>sen</b></i> (Plural), <i>möc<b>hten</b></i> (Plural, viele Menschen), <i>a<b>uf</b> etwas verzichten</i>, <i>e<b>r</b></i> (= der Kaffee), <i>gek<b>ocht</b></i> (Partizip II)."
    },

    /* ---------------- MULTIPLE CHOICE ---------------- */
    { section: "Multiple Choice",
      type: "multi",
      instr: "Beide Sätze sollen sinnvoll miteinander verbunden werden. Kreuzen Sie die richtigen Lösungen an.",
      items: [
        { prompt: "Ich bin müde. Ich gehe noch ins Fitnessstudio.",
          options: ["Weil ich müde bin, gehe ich noch ins Fitnessstudio.", "Obwohl ich müde bin, gehe ich noch ins Fitnessstudio.", "Obwohl ich bin müde, gehe ich noch ins Fitnessstudio.", "Ich bin müde, trotzdem gehe ich noch ins Fitnessstudio."],
          correct: [1, 3], expl: "<b>a</b> ✗ falscher Sinn (Müdigkeit ist kein Grund für Sport). <b>b</b> ✓ <i>obwohl</i> + Verb am Ende. <b>c</b> ✗ nach <i>obwohl</i> Verb ans Ende. <b>d</b> ✓ <i>trotzdem</i> + Verb." }
      ]
    },
    { type: "single",
      instr: "Wie lautet der Satz im Passiv?",
      items: [
        { prompt: "Man hatte die Gäste schon eingeladen.",
          options: ["Die Gäste sind schon eingeladen worden.", "Die Gäste waren schon eingeladen geworden.", "Die Gäste waren schon eingeladen worden.", "Die Gäste wurden schon eingeladen worden."],
          correct: 2, expl: "Plusquamperfekt (<i>hatte … eingeladen</i>) → <b>waren</b> (Plural!) + Partizip II + <b>worden</b>. Nie „geworden“ im Passiv." }
      ]
    },
    { type: "single",
      instr: "Welche Schlussfolgerung lässt sich aus der Grafik ziehen?",
      prompt: CHART2,
      options: [
        "Die meisten Studierenden kaufen ihre Lebensmittel online.",
        "Fast die Hälfte der Studierenden kauft hauptsächlich beim Discounter.",
        "Mehr Studierende kaufen auf dem Wochenmarkt als im Bioladen.",
        "Mehr als ein Drittel der Studierenden kauft im Supermarkt."
      ],
      correct: 1,
      expl: "46 % ist fast die Hälfte. Online sind nur 5 %, Wochenmarkt (8 %) liegt unter Bioladen (12 %), und 29 % ist weniger als ein Drittel."
    },
    { type: "multi",
      instr: "Lesen Sie den Text und entscheiden Sie, welche der unten genannten Aussagen mit dem Inhalt übereinstimmen, und kreuzen Sie diese an.",
      prompt: TEXT, reading: true,
      items: [
        { prompt: "Welche Aussagen stimmen mit dem Text überein?",
          options: [
            "Gebrauchte Sachen werden häufig über Apps verkauft.",
            "Den Käufern geht es nur um den günstigen Preis.",
            "Manche Modeketten verkaufen inzwischen auch gebrauchte Kleidung.",
            "Alle Geschäfte profitieren von diesem Trend."
          ],
          correct: [0, 2],
          expl: "<b>a</b> ✓ „Über Apps lassen sich die Sachen … verkaufen“. <b>b</b> ✗ „nicht nur Geld sparen, sondern auch die Umwelt schützen“. <b>c</b> ✓ eigene Second-Hand-Bereiche. <b>d</b> ✗ Kleine Geschäfte beklagen sinkende Umsätze." }
      ]
    },
    { type: "select",
      instr: "Setzen Sie das passende Reflexivpronomen per Drag-n-Drop in den Satz ein.",
      hint: "Hier als Auswahlliste.",
      bank: ["sich", "mich", "mir", "dich", "uns", "dir", "euch"],
      rows: [
        {s: "Kannst du ___ vorstellen, ein Jahr im Ausland zu leben?", a: "dir", e: "sich (Dativ) etwas vorstellen. <i>du</i> → <b>dir</b>. (Der Infinitivsatz ist das „Etwas“.)"}
      ]
    },
    { type: "select",
      instr: "Welche Adjektive passen zusammen? Ordnen Sie zu.",
      hint: "Gesucht ist das Gegenteil. Nicht alle Wörter passen: Manche gibt es gar nicht, und manche bedeuten etwas anderes.",
      bank: ["schnell", "langsamlos", "zeitlos", "ruhig"],
      rows: [
        {s: "langsam vs. ___", a: "schnell", e: "<b>schnell</b>. „langsamlos“ gibt es nicht; <i>zeitlos</i> gibt es, bedeutet aber „immer modern“."}
      ]
    },
    { type: "select",
      instr: "Ergänzen Sie das Relativpronomen der, die, das in der korrekten Form.",
      bank: ["der", "die", "das", "den", "dem", "deren", "dessen", "denen"],
      rows: [
        {s: "Die Studenten, mit ___ ich in der Bibliothek lerne, kommen aus Marokko.", a: "denen", e: "<i>mit</i> + Dativ Plural → <b>denen</b>."}
      ]
    }
  ]
};
})();
