/* Übungstest 10 – genau wie der Online-Aufnahmetest Mettingen */
(function(){
const WF = ["Wahr", "Falsch"];

const CHART1 = `
<figure class="chart">
  <figcaption>Wofür geben Studierende ihr Geld aus?<br><span>Durchschnittliche Ausgaben pro Monat in Euro*</span></figcaption>
  <div class="bars">
    <div class="b"><span class="l">Miete (inkl. Nebenkosten)</span><span class="t"><i style="width:100%"></i></span><span class="v">410 €</span></div>
    <div class="b"><span class="l">Lebensmittel</span><span class="t"><i style="width:46%"></i></span><span class="v">190 €</span></div>
    <div class="b"><span class="l">Fahrtkosten</span><span class="t"><i style="width:18%"></i></span><span class="v">75 €</span></div>
    <div class="b"><span class="l">Freizeit, Kultur, Sport</span><span class="t"><i style="width:17%"></i></span><span class="v">70 €</span></div>
    <div class="b"><span class="l">Kleidung</span><span class="t"><i style="width:11%"></i></span><span class="v">45 €</span></div>
    <div class="b"><span class="l">Telefon und Internet</span><span class="t"><i style="width:9%"></i></span><span class="v">35 €</span></div>
    <div class="b"><span class="l">Lernmittel</span><span class="t"><i style="width:6%"></i></span><span class="v">25 €</span></div>
  </div>
  <div class="src">* Basis: 3.000 Studierende in Deutschland; Durchschnittswerte pro Monat; Befragung im Sommersemester 2025. Übungsdaten.</div>
</figure>`;

const CHART2 = `
<figure class="chart">
  <figcaption>Was machen Schulabgänger nach dem Abitur?<br><span>Anteil der Befragten in Prozent*</span></figcaption>
  <div class="bars">
    <div class="b"><span class="l">Studium</span><span class="t"><i style="width:100%"></i></span><span class="v">41 %</span></div>
    <div class="b"><span class="l">Ausbildung</span><span class="t"><i style="width:80%"></i></span><span class="v">33 %</span></div>
    <div class="b"><span class="l">Freiwilliges Jahr / Auslandsjahr</span><span class="t"><i style="width:27%"></i></span><span class="v">11 %</span></div>
    <div class="b"><span class="l">sofort arbeiten</span><span class="t"><i style="width:22%"></i></span><span class="v">9 %</span></div>
    <div class="b"><span class="l">noch unentschieden</span><span class="t"><i style="width:15%"></i></span><span class="v">6 %</span></div>
  </div>
  <div class="src">* Basis: 1.200 Abiturientinnen und Abiturienten; eine Antwort pro Person. Übungsdaten.</div>
</figure>`;

const TEXT = `<h3>Jung und Alt unter einem Dach</h3>
  <p>In vielen deutschen Städten gibt es inzwischen sogenannte Mehrgenerationenhäuser. Dort treffen sich Menschen jeden Alters: Kinder machen Hausaufgaben, Eltern besuchen Kurse und Seniorinnen und Senioren trinken gemeinsam Kaffee. Die Idee dahinter ist einfach: Früher lebten oft mehrere Generationen in einer Familie zusammen und halfen sich gegenseitig. Heute wohnen Großeltern und Enkel häufig in verschiedenen Städten. Die Häuser sollen diesen Austausch wieder möglich machen.</p>
  <p>Davon profitieren beide Seiten. Ältere Menschen fühlen sich weniger einsam und geben ihre Erfahrung weiter, zum Beispiel beim Kochen oder bei Reparaturen. Jüngere helfen ihnen dafür oft beim Umgang mit dem Smartphone oder dem Computer.</p>
  <p>Finanziert werden die Häuser zum Teil vom Staat, zum Teil von den Kommunen. Viele Angebote funktionieren aber nur, weil Ehrenamtliche mitarbeiten, ohne dafür bezahlt zu werden.</p>`;

window.TEST = {
  id: "10",
  kind: "exam",
  minutes: 45,
  intro: `Aufbau <b>genau wie der echte Online-Aufnahmetest in Mettingen</b>: Wahr oder Falsch → Relativpronomen → Aufnahme C-Test → Multiple Choice (mit allen Aufgabentypen der Klausur vom 16.12.2024, auch Grafik-Schlussfolgerung).<br>
    Zeit wie im echten Test: <b>45 Minuten</b>. Achtung: Diesmal zeigt die erste Grafik <b>Euro-Beträge</b>, keine Prozente! Die Grafikdaten sind erfunden.`,
  tasks: [
    /* ---------------- WAHR ODER FALSCH ---------------- */
    { section: "Wahr oder Falsch",
      type: "single", plain: true,
      instr: "Entscheiden Sie anhand der Grafik: Ist die Aussage wahr oder falsch?",
      prompt: CHART1,
      items: [
        { prompt: "Die Grafik zeigt Prozentangaben.", options: WF, correct: 1, expl: "Die Grafik zeigt <b>Euro-Beträge</b> (absolute Zahlen)." },
        { prompt: "Für die Miete geben Studierende fast die Hälfte ihres Geldes aus.", options: WF, correct: 0, expl: "Summe: 850 €. Miete: 410 € ≈ 48 % – also fast die Hälfte." },
        { prompt: "Für Lebensmittel geben Studierende mehr als doppelt so viel aus wie für Fahrtkosten.", options: WF, correct: 0, expl: "190 € &gt; 2 × 75 € = 150 €." },
        { prompt: "Lernmittel sind der kleinste Ausgabenposten.", options: WF, correct: 0, expl: "25 € – der niedrigste Wert." },
        { prompt: "Für Freizeit wird mehr Geld ausgegeben als für Kleidung.", options: WF, correct: 0, expl: "70 € &gt; 45 €." },
        { prompt: "Die Zahlen gelten für ein ganzes Jahr.", options: WF, correct: 1, expl: "„Durchschnittswerte <b>pro Monat</b>“." },
        { prompt: "Insgesamt geben Studierende im Monat mehr als 1.000 Euro aus.", options: WF, correct: 1, expl: "410 + 190 + 75 + 70 + 45 + 35 + 25 = <b>850 €</b>." },
        { prompt: "Die Befragung fand im Wintersemester statt.", options: WF, correct: 1, expl: "Sommersemester 2025." },
        { prompt: "Für Telefon und Internet geben Studierende genauso viel aus wie für Lernmittel.", options: WF, correct: 1, expl: "35 € ≠ 25 €." },
        { prompt: "Die Miete kostet mehr als alle anderen Ausgaben zusammen.", options: WF, correct: 1, expl: "Alle anderen zusammen: 440 € – also <b>mehr</b> als die Miete (410 €). Rechnen lohnt sich!" }
      ]
    },

    /* ---------------- RELATIVPRONOMEN ---------------- */
    { section: "Relativpronomen",
      type: "single",
      instr: "Ergänzen Sie die Lücken durch ein Relativpronomen, indem Sie die richtige Form ankreuzen.",
      items: [
        { prompt: "Die Solaranlagen, ___ auf vielen Dächern stehen, produzieren Strom.", options: ["die", "denen", "deren"], correct: 0, expl: "<i>Solaranlagen</i> (Plural), Subjekt → <b>die</b>." },
        { prompt: "Der Strom, ___ wir verbrauchen, kommt immer öfter aus Wind und Sonne.", options: ["der", "den", "dem"], correct: 1, expl: "<i>etwas</i> verbrauchen → Akkusativ maskulin → <b>den</b>." },
        { prompt: "Die Familien, ___ Heizkosten stark gestiegen sind, sparen Energie.", options: ["die", "denen", "deren"], correct: 2, expl: "Besitz (ihre Heizkosten), Plural → <b>deren</b>." },
        { prompt: "Das Windrad, vor ___ wir stehen, ist 200 Meter hoch.", options: ["dem", "das", "den"], correct: 0, expl: "<i>vor</i> + Dativ (wo?), neutral → <b>dem</b>." },
        { prompt: "Die Stadt, ___ Bürger am meisten Energie sparen, bekommt einen Preis.", options: ["die", "deren", "der"], correct: 1, expl: "Besitz (ihre Bürger), feminin → <b>deren</b>." },
        { prompt: "Die Haushalte, ___ der Staat finanziell hilft, haben wenig Geld.", options: ["die", "deren", "denen"], correct: 2, expl: "<i>helfen</i> + Dativ Plural → <b>denen</b>." },
        { prompt: "Ein Thema, für ___ sich viele junge Menschen interessieren, ist der Klimaschutz.", options: ["dem", "das", "den"], correct: 1, expl: "<i>für</i> + Akkusativ, <i>das</i> Thema → <b>das</b>." },
        { prompt: "Der Ingenieur, mit ___ wir gesprochen haben, plant neue Stromleitungen.", options: ["den", "der", "dem"], correct: 2, expl: "<i>mit</i> + Dativ, maskulin → <b>dem</b>." },
        { prompt: "Es gibt vieles, ___ man im Alltag ändern kann.", options: ["was", "das", "die"], correct: 0, expl: "Nach <i>vieles</i> → <b>was</b>." },
        { prompt: "Das Gesetz, ___ im Januar in Kraft tritt, betrifft alle Hausbesitzer.", options: ["dessen", "das", "dem"], correct: 1, expl: "<i>das</i> Gesetz ist Subjekt → <b>das</b>." }
      ]
    },

    /* ---------------- C-TEST ---------------- */
    { section: "Aufnahme C-Test",
      type: "gaps",
      instr: "Vervollständigen Sie die jeweiligen Lücken durch die Eingabe der fehlenden Buchstaben. Achten Sie dabei auf die orthografische und grammatische Korrektheit.",
      hint: "Beispiel: D<u>er</u> Zug na<u>ch</u> Berlin i<u>st</u> heute ga<u>nz</u> pünktlich abgef<u>ahren</u>. – Achten Sie bei Wortendungen auf die grammatikalische Anpassung.",
      text: "Deutsch{land} ist bekan{nt} für sei{ne} große Brotvielfalt. Ins{gesamt} gibt e{s} mehr a{ls} 3.000 verschie{dene} Brotsorten, d{ie} in ei{nem} offiziellen Register gesam{melt} werden. Se{it} 2014 gehö{rt} die deutsche Brotkultur so{gar} zum immateriellen Kulturer{be}. Besonders belie{bt} sind Mischbrote a{us} Roggen u{nd} Weizen sow{ie} Vollkornbrote m{it} vielen Kör{nern}. Allerd{ings} hat sich d{as} Einkaufsverhalten i{n} den letz{ten} Jahren verä{ndert}. Imm{er} mehr Menschen kau{fen} ihr Brot n{icht} mehr i{n} kleinen Bäcke{reien}, sondern i{m} Supermarkt od{er} beim Discou{nter}. Ei{n} wichtiger Grund dafü{r} ist d{er} niedrige Preis. Vie{le} traditionelle Betri{ebe} muss{ten} deshalb schlie{ßen}.",
      expl: "Wichtige Stellen: <i>verschie<b>dene</b> Brotsorten</i> (Plural ohne Artikel), <i>in ei<b>nem</b> Register</i> (Dativ), <i>mit vielen Kör<b>nern</b></i> und <i>in kleinen Bäcke<b>reien</b></i> (Dativ Plural: -n!), <i>in den letz<b>ten</b> Jahren</i>, <i>i<b>m</b> Supermarkt</i> (in dem), <i>Ei<b>n</b> wichtiger Grund</i>, <i>muss<b>ten</b></i> (Präteritum Plural), <i>schlie<b>ßen</b></i> (ß!)."
    },

    /* ---------------- MULTIPLE CHOICE ---------------- */
    { section: "Multiple Choice",
      type: "multi",
      instr: "Beide Sätze sollen sinnvoll miteinander verbunden werden. Kreuzen Sie die richtigen Lösungen an.",
      items: [
        { prompt: "Sie hat fleißig gelernt. Sie hat die Prüfung nicht bestanden.",
          options: ["Obwohl sie fleißig gelernt hat, hat sie die Prüfung nicht bestanden.", "Sie hat fleißig gelernt, trotzdem hat sie die Prüfung nicht bestanden.", "Sie hat fleißig gelernt, deshalb hat sie die Prüfung nicht bestanden.", "Sie hat fleißig gelernt, obwohl hat sie die Prüfung nicht bestanden."],
          correct: [0, 1], expl: "<b>a</b> ✓ <i>obwohl</i> + Verb am Ende. <b>b</b> ✓ <i>trotzdem</i> + Verb auf Position 2. <b>c</b> ✗ falscher Sinn. <b>d</b> ✗ nach <i>obwohl</i> Verb ans Ende." },
        { prompt: "Er hat endlich eine Wohnung gefunden. Er hatte drei Monate gesucht.",
          options: ["Nachdem er drei Monate gesucht hatte, hat er endlich eine Wohnung gefunden.", "Er hat endlich eine Wohnung gefunden, nachdem er drei Monate gesucht hatte.", "Bevor er drei Monate gesucht hatte, hat er endlich eine Wohnung gefunden.", "Nachdem er drei Monate suchte, hat er endlich eine Wohnung gefunden."],
          correct: [0, 1], expl: "<b>a</b> ✓ und <b>b</b> ✓: <i>nachdem</i> + Plusquamperfekt (gesucht hatte) – der Nebensatz kann vorne oder hinten stehen. <b>c</b> ✗ falscher Sinn. <b>d</b> ✗ nach <i>nachdem</i> braucht man die Zeit „davor“ (Plusquamperfekt)." }
      ]
    },
    { type: "single",
      instr: "Wie lautet der Satz im Passiv?",
      items: [
        { prompt: "Die Feuerwehr hat das Feuer schnell gelöscht.",
          options: ["Das Feuer wurde von der Feuerwehr schnell gelöscht worden.", "Das Feuer ist von der Feuerwehr schnell gelöscht geworden.", "Das Feuer ist von der Feuerwehr schnell gelöscht worden.", "Das Feuer hat von der Feuerwehr schnell gelöscht worden."],
          correct: 2, expl: "Perfekt → <b>ist</b> + Partizip II + <b>worden</b>. Nie <i>geworden</i> im Passiv!" },
        { prompt: "Man hatte die Straße wegen des Schnees gesperrt.",
          options: ["Die Straße war wegen des Schnees gesperrt worden.", "Die Straße wurde wegen des Schnees gesperrt worden.", "Die Straße ist wegen des Schnees gesperrt geworden.", "Die Straße hatte wegen des Schnees gesperrt worden."],
          correct: 0, expl: "Plusquamperfekt (<i>hatte</i> … gesperrt) → <b>war</b> + Partizip II + <b>worden</b>." }
      ]
    },
    { type: "single",
      instr: "Welche Schlussfolgerung lässt sich aus der Grafik ziehen?",
      prompt: CHART2,
      options: [
        "Die meisten Schulabgänger beginnen sofort zu arbeiten.",
        "Mehr als zwei Drittel beginnen ein Studium oder eine Ausbildung.",
        "Eine Ausbildung ist beliebter als ein Studium.",
        "Fast die Hälfte weiß noch nicht, was sie nach dem Abitur machen will."
      ],
      correct: 1,
      expl: "Studium (41 %) + Ausbildung (33 %) = 74 % – mehr als zwei Drittel (67 %). Sofort arbeiten nur 9 %, unentschieden nur 6 %, Studium &gt; Ausbildung."
    },
    { type: "multi",
      instr: "Lesen Sie den Text und entscheiden Sie, welche der unten genannten Aussagen mit dem Inhalt übereinstimmen, und kreuzen Sie diese an.",
      prompt: TEXT, reading: true,
      items: [
        { prompt: "Welche Aussagen stimmen mit dem Text überein?",
          options: [
            "In Mehrgenerationenhäusern treffen sich Menschen unterschiedlichen Alters.",
            "Heute leben Großeltern und Enkel meistens im selben Haus.",
            "Die Häuser sollen den Kontakt zwischen den Generationen fördern.",
            "Ältere Menschen bringen den Jüngeren den Umgang mit dem Smartphone bei.",
            "Ohne freiwillige Helfer gäbe es viele Angebote nicht.",
            "Die Häuser werden ausschließlich durch private Spenden finanziert."
          ],
          correct: [0, 2, 4],
          expl: "<b>a</b> ✓ „Menschen jeden Alters“. <b>b</b> ✗ Sie wohnen häufig in <i>verschiedenen Städten</i>. <b>c</b> ✓ „diesen Austausch wieder möglich machen“. <b>d</b> ✗ Umgekehrt: <i>Jüngere</i> helfen den Älteren beim Smartphone. <b>e</b> ✓ „funktionieren nur, weil Ehrenamtliche mitarbeiten“. <b>f</b> ✗ Staat und Kommunen finanzieren." }
      ]
    },
    { type: "select",
      instr: "Setzen Sie die passenden Reflexivpronomen per Drag-n-Drop in die Sätze ein.",
      hint: "Hier als Auswahlliste. Ein Wort kann mehrmals passen.",
      bank: ["sich", "mich", "mir", "dich", "uns", "dir", "euch"],
      rows: [
        {s: "Ich kümmere ___ um meine kleine Schwester.", a: "mich", e: "sich kümmern um – <i>ich</i> → Akkusativ <b>mich</b>."},
        {s: "Hast du ___ die neue Wohnung schon angesehen?", a: "dir", e: "sich (Dativ) etwas ansehen – Akkusativobjekt <i>die Wohnung</i> → <b>dir</b>."},
        {s: "Wir unterhalten ___ oft über Politik.", a: "uns", e: "sich unterhalten – <i>wir</i> → <b>uns</b>."},
        {s: "Die Studentin verabschiedet ___ von ihren Freunden.", a: "sich", e: "sich verabschieden – <i>sie</i> → <b>sich</b>."},
        {s: "Habt ihr ___ gut auf den Test vorbereitet?", a: "euch", e: "sich vorbereiten – <i>ihr</i> → <b>euch</b>."},
        {s: "Ich wünsche ___ zum Geburtstag ein Fahrrad.", a: "mir", e: "sich (Dativ) etwas wünschen – Akkusativobjekt <i>ein Fahrrad</i> → <b>mir</b>."},
        {s: "Du solltest ___ bei deinem Lehrer entschuldigen.", a: "dich", e: "sich entschuldigen – <i>du</i> → Akkusativ <b>dich</b>."},
        {s: "Er hat ___ beim Kochen in den Finger geschnitten.", a: "sich", e: "sich (Dativ) in den Finger schneiden – <i>er</i> → <b>sich</b>."}
      ]
    },
    { type: "select",
      instr: "Welche Adjektive passen zusammen? Ordnen Sie zu.",
      hint: "Gesucht ist jeweils das Gegenteil. Nicht alle Wörter passen – manche gibt es gar nicht, und manche bedeuten etwas anderes.",
      bank: ["fantasielos", "kreativlos", "passiv", "aktivlos", "unsicher", "bewusstlos", "unsympathisch", "sympathielos", "schmutzig", "fairlos", "unfair", "fleißig"],
      rows: [
        {s: "kreativ vs. ___", a: "fantasielos", e: "<b>fantasielos</b> – hier ist <i>-los</i> richtig: <b>Nomen</b> + los (die Fantasie → fantasielos). „kreativlos“ gibt es nicht."},
        {s: "aktiv vs. ___", a: "passiv", e: "<b>passiv</b>. „aktivlos“ gibt es nicht."},
        {s: "selbstbewusst vs. ___", a: "unsicher", e: "<b>unsicher</b>. Falle: <i>bewusstlos</i> gibt es, bedeutet aber „ohnmächtig“."},
        {s: "sympathisch vs. ___", a: "unsympathisch", e: "<b>unsympathisch</b>."},
        {s: "sauber vs. ___", a: "schmutzig", e: "<b>schmutzig</b>."},
        {s: "fair vs. ___", a: "unfair", e: "<b>unfair</b>. „fairlos“ gibt es nicht."}
      ]
    },
    { type: "select",
      instr: "Ergänzen Sie die Relativpronomen der, die, das in der korrekten Form.",
      bank: ["der", "die", "das", "den", "dem", "deren", "dessen", "denen"],
      rows: [
        {s: "Die Bäckerei, in ___ ich jeden Morgen Brötchen kaufe, schließt bald.", a: "der", e: "<i>in</i> + Dativ (wo?), feminin → <b>der</b>."},
        {s: "Der Kollege, ___ Auto kaputt ist, kommt mit dem Bus.", a: "dessen", e: "Besitz (sein Auto), maskulin → <b>dessen</b>."},
        {s: "Die Nachbarn, ___ ich meinen Schlüssel gegeben habe, sind im Urlaub.", a: "denen", e: "<i>jemandem</i> etwas geben → Dativ Plural → <b>denen</b>."},
        {s: "Das Geschenk, ___ du mir geschickt hast, ist heute angekommen.", a: "das", e: "<i>etwas</i> schicken → Akkusativ neutral → <b>das</b>."},
        {s: "Der Film, über ___ alle sprechen, läuft jetzt im Kino.", a: "den", e: "sprechen <i>über</i> + Akkusativ, maskulin → <b>den</b>."}
      ]
    }
  ]
};
})();
