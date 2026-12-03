/* Übungstest 16 – genau wie der Online-Aufnahmetest Mettingen, normal bis schwer */
(function(){
const WF = ["Wahr", "Falsch"];

const bar = (label, val, max, txt) => `<div class="b"><span class="l">${label}</span><span class="t"><i style="width:${Math.round(val / max * 100)}%"></i></span><span class="v">${txt}</span></div>`;

const CHART1 = `
<figure class="chart">
  <figcaption>Wie viele Bücher haben Sie im letzten Jahr gelesen?<br><span>Anteil der Befragten in Prozent*</span></figcaption>
  <div class="bars">
    ${bar("keins", 18, 29, "18 %")}
    ${bar("1 bis 3", 29, 29, "29 %")}
    ${bar("4 bis 6", 24, 29, "24 %")}
    ${bar("7 bis 12", 17, 29, "17 %")}
    ${bar("mehr als 12", 12, 29, "12 %")}
  </div>
  <div class="src">* Basis: 1.000 Erwachsene; eine Antwort pro Person. Übungsdaten.</div>
</figure>`;

const CHART2 = `
<figure class="chart">
  <figcaption>Wie kommen Berufspendler zur Arbeit?<br><span>Anteil in Prozent*</span></figcaption>
  <div class="bars">
    ${bar("Auto", 64, 64, "64 %")}
    ${bar("Bus und Bahn", 16, 64, "16 %")}
    ${bar("Fahrrad", 11, 64, "11 %")}
    ${bar("zu Fuß", 7, 64, "7 %")}
    ${bar("Sonstiges", 2, 64, "2 %")}
  </div>
  <div class="src">* eine Antwort pro Person. Übungsdaten.</div>
</figure>`;

const TEXT = `<h3>Einfach mal offline</h3>
  <p>Viele Menschen schauen mehrmals pro Stunde auf ihr Smartphone. Immer mehr haben das Gefühl, ständig erreichbar sein zu müssen, und fühlen sich dadurch gestresst. Ein Trend, der darauf reagiert, heißt „Digital Detox“: Man verzichtet bewusst für eine bestimmte Zeit auf Handy, Computer und soziale Medien.</p>
  <p>Manche Hotels bieten inzwischen spezielle Angebote an, bei denen die Gäste ihr Smartphone bei der Ankunft an der Rezeption abgeben. Andere Menschen schalten einfach jeden Abend ab 20 Uhr ihr Handy aus oder legen einen handyfreien Sonntag ein.</p>
  <p>Ob eine digitale Pause wirklich langfristig hilft, ist unter Fachleuten allerdings umstritten. Einige Studien zeigen, dass sich die Teilnehmer danach entspannter fühlen. Andere Forscher meinen, es sei sinnvoller, den Umgang mit dem Smartphone im Alltag dauerhaft zu verändern, statt nur für kurze Zeit darauf zu verzichten.</p>`;

window.TEST = {
  id: "16",
  kind: "exam",
  minutes: 45,
  intro: `Aufbau <b>genau wie der echte Online-Aufnahmetest in Mettingen</b>: Wahr oder Falsch → Relativpronomen → Aufnahme C-Test → Multiple Choice.<br>
    Zeit: <b>45 Minuten</b>. Niveau: <b>normal bis schwer</b>. In jedem Teil beginnen die Aufgaben leichter und werden nach hinten schwerer. Die Grafikdaten sind erfunden.`,
  tasks: [
    /* ---------------- WAHR ODER FALSCH ---------------- */
    { section: "Wahr oder Falsch",
      type: "single", plain: true,
      instr: "Entscheiden Sie anhand der Grafik: Ist die Aussage wahr oder falsch?",
      prompt: CHART1,
      items: [
        { prompt: "Die Grafik zeigt Prozentangaben.", options: WF, correct: 0, expl: "Alle Werte sind in Prozent (%)." },
        { prompt: "Die größte Gruppe hat ein bis drei Bücher gelesen.", options: WF, correct: 0, expl: "29 %, der höchste Wert." },
        { prompt: "Jeder Befragte hat mindestens ein Buch gelesen.", options: WF, correct: 1, expl: "18 % haben <b>keins</b> gelesen." },
        { prompt: "Mehr Befragte haben vier bis sechs Bücher gelesen als sieben bis zwölf.", options: WF, correct: 0, expl: "24 % &gt; 17 %." },
        { prompt: "Die Befragten konnten mehrere Antworten geben.", options: WF, correct: 1, expl: "„eine Antwort pro Person“." },
        { prompt: "Die Werte ergeben zusammen 100 Prozent.", options: WF, correct: 0, expl: "18 + 29 + 24 + 17 + 12 = 100." },
        { prompt: "Fast ein Fünftel der Befragten hat gar kein Buch gelesen.", options: WF, correct: 0, expl: "18 % ≈ fast 20 % = ein Fünftel." },
        { prompt: "Mehr als die Hälfte der Befragten hat höchstens drei Bücher gelesen.", options: WF, correct: 1, expl: "„höchstens drei“ = keins + 1 bis 3 = 18 + 29 = 47 %, also weniger als die Hälfte." },
        { prompt: "Etwa jeder Achte hat mehr als zwölf Bücher gelesen.", options: WF, correct: 0, expl: "Ein Achtel = 12,5 %. 12 % ≈ jeder Achte." },
        { prompt: "Mehr als ein Drittel der Befragten hat mindestens sieben Bücher gelesen.", options: WF, correct: 1, expl: "„mindestens sieben“ = 7 bis 12 + mehr als 12 = 17 + 12 = 29 %. Ein Drittel wären etwa 33 %." }
      ]
    },

    /* ---------------- RELATIVPRONOMEN ---------------- */
    { section: "Relativpronomen",
      type: "single",
      instr: "Ergänzen Sie die Lücken durch ein Relativpronomen, indem Sie die richtige Form ankreuzen.",
      items: [
        { prompt: "Der Mann, ___ dort an der Tür steht, ist mein Lehrer.", options: ["der", "den", "dem"], correct: 0, expl: "Subjekt im Relativsatz, maskulin → <b>der</b>." },
        { prompt: "Die Tasche, ___ ich gestern gekauft habe, war ziemlich teuer.", options: ["der", "die", "deren"], correct: 1, expl: "<i>etwas</i> kaufen → Akkusativ feminin → <b>die</b>." },
        { prompt: "Das Kind, ___ ich bei den Hausaufgaben geholfen habe, ist sehr klug.", options: ["das", "dem", "dessen"], correct: 1, expl: "<i>jemandem</i> helfen → Dativ neutral → <b>dem</b>." },
        { prompt: "Die Freunde, mit ___ ich in den Urlaub fahre, kenne ich seit der Schule.", options: ["die", "denen", "deren"], correct: 1, expl: "<i>mit</i> + Dativ Plural → <b>denen</b>." },
        { prompt: "Die Frau, ___ Sohn in meiner Klasse ist, arbeitet als Ärztin.", options: ["deren", "dessen", "der"], correct: 0, expl: "Besitz (<i>ihr</i> Sohn), Bezugswort feminin → <b>deren</b>. Es zählt die Frau, nicht der Sohn!" },
        { prompt: "Der Film, über ___ alle sprechen, läuft jetzt im Kino.", options: ["den", "dem", "dessen"], correct: 0, expl: "sprechen <i>über</i> + Akkusativ, maskulin → <b>den</b>." },
        { prompt: "Die Stadt, in ___ ich aufgewachsen bin, liegt am Meer.", options: ["die", "der", "deren"], correct: 1, expl: "<i>in</i> + Dativ (wo?), feminin → <b>der</b>." },
        { prompt: "Der Nachbar, ___ Garten so schön ist, gewinnt jedes Jahr einen Preis.", options: ["deren", "dessen", "dem"], correct: 1, expl: "Besitz (<i>sein</i> Garten), maskulin → <b>dessen</b>." },
        { prompt: "Es gibt nichts, ___ ich lieber mache als lesen.", options: ["was", "das", "dem"], correct: 0, expl: "Nach <i>nichts, alles, etwas, vieles</i> → <b>was</b>." },
        { prompt: "Die Kollegen, auf ___ Unterstützung ich gehofft hatte, waren alle im Urlaub.", options: ["deren", "denen", "die"], correct: 0, expl: "<i>auf</i> gehört zu <i>Unterstützung</i>: auf <i>ihre</i> Unterstützung → Besitz, Plural → <b>deren</b>." }
      ]
    },

    /* ---------------- C-TEST ---------------- */
    { section: "Aufnahme C-Test",
      type: "gaps",
      instr: "Vervollständigen Sie die jeweiligen Lücken durch die Eingabe der fehlenden Buchstaben. Achten Sie dabei auf die orthografische und grammatische Korrektheit.",
      hint: "Beispiel: D<u>er</u> Zug na<u>ch</u> Berlin i<u>st</u> heute ga<u>nz</u> pünktlich abgef<u>ahren</u>. Achten Sie bei Wortendungen auf die grammatikalische Anpassung.",
      text: "In vielen deutschen Großstädten ist es schwierig geworden, eine bezahlbare Wohnung zu finden. Besonders Studi{erende} und ju{nge} Familien ha{ben} oft ke{ine} Chance a{uf} dem Wohnun{gsmarkt}. Zu ei{ner} Besichtigung kom{men} manchmal me{hr} als hun{dert} Interessenten. D{ie} Mieten si{nd} in d{en} letzten Jah{ren} stark gest{iegen}, während d{ie} Einkommen ka{um} gewachsen si{nd}. Viele Mens{chen} geben des{halb} fast d{ie} Hälfte ih{res} Gehalts f{ür} die Mi{ete} aus. Man{che} ziehen i{n} kleinere Or{te} am Ra{nd} der Stä{dte}, wo d{as} Wohnen güns{tiger} ist. Da{für} müssen s{ie} jedoch län{gere} Wege z{ur} Arbeit i{n} Kauf neh{men}. Die Pol{itik} versucht, m{it} dem B{au} neuer Wohnungen gegenzusteuern, doch das dauert oft viele Jahre.",
      expl: "Wichtige Stellen: <i>ju<b>nge</b> Familien</i> (Plural ohne Artikel), <i>zu ei<b>ner</b> Besichtigung</i> (Dativ feminin), <i>in d<b>en</b> letzten Jah<b>ren</b></i> (Dativ Plural!), <i>gest<b>iegen</b></i> (steigen – gestiegen), <i>die Hälfte ih<b>res</b> Gehalts</i> (Genitiv), <i>Or<b>te</b></i> (Plural von Ort), <i>Stä<b>dte</b></i>, <i>güns<b>tiger</b></i> (Komparativ), <i>z<b>ur</b> Arbeit</i> (zu + der)."
    },

    /* ---------------- MULTIPLE CHOICE ---------------- */
    { section: "Multiple Choice",
      type: "multi",
      instr: "Beide Sätze sollen sinnvoll miteinander verbunden werden. Kreuzen Sie die richtigen Lösungen an.",
      items: [
        { prompt: "Es regnet. Wir machen einen Ausflug.",
          options: ["Weil es regnet, machen wir einen Ausflug.", "Obwohl es regnet, machen wir einen Ausflug.", "Es regnet, trotzdem machen wir einen Ausflug.", "Obwohl es regnet, wir machen einen Ausflug."],
          correct: [1, 2], expl: "<b>a</b> ✗ Regen ist kein Grund für einen Ausflug. <b>b</b> ✓ Gegensatz mit <i>obwohl</i>. <b>c</b> ✓ <i>trotzdem</i> + Verb. <b>d</b> ✗ nach dem Nebensatz kommt sofort das Verb: „…, <b>machen</b> wir“." },
        { prompt: "Der Zug hatte Verspätung. Ich bin zu spät zur Prüfung gekommen.",
          options: ["Weil der Zug Verspätung hatte, bin ich zu spät zur Prüfung gekommen.", "Der Zug hatte Verspätung, deshalb ich bin zu spät zur Prüfung gekommen.", "Trotz der Verspätung des Zuges bin ich zu spät zur Prüfung gekommen.", "Wegen der Verspätung des Zuges bin ich zu spät zur Prüfung gekommen."],
          correct: [0, 3], expl: "<b>a</b> ✓ Grund mit <i>weil</i>. <b>b</b> ✗ nach <i>deshalb</i> sofort das Verb: „deshalb <b>bin</b> ich“. <b>c</b> ✗ <i>trotz</i> = Gegensatz. <b>d</b> ✓ <i>wegen</i> + Genitiv = Grund." }
      ]
    },
    { type: "single",
      instr: "Wie lautet der Satz im Passiv?",
      items: [
        { prompt: "Der Hausmeister repariert die Heizung.",
          options: ["Die Heizung wird vom Hausmeister repariert.", "Die Heizung ist vom Hausmeister repariert worden.", "Die Heizung wurde vom Hausmeister repariert.", "Die Heizung wird vom Hausmeister repariert worden."],
          correct: 0, expl: "Präsens → <b>wird</b> + Partizip II. (b) ist Perfekt, (c) Präteritum, also eine andere Zeit." },
        { prompt: "Man hat die Bewerbungen schon geprüft.",
          options: ["Die Bewerbungen haben schon geprüft worden.", "Die Bewerbungen sind schon geprüft geworden.", "Die Bewerbung ist schon geprüft worden.", "Die Bewerbungen sind schon geprüft worden."],
          correct: 3, expl: "Perfekt → <b>sind</b> (Plural!) + Partizip II + <b>worden</b>. (c) ✗ Singular, aber im Satz steht <i>die Bewerbungen</i>." }
      ]
    },
    { type: "single",
      instr: "Welche Schlussfolgerung lässt sich aus der Grafik ziehen?",
      prompt: CHART2,
      options: [
        "Die Hälfte der Pendler fährt mit Bus und Bahn.",
        "Fast zwei Drittel der Pendler fahren mit dem Auto zur Arbeit.",
        "Mehr Pendler gehen zu Fuß, als mit dem Fahrrad zu fahren.",
        "Jeder vierte Pendler fährt mit dem Fahrrad."
      ],
      correct: 1,
      expl: "64 % ≈ fast 67 % = zwei Drittel. Bus und Bahn sind nur 16 %, zu Fuß (7 %) &lt; Fahrrad (11 %), und 11 % ist kein Viertel."
    },
    { type: "multi",
      instr: "Lesen Sie den Text und entscheiden Sie, welche der unten genannten Aussagen mit dem Inhalt übereinstimmen, und kreuzen Sie diese an.",
      prompt: TEXT, reading: true,
      items: [
        { prompt: "Welche Aussagen stimmen mit dem Text überein?",
          options: [
            "Viele Menschen fühlen sich durch die ständige Erreichbarkeit gestresst.",
            "Beim Digital Detox verzichtet man für immer auf das Smartphone.",
            "In manchen Hotels geben die Gäste ihr Handy bei der Ankunft ab.",
            "Alle Experten sind überzeugt, dass Digital Detox langfristig hilft.",
            "Einige Forscher halten es für besser, den Umgang mit dem Handy im Alltag dauerhaft zu ändern.",
            "Handyfreie Sonntage sind in Deutschland gesetzlich vorgeschrieben."
          ],
          correct: [0, 2, 4],
          expl: "<b>a</b> ✓ „fühlen sich dadurch gestresst“. <b>b</b> ✗ nur „für eine bestimmte Zeit“. <b>c</b> ✓ „an der Rezeption abgeben“. <b>d</b> ✗ „unter Fachleuten allerdings umstritten“. <b>e</b> ✓ „sinnvoller, den Umgang … dauerhaft zu verändern“. <b>f</b> ✗ steht nicht im Text, das machen manche Menschen freiwillig." }
      ]
    },
    { type: "select",
      instr: "Setzen Sie die passenden Reflexivpronomen per Drag-n-Drop in die Sätze ein.",
      hint: "Hier als Auswahlliste. Ein Wort kann mehrmals passen.",
      bank: ["sich", "mich", "mir", "dich", "uns", "dir", "euch"],
      rows: [
        {s: "Ich freue ___ schon auf das Wochenende.", a: "mich", e: "sich freuen auf – <i>ich</i> → Akkusativ <b>mich</b>."},
        {s: "Wir treffen ___ um acht Uhr vor dem Kino.", a: "uns", e: "sich treffen – <i>wir</i> → <b>uns</b>."},
        {s: "Habt ihr ___ im Urlaub gut erholt?", a: "euch", e: "sich erholen – <i>ihr</i> → <b>euch</b>."},
        {s: "Sie hat ___ beim Vermieter über den Lärm beschwert.", a: "sich", e: "sich beschweren – <i>sie</i> → <b>sich</b>."},
        {s: "Du hast ___ in den letzten Jahren sehr verändert.", a: "dich", e: "sich verändern – <i>du</i> → Akkusativ <b>dich</b>."},
        {s: "Wasch ___ bitte vor dem Essen die Hände!", a: "dir", e: "Es gibt schon ein Akkusativobjekt (<i>die Hände</i>) → Dativ <b>dir</b>."},
        {s: "Ich kaufe ___ nächste Woche einen neuen Laptop.", a: "mir", e: "sich (Dativ) <i>etwas</i> kaufen. <i>einen Laptop</i> ist das Akkusativobjekt → <b>mir</b>."},
        {s: "Ich kann ___ die vielen Regeln einfach nicht merken.", a: "mir", e: "sich (Dativ) <i>etwas</i> merken. <i>die Regeln</i> ist das Akkusativobjekt → <b>mir</b>."}
      ]
    },
    { type: "select",
      instr: "Welche Adjektive passen zusammen? Ordnen Sie zu.",
      hint: "Gesucht ist jeweils das Gegenteil. Nicht alle Wörter passen: Manche gibt es gar nicht, und manche bedeuten etwas anderes.",
      bank: ["teuer", "billiglos", "dunkel", "helllos", "unhöflich", "höflos", "unehrlich", "ehrlos", "stark", "schwachlos", "ungeduldig", "geduldlos"],
      rows: [
        {s: "billig vs. ___", a: "teuer", e: "<b>teuer</b>. „billiglos“ gibt es nicht."},
        {s: "hell vs. ___", a: "dunkel", e: "<b>dunkel</b>. „helllos“ gibt es nicht."},
        {s: "schwach vs. ___", a: "stark", e: "<b>stark</b>. „schwachlos“ gibt es nicht."},
        {s: "höflich vs. ___", a: "unhöflich", e: "<b>unhöflich</b>. „höflos“ gibt es nicht."},
        {s: "geduldig vs. ___", a: "ungeduldig", e: "<b>ungeduldig</b>. „geduldlos“ ist kein normales Wort."},
        {s: "ehrlich vs. ___", a: "unehrlich", e: "<b>unehrlich</b>. Falle: <i>ehrlos</i> gibt es, bedeutet aber „ohne Ehre“, nicht „lügt“."}
      ]
    },
    { type: "select",
      instr: "Ergänzen Sie die Relativpronomen der, die, das in der korrekten Form.",
      bank: ["der", "die", "das", "den", "dem", "deren", "dessen", "denen"],
      rows: [
        {s: "Die Schüler, ___ die Prüfung bestanden haben, bekommen ein Zertifikat.", a: "die", e: "Subjekt, Plural → <b>die</b>."},
        {s: "Der Bus, mit ___ ich jeden Tag fahre, ist heute ausgefallen.", a: "dem", e: "<i>mit</i> + Dativ, maskulin → <b>dem</b>."},
        {s: "Das Restaurant, in ___ wir gestern gegessen haben, war sehr gut.", a: "dem", e: "<i>in</i> + Dativ (wo?), neutral → <b>dem</b>."},
        {s: "Die Leute, ___ ich am meisten vertraue, sind meine Eltern.", a: "denen", e: "<i>jemandem</i> vertrauen → Dativ Plural → <b>denen</b>."},
        {s: "Die Lehrerin, ___ Unterricht mir am besten gefällt, unterrichtet Mathe.", a: "deren", e: "Besitz (<i>ihr</i> Unterricht), feminin → <b>deren</b>."}
      ]
    }
  ]
};
})();
