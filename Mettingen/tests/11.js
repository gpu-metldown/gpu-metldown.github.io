/* Übungstest 11 – genau wie der Online-Aufnahmetest Mettingen */
(function(){
const WF = ["Wahr", "Falsch"];

const bar = (label, val, max, txt) => `<div class="b"><span class="l">${label}</span><span class="t"><i style="width:${Math.round(val / max * 100)}%"></i></span><span class="v">${txt}</span></div>`;

const CHART1 = `
<figure class="chart">
  <figcaption>Internationale Studienanfänger an der Hochschule Nordstadt<br><span>Anzahl der neuen Studierenden aus dem Ausland, jeweils im Wintersemester*</span></figcaption>
  <div class="bars">
    ${bar("2019", 820, 1040, "820")}
    ${bar("2020", 610, 1040, "610")}
    ${bar("2021", 690, 1040, "690")}
    ${bar("2022", 880, 1040, "880")}
    ${bar("2023", 950, 1040, "950")}
    ${bar("2024", 1040, 1040, "1.040")}
    ${bar("2025", 1010, 1040, "1.010")}
  </div>
  <div class="src">* Nur eine (erfundene) Hochschule. Übungsdaten.</div>
</figure>`;

const CHART2 = `
<figure class="chart">
  <figcaption>Wie oft treiben Erwachsene Sport?<br><span>Anteil der Befragten in Prozent*</span></figcaption>
  <div class="bars">
    ${bar("täglich", 12, 34, "12 %")}
    ${bar("mehrmals pro Woche", 34, 34, "34 %")}
    ${bar("einmal pro Woche", 21, 34, "21 %")}
    ${bar("seltener", 15, 34, "15 %")}
    ${bar("nie", 18, 34, "18 %")}
  </div>
  <div class="src">* Basis: 2.000 Erwachsene; eine Antwort pro Person. Übungsdaten.</div>
</figure>`;

const TEXT = `<h3>Leiser leben</h3>
  <p>Straßenverkehr, Baustellen, laute Musik: In deutschen Städten ist es selten wirklich still. Viele Menschen haben sich an den Lärm gewöhnt und nehmen ihn kaum noch wahr. Doch auch wenn man den Lärm nicht mehr bewusst hört, reagiert der Körper darauf. Studien zeigen, dass dauerhafter Verkehrslärm den Schlaf stören und das Risiko für Bluthochdruck erhöhen kann.</p>
  <p>Besonders betroffen sind Menschen, die an großen Straßen wohnen – und das sind oft Familien mit wenig Geld, weil die Mieten dort günstiger sind. Kinder, die in lauten Umgebungen aufwachsen, können sich nach einigen Untersuchungen schlechter konzentrieren.</p>
  <p>Was kann man tun? Viele Städte führen Tempo 30 ein, bauen Lärmschutzwände oder pflanzen Bäume entlang der Straßen. Für zu Hause empfehlen Experten Fenster mit besonderer Lärmschutzwirkung und – ganz einfach – das Schlafzimmer auf der ruhigeren Seite der Wohnung einzurichten.</p>`;

window.TEST = {
  id: "11",
  kind: "exam",
  minutes: 45,
  intro: `Aufbau <b>genau wie der echte Online-Aufnahmetest in Mettingen</b>: Wahr oder Falsch → Relativpronomen → Aufnahme C-Test → Multiple Choice.<br>
    Zeit: <b>45 Minuten</b>. Neu: Die erste Grafik zeigt eine <b>Entwicklung über mehrere Jahre</b> – achte auf Wörter wie <i>gestiegen, gesunken, jedes Jahr, erstmals</i>. Die Grafikdaten sind erfunden.`,
  tasks: [
    /* ---------------- WAHR ODER FALSCH ---------------- */
    { section: "Wahr oder Falsch",
      type: "single", plain: true,
      instr: "Entscheiden Sie anhand der Grafik: Ist die Aussage wahr oder falsch?",
      prompt: CHART1,
      items: [
        { prompt: "Die Grafik zeigt Prozentangaben.", options: WF, correct: 1, expl: "Die Grafik zeigt eine <b>Anzahl</b> (absolute Zahlen)." },
        { prompt: "Im Jahr 2020 gab es die wenigsten internationalen Studienanfänger.", options: WF, correct: 0, expl: "610 – der niedrigste Wert." },
        { prompt: "Seit 2020 ist die Zahl jedes Jahr gestiegen.", options: WF, correct: 1, expl: "Von 2024 (1.040) auf 2025 (1.010) ist sie <b>gesunken</b>. „Jedes Jahr“ stimmt also nicht." },
        { prompt: "Im Jahr 2024 begannen erstmals mehr als 1.000 internationale Studierende.", options: WF, correct: 0, expl: "2024: 1.040 – vorher lagen alle Werte unter 1.000." },
        { prompt: "Von 2019 auf 2020 sank die Zahl um mehr als 200.", options: WF, correct: 0, expl: "820 − 610 = 210." },
        { prompt: "2025 begannen weniger internationale Studierende als 2024.", options: WF, correct: 0, expl: "1.010 &lt; 1.040." },
        { prompt: "Die Zahl hat sich von 2020 bis 2024 mehr als verdoppelt.", options: WF, correct: 1, expl: "Doppelt so viel wie 610 wären 1.220. 2024 waren es nur 1.040." },
        { prompt: "Die Grafik zeigt Daten aus sieben Jahren.", options: WF, correct: 0, expl: "2019 bis 2025 = 7 Jahre." },
        { prompt: "Die Zahlen gelten für alle Hochschulen in Deutschland.", options: WF, correct: 1, expl: "Die Daten gelten nur für <b>eine</b> Hochschule." },
        { prompt: "2022 lag die Zahl wieder über dem Wert von 2019.", options: WF, correct: 0, expl: "880 &gt; 820." }
      ]
    },

    /* ---------------- RELATIVPRONOMEN ---------------- */
    { section: "Relativpronomen",
      type: "single",
      instr: "Ergänzen Sie die Lücken durch ein Relativpronomen, indem Sie die richtige Form ankreuzen.",
      items: [
        { prompt: "Die Touristen, ___ nach Berlin kommen, besuchen oft das Brandenburger Tor.", options: ["die", "denen", "deren"], correct: 0, expl: "<i>Touristen</i> (Plural), Subjekt → <b>die</b>." },
        { prompt: "Das Hotel, in ___ wir übernachtet haben, liegt direkt am Meer.", options: ["das", "dem", "den"], correct: 1, expl: "<i>in</i> + Dativ (wo?), neutral → <b>dem</b>." },
        { prompt: "Der Reiseführer, ___ Erklärungen sehr interessant waren, kam aus Wien.", options: ["deren", "der", "dessen"], correct: 2, expl: "Besitz (seine Erklärungen), Bezugswort maskulin → <b>dessen</b> – auch wenn <i>Erklärungen</i> Plural ist!" },
        { prompt: "Die Stadt, ___ ich im Sommer besuchen möchte, heißt Lissabon.", options: ["die", "der", "deren"], correct: 0, expl: "<i>etwas</i> besuchen → Akkusativ feminin → <b>die</b>." },
        { prompt: "Die Gäste, ___ das Essen nicht geschmeckt hat, haben sich beschwert.", options: ["die", "deren", "denen"], correct: 2, expl: "<i>jemandem</i> schmecken → Dativ Plural → <b>denen</b>." },
        { prompt: "Der Flughafen, von ___ wir abfliegen, ist nicht weit entfernt.", options: ["den", "dem", "der"], correct: 1, expl: "<i>von</i> + Dativ, maskulin → <b>dem</b>." },
        { prompt: "Die Reise, auf ___ ich mich so gefreut habe, wurde abgesagt.", options: ["der", "die", "deren"], correct: 1, expl: "sich freuen <i>auf</i> + Akkusativ, feminin → <b>die</b>." },
        { prompt: "Das Land, ___ Sprache ich lerne, möchte ich bald besuchen.", options: ["das", "dessen", "deren"], correct: 1, expl: "Besitz (seine Sprache), neutral → <b>dessen</b>." },
        { prompt: "Alles, ___ wir im Urlaub erlebt haben, war wunderbar.", options: ["was", "das", "welches"], correct: 0, expl: "Nach <i>alles</i> → <b>was</b>." },
        { prompt: "Die Freundin, mit ___ ich verreise, spricht gut Spanisch.", options: ["dem", "die", "der"], correct: 2, expl: "<i>mit</i> + Dativ, feminin → <b>der</b>." }
      ]
    },

    /* ---------------- C-TEST ---------------- */
    { section: "Aufnahme C-Test",
      type: "gaps",
      instr: "Vervollständigen Sie die jeweiligen Lücken durch die Eingabe der fehlenden Buchstaben. Achten Sie dabei auf die orthografische und grammatische Korrektheit.",
      hint: "Beispiel: D<u>er</u> Zug na<u>ch</u> Berlin i<u>st</u> heute ga<u>nz</u> pünktlich abgef<u>ahren</u>. – Achten Sie bei Wortendungen auf die grammatikalische Anpassung.",
      text: "Je{des} Jahr i{m} Advent öff{nen} in Deutschland me{hr} als 2.500 Weihnachtsmärkte. Ei{ner} der ältesten i{st} der Striezelmarkt i{n} Dresden, d{er} schon s{eit} dem Jahr 1434 stattfi{ndet}. A{n} den Ständen ka{nn} man Geschenke, Kerzen u{nd} Dekoration kau{fen}. Besonders beli{ebt} sind Glühwein, gebran{nte} Mandeln und Lebku{chen}. Fü{r} viele Familien gehö{rt} der Besuch ei{nes} Weihnachtsmarktes z{u} den schönsten Tradi{tionen} der Adventszeit. Au{ch} bei Touristen a{us} dem Ausland si{nd} die Märkte se{hr} beliebt: Manche Städ{te} zählen in d{en} vier Wochen vo{r} Weihnachten mehrere Millio{nen} Besucher. Allerd{ings} klagen man{che} Anwohner üb{er} Lärm u{nd} volle Stra{ßen}. Tro{tzdem} möchten d{ie} meisten Menschen au{f} diese Tradi{tion} nicht verzi{chten}.",
      expl: "Wichtige Stellen: <i>Ei<b>ner</b> der ältesten</i> (der Markt → maskulin), <i>d<b>er</b> schon seit …</i> (Relativpronomen), <i>gebran<b>nte</b> Mandeln</i> (Plural ohne Artikel), <i>der Besuch ei<b>nes</b> Weihnachtsmarktes</i> (Genitiv), <i>zu den schönsten Tradi<b>tionen</b></i> (Dativ Plural), <i>Stra<b>ßen</b></i> (ß), <i>au<b>f</b> etwas verzichten</i>."
    },

    /* ---------------- MULTIPLE CHOICE ---------------- */
    { section: "Multiple Choice",
      type: "multi",
      instr: "Beide Sätze sollen sinnvoll miteinander verbunden werden. Kreuzen Sie die richtigen Lösungen an.",
      items: [
        { prompt: "Es war sehr kalt. Wir haben die Heizung angemacht.",
          options: ["Weil es sehr kalt war, haben wir die Heizung angemacht.", "Es war sehr kalt, sodass wir die Heizung angemacht haben.", "Es war sehr kalt, obwohl wir die Heizung angemacht haben.", "Weil es war sehr kalt, haben wir die Heizung angemacht."],
          correct: [0, 1], expl: "<b>a</b> ✓ Grund mit <i>weil</i>. <b>b</b> ✓ Folge mit <i>sodass</i>. <b>c</b> ✗ falscher Sinn. <b>d</b> ✗ nach <i>weil</i> Verb ans Ende." },
        { prompt: "Du musst dich beeilen. Sonst verpasst du den Zug.",
          options: ["Wenn du dich nicht beeilst, verpasst du den Zug.", "Beeil dich, damit du den Zug nicht verpasst.", "Du musst dich beeilen, weil du den Zug verpasst.", "Wenn du dich nicht beeilst, du verpasst den Zug."],
          correct: [0, 1], expl: "<b>a</b> ✓ Bedingung mit <i>wenn</i>. <b>b</b> ✓ Ziel mit <i>damit</i>. <b>c</b> ✗ falscher Sinn. <b>d</b> ✗ nach dem Nebensatz kommt sofort das Verb: „…, <b>verpasst</b> du den Zug“." }
      ]
    },
    { type: "single",
      instr: "Wie lautet der Satz im Passiv?",
      items: [
        { prompt: "Man baut zurzeit eine neue Schule.",
          options: ["Zurzeit wird eine neue Schule gebaut.", "Zurzeit ist eine neue Schule gebaut worden.", "Zurzeit wird eine neue Schule gebaut worden.", "Zurzeit wurde eine neue Schule gebaut."],
          correct: 0, expl: "Präsens → <b>wird</b> + Partizip II." },
        { prompt: "Die Ärzte haben den Patienten sofort operiert.",
          options: ["Der Patient wurde sofort von den Ärzten operiert worden.", "Den Patienten ist sofort von den Ärzten operiert worden.", "Der Patient ist sofort von den Ärzten operiert geworden.", "Der Patient ist sofort von den Ärzten operiert worden."],
          correct: 3, expl: "Perfekt → <b>ist</b> + Partizip II + <b>worden</b>; das Akkusativobjekt wird Subjekt im Nominativ (<i>der Patient</i>)." }
      ]
    },
    { type: "single",
      instr: "Welche Schlussfolgerung lässt sich aus der Grafik ziehen?",
      prompt: CHART2,
      options: [
        "Mehr als die Hälfte der Erwachsenen treibt nie Sport.",
        "Fast die Hälfte der Erwachsenen treibt mindestens mehrmals pro Woche Sport.",
        "Die meisten Erwachsenen treiben täglich Sport.",
        "Mehr Menschen treiben nie Sport als einmal pro Woche."
      ],
      correct: 1,
      expl: "Täglich (12 %) + mehrmals pro Woche (34 %) = 46 % – fast die Hälfte. „Nie“ sind nur 18 % (weniger als „einmal pro Woche“ mit 21 %)."
    },
    { type: "multi",
      instr: "Lesen Sie den Text und entscheiden Sie, welche der unten genannten Aussagen mit dem Inhalt übereinstimmen, und kreuzen Sie diese an.",
      prompt: TEXT, reading: true,
      items: [
        { prompt: "Welche Aussagen stimmen mit dem Text überein?",
          options: [
            "Viele Menschen in Städten bemerken den Lärm kaum noch.",
            "Wer den Lärm nicht mehr bewusst hört, ist auch körperlich nicht betroffen.",
            "Dauerhafter Verkehrslärm kann zu gesundheitlichen Problemen führen.",
            "An großen Straßen wohnen vor allem Menschen mit hohem Einkommen.",
            "Bäume an Straßen können helfen, den Lärm zu reduzieren.",
            "Experten raten, nachts die Fenster zu öffnen."
          ],
          correct: [0, 2, 4],
          expl: "<b>a</b> ✓ „nehmen ihn kaum noch wahr“. <b>b</b> ✗ „reagiert der Körper darauf“. <b>c</b> ✓ Schlafstörungen, Bluthochdruck. <b>d</b> ✗ Dort wohnen oft Familien mit <i>wenig</i> Geld. <b>e</b> ✓ Städte pflanzen Bäume als Maßnahme gegen Lärm. <b>f</b> ✗ Davon steht nichts im Text – empfohlen werden Lärmschutzfenster und ein ruhiges Schlafzimmer." }
      ]
    },
    { type: "select",
      instr: "Setzen Sie die passenden Reflexivpronomen per Drag-n-Drop in die Sätze ein.",
      hint: "Hier als Auswahlliste. Ein Wort kann mehrmals passen.",
      bank: ["sich", "mich", "mir", "dich", "uns", "dir", "euch"],
      rows: [
        {s: "Ich habe ___ in der Stadt verlaufen.", a: "mich", e: "sich verlaufen – <i>ich</i> → Akkusativ <b>mich</b>."},
        {s: "Kannst du ___ vorstellen, im Ausland zu studieren?", a: "dir", e: "sich (Dativ) etwas vorstellen → <b>dir</b>."},
        {s: "Wir haben ___ sehr über deinen Besuch gefreut.", a: "uns", e: "sich freuen über – <i>wir</i> → <b>uns</b>."},
        {s: "Sie hat ___ eine neue Jacke gekauft.", a: "sich", e: "sich (Dativ) etwas kaufen – <i>sie</i> → <b>sich</b>."},
        {s: "Ihr könnt ___ gern hier hinsetzen.", a: "euch", e: "sich hinsetzen – <i>ihr</i> → <b>euch</b>."},
        {s: "Ich putze ___ zweimal am Tag die Zähne.", a: "mir", e: "sich (Dativ) die Zähne putzen – Akkusativobjekt <i>die Zähne</i> → <b>mir</b>."},
        {s: "Erinnerst du ___ an unseren ersten Unterrichtstag?", a: "dich", e: "sich erinnern an – <i>du</i> → Akkusativ <b>dich</b>."},
        {s: "Die Kinder haben ___ im Park versteckt.", a: "sich", e: "sich verstecken – <i>sie</i> (Plural) → <b>sich</b>."}
      ]
    },
    { type: "select",
      instr: "Welche Adjektive passen zusammen? Ordnen Sie zu.",
      hint: "Gesucht ist jeweils das Gegenteil. Nicht alle Wörter passen – manche gibt es gar nicht, und manche bedeuten etwas anderes.",
      bank: ["langweilig", "spannlos", "altmodisch", "modernlos", "unfreundlich", "freundschaftlich", "krank", "gesundlos", "müde", "wachlos", "weit", "englos"],
      rows: [
        {s: "spannend vs. ___", a: "langweilig", e: "<b>langweilig</b>. „spannlos“ gibt es nicht."},
        {s: "modern vs. ___", a: "altmodisch", e: "<b>altmodisch</b>. „modernlos“ gibt es nicht."},
        {s: "freundlich vs. ___", a: "unfreundlich", e: "<b>unfreundlich</b>. Falle: <i>freundschaftlich</i> gibt es, bedeutet aber „wie unter Freunden“ – kein Gegenteil."},
        {s: "gesund vs. ___", a: "krank", e: "<b>krank</b>."},
        {s: "wach vs. ___", a: "müde", e: "<b>müde</b>."},
        {s: "eng vs. ___", a: "weit", e: "<b>weit</b> (eine weite Hose)."}
      ]
    },
    { type: "select",
      instr: "Ergänzen Sie die Relativpronomen der, die, das in der korrekten Form.",
      bank: ["der", "die", "das", "den", "dem", "deren", "dessen", "denen"],
      rows: [
        {s: "Die Wohnung, in ___ wir gewohnt haben, war sehr klein.", a: "der", e: "<i>in</i> + Dativ (wo?), feminin → <b>der</b>."},
        {s: "Die Kollegin, ___ Hund immer bellt, wohnt neben mir.", a: "deren", e: "Besitz (ihr Hund), feminin → <b>deren</b>."},
        {s: "Die Bücher, ___ ich ausgeliehen habe, muss ich morgen zurückgeben.", a: "die", e: "<i>etwas</i> ausleihen → Akkusativ Plural → <b>die</b>."},
        {s: "Der Nachbar, ___ ich geholfen habe, hat mir Kuchen gebracht.", a: "dem", e: "<i>helfen</i> + Dativ, maskulin → <b>dem</b>."},
        {s: "Die Studenten, mit ___ ich lerne, kommen aus Syrien.", a: "denen", e: "<i>mit</i> + Dativ Plural → <b>denen</b>."}
      ]
    }
  ]
};
})();
