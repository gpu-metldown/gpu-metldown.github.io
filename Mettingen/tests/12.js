/* Übungstest 12 – Format Mettingen + Hörverstehen */
(function(){
const WF = ["Wahr", "Falsch"];

const bar = (label, val, max, txt) => `<div class="b"><span class="l">${label}</span><span class="t"><i style="width:${Math.round(val / max * 100)}%"></i></span><span class="v">${txt}</span></div>`;

const CHART1 = `
<figure class="chart">
  <figcaption>Wofür nutzen Studierende KI-Programme?<br><span>Anteil der Befragten in Prozent*</span></figcaption>
  <div class="bars">
    ${bar("Texte übersetzen", 58, 58, "58 %")}
    ${bar("Informationen suchen", 52, 58, "52 %")}
    ${bar("Texte korrigieren", 41, 58, "41 %")}
    ${bar("Programmieren", 23, 58, "23 %")}
    ${bar("Hausarbeiten schreiben", 17, 58, "17 %")}
    ${bar("gar nicht", 14, 58, "14 %")}
  </div>
  <div class="src">* Basis: 1.500 Studierende; Mehrfachnennungen möglich. Übungsdaten.</div>
</figure>`;

const CHART2 = `
<figure class="chart">
  <figcaption>Was machen Studierende in den Semesterferien hauptsächlich?<br><span>Anteil der Befragten in Prozent*</span></figcaption>
  <div class="bars">
    ${bar("jobben", 41, 41, "41 %")}
    ${bar("Urlaub machen", 22, 41, "22 %")}
    ${bar("Praktikum", 19, 41, "19 %")}
    ${bar("lernen", 13, 41, "13 %")}
    ${bar("Sonstiges", 5, 41, "5 %")}
  </div>
  <div class="src">* eine Antwort pro Person. Übungsdaten.</div>
</figure>`;

const TEXT = `<h3>Freiwillig helfen</h3>
  <p>In Deutschland engagieren sich Millionen Menschen ehrenamtlich, also ohne Bezahlung. Sie trainieren Kinder im Sportverein, verteilen Lebensmittel an Bedürftige, lesen alten Menschen vor oder arbeiten bei der Freiwilligen Feuerwehr. Viele kleine Orte könnten ohne diese Helfer gar keine Feuerwehr haben.</p>
  <p>Warum machen Menschen das? Die meisten sagen, dass ihnen die Tätigkeit Spaß macht und dass sie etwas für die Gesellschaft tun möchten. Für junge Leute ist ein Ehrenamt außerdem eine Chance, neue Erfahrungen zu sammeln. Manche Arbeitgeber achten bei Bewerbungen darauf.</p>
  <p>Allerdings haben viele Vereine Schwierigkeiten, neue Mitglieder zu finden. Viele Menschen möchten sich nicht mehr für viele Jahre fest verpflichten. Beliebter werden deshalb kurze Projekte, bei denen man zum Beispiel nur ein paar Wochen mithilft.</p>`;

window.TEST = {
  id: "12",
  kind: "exam",
  minutes: 60,
  intro: `Ein neuer Test im <b>Format des Online-Tests in Mettingen</b> (Wahr oder Falsch → Relativpronomen → C-Test → Multiple Choice), mit einem <b>Hörteil</b> am Anfang.<br>
    <b>Hören:</b> Die deutsche Stimme deines Geräts liest den Text vor. Du kannst jeden Text <b>zweimal</b> hören, also lies die Aufgaben vorher! Nach der Auswertung kannst du beliebig oft hören und mitlesen. Ton anschalten 🔊<br>
    Diesmal geübt werden besonders: <i>Mehrfachnennungen</i> in der Grafik, Dativ Plural (<i>denen, ihren</i>), <i>dessen/deren</i>, Passiv mit <i>war … worden</i> und Gegenteile mit <i>-los</i>.<br>
    <span class="small-note">Das Telefonat und alle Grafikdaten sind erfunden.</span>`,
  tasks: [
    /* ---------------- HÖREN ---------------- */
    { section: "Hörverstehen",
      type: "single", plain: true,
      instr: "Hörtext 1: Samir ruft beim Studierendenwerk an, weil er ein Zimmer im Wohnheim sucht. Sind die Aussagen wahr oder falsch?",
      audio: { maxPlays: 2, script: [
        {sp: "Frau Krüger", g: "f", text: "Studierendenwerk, Abteilung Wohnen, Krüger, guten Tag."},
        {sp: "Samir", g: "m", text: "Guten Tag, mein Name ist Samir Nasser. Ich fange im Frühjahr am Studienkolleg an und suche ein Zimmer. Kann ich mich als Kollegiat überhaupt für ein Wohnheim bewerben?"},
        {sp: "Frau Krüger", g: "f", text: "Ja, natürlich. Auch Studierende am Studienkolleg können sich bei uns bewerben. Sie brauchen nur Ihren Zulassungsbescheid."},
        {sp: "Samir", g: "m", text: "Sehr gut. Wie teuer ist so ein Zimmer?"},
        {sp: "Frau Krüger", g: "f", text: "Ein Einzelzimmer kostet dreihundertzehn Euro im Monat. Das ist die Warmmiete, Strom und Internet sind schon dabei."},
        {sp: "Samir", g: "m", text: "Habe ich dann auch ein eigenes Badezimmer?"},
        {sp: "Frau Krüger", g: "f", text: "Nein, leider nicht. Küche und Bad teilen Sie sich mit drei anderen Studierenden. Das Zimmer selbst ist aber möbliert, mit Bett, Schreibtisch und Schrank."},
        {sp: "Samir", g: "m", text: "Und wie lange muss ich ungefähr warten?"},
        {sp: "Frau Krüger", g: "f", text: "Im Moment etwa drei Monate. Deshalb sollten Sie den Antrag so früh wie möglich stellen. Das geht ganz einfach online auf unserer Internetseite, Sie müssen nicht vorbeikommen."},
        {sp: "Samir", g: "m", text: "Muss ich noch etwas bezahlen, wenn ich das Zimmer bekomme?"},
        {sp: "Frau Krüger", g: "f", text: "Ja, eine Kaution in Höhe von zwei Monatsmieten. Die bekommen Sie zurück, wenn Sie wieder ausziehen."},
        {sp: "Samir", g: "m", text: "Alles klar. Vielen Dank für die Informationen!"},
        {sp: "Frau Krüger", g: "f", text: "Gern. Auf Wiederhören."}
      ]},
      items: [
        { prompt: "Wer am Studienkolleg lernt, kann kein Wohnheimzimmer bekommen.", options: WF, correct: 1, expl: "„Auch Studierende am Studienkolleg können sich bei uns bewerben.“" },
        { prompt: "In der Miete sind die Kosten für das Internet enthalten.", options: WF, correct: 0, expl: "„Strom und Internet sind schon dabei.“" },
        { prompt: "Samir bekommt ein eigenes Badezimmer.", options: WF, correct: 1, expl: "„Küche und Bad teilen Sie sich mit drei anderen Studierenden.“" },
        { prompt: "Die Wartezeit beträgt zurzeit etwa ein Vierteljahr.", options: WF, correct: 0, expl: "„etwa drei Monate“ = ein Vierteljahr. Zahlen werden im Test oft anders ausgedrückt!" },
        { prompt: "Den Antrag muss man persönlich im Büro abgeben.", options: WF, correct: 1, expl: "„Das geht ganz einfach online … Sie müssen nicht vorbeikommen.“" },
        { prompt: "Die Kaution beträgt 620 Euro.", options: WF, correct: 0, expl: "Zwei Monatsmieten: 2 × 310 € = 620 €." }
      ]
    },
    { type: "single",
      instr: "Hörtext 2: Sie hören einen Radiobericht. Wählen Sie die richtige Antwort.",
      audio: { maxPlays: 2, script: [
        {sp: "Reporterin", g: "f", text: "In Deutschland landen jedes Jahr Millionen Tonnen Lebensmittel im Müll. Der größte Teil wird nicht von Supermärkten oder Restaurants weggeworfen, sondern in privaten Haushalten. Oft sind die Lebensmittel noch völlig in Ordnung."},
        {sp: "Reporterin", g: "f", text: "Dagegen wollen immer mehr Initiativen etwas tun. In vielen Städten gibt es zum Beispiel sogenannte Fairteiler. Das sind öffentliche Kühlschränke und Regale, in die jeder Lebensmittel legen kann, die er selbst nicht mehr braucht. Andere Menschen dürfen sie kostenlos mitnehmen."},
        {sp: "Reporterin", g: "f", text: "Eine Studentin aus Bremen erzählt uns, warum sie außerdem eine App benutzt:"},
        {sp: "Studentin", g: "f", text: "Abends bieten Bäckereien und Restaurants in der App ihr übrig gebliebenes Essen an. Ich bekomme dann eine Tüte mit Brot für drei Euro statt für zehn. Für mich als Studentin ist das super, ich spare jeden Monat richtig Geld."},
        {sp: "Reporterin", g: "f", text: "Für die Fairteiler gelten aber klare Regeln. Ehrenamtliche Helfer kontrollieren und reinigen die Kühlschränke regelmäßig. Und manche Lebensmittel sind verboten: Rohes Fleisch und roher Fisch dürfen zum Beispiel nicht hineingelegt werden, weil sie zu schnell verderben."}
      ]},
      items: [
        { prompt: "Wo werden die meisten Lebensmittel weggeworfen?",
          options: ["in Supermärkten", "in Restaurants", "in privaten Haushalten", "in Bäckereien"],
          correct: 2, expl: "„Der größte Teil wird nicht von Supermärkten oder Restaurants weggeworfen, sondern in privaten Haushalten.“" },
        { prompt: "Was ist ein „Fairteiler“?",
          options: ["ein öffentlicher Kühlschrank, aus dem man kostenlos Lebensmittel nehmen kann", "ein Geschäft mit sehr billigen Lebensmitteln", "eine App für Restaurants", "ein Verein, der Lebensmittel verkauft"],
          correct: 0, expl: "„öffentliche Kühlschränke und Regale … Andere Menschen dürfen sie <b>kostenlos</b> mitnehmen.“" },
        { prompt: "Warum benutzt die Studentin die App?",
          options: ["Sie arbeitet in einer Bäckerei.", "Sie kann so günstiger einkaufen.", "Sie bekommt das Essen nach Hause geliefert.", "Sie verkauft dort ihr eigenes Essen."],
          correct: 1, expl: "„Brot für drei Euro statt für zehn … ich spare jeden Monat richtig Geld.“" },
        { prompt: "Welche Regel gilt für die Fairteiler?",
          options: ["Nur Ehrenamtliche dürfen Lebensmittel herausnehmen.", "Man muss für jedes Lebensmittel bezahlen.", "Die Kühlschränke werden nur einmal im Jahr gereinigt.", "Rohes Fleisch und roher Fisch sind nicht erlaubt."],
          correct: 3, expl: "„Rohes Fleisch und roher Fisch dürfen … nicht hineingelegt werden.“ Die Helfer reinigen <b>regelmäßig</b>." }
      ]
    },

    /* ---------------- WAHR ODER FALSCH ---------------- */
    { section: "Wahr oder Falsch",
      type: "single", plain: true,
      instr: "Entscheiden Sie anhand der Grafik: Ist die Aussage wahr oder falsch?",
      prompt: CHART1,
      items: [
        { prompt: "Die Befragten konnten mehrere Antworten geben.", options: WF, correct: 0, expl: "„Mehrfachnennungen möglich“." },
        { prompt: "Die Werte ergeben zusammen 100 Prozent.", options: WF, correct: 1, expl: "Zusammen sind es 205 %. Das geht nur, weil man mehrere Antworten geben konnte." },
        { prompt: "Mehr als die Hälfte der Befragten nutzt KI-Programme zum Übersetzen.", options: WF, correct: 0, expl: "58 % &gt; 50 %." },
        { prompt: "Am häufigsten werden KI-Programme genutzt, um Informationen zu suchen.", options: WF, correct: 1, expl: "Am häufigsten: Texte übersetzen (58 %). Informationen suchen liegt mit 52 % an zweiter Stelle." },
        { prompt: "Etwa jeder siebte Befragte nutzt KI-Programme gar nicht.", options: WF, correct: 0, expl: "14 % ≈ 1/7 (≈ 14,3 %)." },
        { prompt: "Weniger als ein Fünftel nutzt KI-Programme, um Hausarbeiten zu schreiben.", options: WF, correct: 0, expl: "Ein Fünftel = 20 %. 17 % ist weniger." },
        { prompt: "Mehr Studierende nutzen KI zum Programmieren als zum Korrigieren von Texten.", options: WF, correct: 1, expl: "23 % &lt; 41 %." },
        { prompt: "Befragt wurden Schülerinnen und Schüler.", options: WF, correct: 1, expl: "Befragt wurden <b>Studierende</b>." },
        { prompt: "Über 40 Prozent der Befragten lassen Texte von KI korrigieren.", options: WF, correct: 0, expl: "41 % &gt; 40 %." },
        { prompt: "Die Grafik zeigt, wie viele Stunden Studierende KI-Programme nutzen.", options: WF, correct: 1, expl: "Die Grafik zeigt, <b>wofür</b> sie KI nutzen, nicht wie lange." }
      ]
    },

    /* ---------------- RELATIVPRONOMEN ---------------- */
    { section: "Relativpronomen",
      type: "single",
      instr: "Ergänzen Sie die Lücken durch ein Relativpronomen, indem Sie die richtige Form ankreuzen.",
      items: [
        { prompt: "Die Dozentin, ___ Vorlesung ich besuche, kommt aus Hamburg.", options: ["deren", "dessen", "der"], correct: 0, expl: "Besitz (ihre Vorlesung), Bezugswort feminin → <b>deren</b>." },
        { prompt: "Der Student, ___ ich mein Buch geliehen habe, hat es verloren.", options: ["den", "dem", "dessen"], correct: 1, expl: "<i>jemandem</i> etwas leihen → Dativ maskulin → <b>dem</b>." },
        { prompt: "Die Kurse, an ___ ich teilnehme, beginnen um acht Uhr.", options: ["die", "denen", "deren"], correct: 1, expl: "teilnehmen <i>an</i> + Dativ, Plural → <b>denen</b>." },
        { prompt: "Das Wörterbuch, ___ ich jeden Tag benutze, ist sehr alt.", options: ["das", "dem", "dessen"], correct: 0, expl: "<i>etwas</i> benutzen → Akkusativ neutral → <b>das</b>." },
        { prompt: "Der Professor, ___ Bücher ich gelesen habe, hält heute einen Vortrag.", options: ["deren", "dessen", "den"], correct: 1, expl: "Besitz (seine Bücher), Bezugswort maskulin → <b>dessen</b>. Auch wenn <i>Bücher</i> Plural ist!" },
        { prompt: "Die Freunde, ___ ich vertraue, kenne ich seit der Schule.", options: ["die", "denen", "deren"], correct: 1, expl: "<i>jemandem</i> vertrauen → Dativ Plural → <b>denen</b>." },
        { prompt: "Die Prüfung, vor ___ ich Angst habe, ist nächste Woche.", options: ["die", "der", "deren"], correct: 1, expl: "Angst haben <i>vor</i> + Dativ, feminin → <b>der</b>." },
        { prompt: "Das Thema, über ___ wir diskutiert haben, war sehr interessant.", options: ["das", "dem", "den"], correct: 0, expl: "diskutieren <i>über</i> + Akkusativ, neutral → <b>das</b>." },
        { prompt: "Die Studenten, ___ Eltern im Ausland leben, fühlen sich manchmal allein.", options: ["deren", "dessen", "denen"], correct: 0, expl: "Besitz (ihre Eltern), Bezugswort Plural → <b>deren</b>." },
        { prompt: "Die Bibliothek ist der Ort, ___ ich am liebsten lerne.", options: ["wo", "was", "wem"], correct: 0, expl: "Ort → <b>wo</b> (= an dem)." }
      ]
    },

    /* ---------------- C-TEST ---------------- */
    { section: "Aufnahme C-Test",
      type: "gaps",
      instr: "Vervollständigen Sie die jeweiligen Lücken durch die Eingabe der fehlenden Buchstaben. Achten Sie dabei auf die orthografische und grammatische Korrektheit.",
      hint: "Beispiel: D<u>er</u> Zug na<u>ch</u> Berlin i<u>st</u> heute ga<u>nz</u> pünktlich abgef<u>ahren</u>. Achten Sie bei Wortendungen auf die grammatikalische Anpassung.",
      text: "In Deutschland fahren immer mehr Menschen mit dem Fahrrad zur Arbeit oder zur Universität. Beso{nders} beliebt i{st} das Fah{rrad} in Münster. Die St{adt} gilt se{it} vielen Jah{ren} als Fahrradhauptstadt des Lan{des}. Dort gi{bt} es me{hr} Fahrräder a{ls} Einwohner. Vi{ele} Studierende fah{ren} täglich m{it} dem R{ad} zu ih{ren} Seminaren, we{il} es sch{nell} und gün{stig} ist. Au{ch} die St{adt} unterstützt d{en} Radverkehr: S{ie} baut bre{ite} Radwege u{nd} sichere Parkp{lätze} für Fahr{räder}. Allerdings gi{bt} es au{ch} Probleme. A{n} manchen Ta{gen} sind d{ie} Radwege s{o} voll, da{ss} es z{u} Unfällen ko{mmt}. Außerdem wer{den} jedes Ja{hr} tausende Fahr{räder} gestohlen. Trot{zdem} wollen d{ie} meisten Bürger auf ihr Rad nicht verzichten.",
      expl: "Wichtige Stellen: <i>seit vielen Jah<b>ren</b></i> und <i>zu ih<b>ren</b> Seminaren</i> (Dativ Plural → -n!), <i>des Lan<b>des</b></i> (Genitiv), <i>bre<b>ite</b> Radwege</i> (Plural ohne Artikel), <i>Parkp<b>lätze</b></i>, <i>da<b>ss</b></i> (Konjunktion mit ss), <i>an manchen Ta<b>gen</b></i> (Dativ Plural)."
    },

    /* ---------------- MULTIPLE CHOICE ---------------- */
    { section: "Multiple Choice",
      type: "multi",
      instr: "Beide Sätze sollen sinnvoll miteinander verbunden werden. Kreuzen Sie die richtigen Lösungen an.",
      items: [
        { prompt: "Ich hatte keine Zeit. Ich habe dich nicht angerufen.",
          options: ["Ich hatte keine Zeit, deshalb ich habe dich nicht angerufen.", "Da ich keine Zeit hatte, habe ich dich nicht angerufen.", "Obwohl ich keine Zeit hatte, habe ich dich nicht angerufen.", "Ich hatte keine Zeit, deshalb habe ich dich nicht angerufen."],
          correct: [1, 3], expl: "<b>a</b> ✗ nach <i>deshalb</i> kommt sofort das Verb: „deshalb <b>habe</b> ich“. <b>b</b> ✓ Grund mit <i>da</i>. <b>c</b> ✗ falscher Sinn. <b>d</b> ✓" },
        { prompt: "Er hat viel gelernt. Er hat die Prüfung nicht bestanden.",
          options: ["Obwohl er viel gelernt hat, hat er die Prüfung nicht bestanden.", "Weil er viel gelernt hat, hat er die Prüfung nicht bestanden.", "Er hat viel gelernt, trotzdem hat er die Prüfung nicht bestanden.", "Er hat viel gelernt, trotzdem er hat die Prüfung nicht bestanden."],
          correct: [0, 2], expl: "<b>a</b> ✓ Gegensatz mit <i>obwohl</i>. <b>b</b> ✗ falscher Sinn. <b>c</b> ✓ <i>trotzdem</i> + Verb. <b>d</b> ✗ nach <i>trotzdem</i> kommt sofort das Verb." }
      ]
    },
    { type: "single",
      instr: "Wie lautet der Satz im Passiv?",
      items: [
        { prompt: "Man hatte das Fenster schon repariert.",
          options: ["Das Fenster ist schon repariert worden.", "Das Fenster war schon repariert worden.", "Das Fenster war schon repariert geworden.", "Das Fenster wurde schon repariert worden."],
          correct: 1, expl: "Plusquamperfekt (<i>hatte … repariert</i>) → <b>war</b> + Partizip II + <b>worden</b>. Im Passiv nie „geworden“!" },
        { prompt: "Man muss die Hausaufgaben bis Freitag abgeben.",
          options: ["Die Hausaufgaben muss bis Freitag abgegeben werden.", "Die Hausaufgaben müssen bis Freitag abgegeben worden.", "Die Hausaufgaben müssen bis Freitag abgegeben werden.", "Die Hausaufgaben werden bis Freitag abgeben müssen."],
          correct: 2, expl: "Modalverb + Passiv: <b>müssen</b> (Plural, weil <i>die Hausaufgaben</i>) + Partizip II + <b>werden</b>." }
      ]
    },
    { type: "single",
      instr: "Welche Schlussfolgerung lässt sich aus der Grafik ziehen?",
      prompt: CHART2,
      options: [
        "Die Mehrheit der Studierenden macht in den Semesterferien Urlaub.",
        "Mehr Studierende lernen in den Ferien, als ein Praktikum zu machen.",
        "Etwa zwei von fünf Studierenden jobben in den Semesterferien.",
        "Ein Viertel der Studierenden macht ein Praktikum."
      ],
      correct: 2,
      expl: "41 % ≈ 40 % = zwei von fünf. Urlaub sind nur 22 %, lernen (13 %) &lt; Praktikum (19 %), und 19 % ist kein Viertel."
    },
    { type: "multi",
      instr: "Lesen Sie den Text und entscheiden Sie, welche der unten genannten Aussagen mit dem Inhalt übereinstimmen, und kreuzen Sie diese an.",
      prompt: TEXT, reading: true,
      items: [
        { prompt: "Welche Aussagen stimmen mit dem Text überein?",
          options: [
            "Ehrenamtliche bekommen für ihre Arbeit kein Geld.",
            "In kleinen Orten spielt das Ehrenamt kaum eine Rolle.",
            "Alle Arbeitgeber verlangen von Bewerbern ein Ehrenamt.",
            "Viele Ehrenamtliche helfen, weil ihnen die Arbeit Freude macht.",
            "Viele Menschen wollen sich heute lieber nur für kurze Zeit engagieren.",
            "Die Vereine bekommen jedes Jahr mehr neue Mitglieder."
          ],
          correct: [0, 3, 4],
          expl: "<b>a</b> ✓ „ohne Bezahlung“. <b>b</b> ✗ Ohne Helfer hätten viele kleine Orte gar keine Feuerwehr. <b>c</b> ✗ Nur <i>manche</i> Arbeitgeber achten darauf. <b>d</b> ✓ „dass ihnen die Tätigkeit Spaß macht“. <b>e</b> ✓ kurze Projekte werden beliebter. <b>f</b> ✗ Vereine haben Schwierigkeiten, neue Mitglieder zu finden." }
      ]
    },
    { type: "select",
      instr: "Setzen Sie die passenden Reflexivpronomen per Drag-n-Drop in die Sätze ein.",
      hint: "Hier als Auswahlliste. Ein Wort kann mehrmals passen.",
      bank: ["sich", "mich", "mir", "dich", "uns", "dir", "euch"],
      rows: [
        {s: "Ich wasche ___ vor dem Essen die Hände.", a: "mir", e: "Es gibt schon ein Akkusativobjekt (<i>die Hände</i>) → Dativ <b>mir</b>."},
        {s: "Wir müssen ___ beeilen, der Bus kommt gleich.", a: "uns", e: "sich beeilen – <i>wir</i> → <b>uns</b>."},
        {s: "Hast du ___ schon für den Kurs angemeldet?", a: "dich", e: "sich anmelden – <i>du</i> → Akkusativ <b>dich</b>."},
        {s: "Mein Bruder interessiert ___ sehr für Physik.", a: "sich", e: "sich interessieren für – <i>er</i> → <b>sich</b>."},
        {s: "Ihr solltet ___ am Wochenende gut ausruhen.", a: "euch", e: "sich ausruhen – <i>ihr</i> → <b>euch</b>."},
        {s: "Ich habe ___ beim Schwimmen erkältet.", a: "mich", e: "sich erkälten – <i>ich</i> → Akkusativ <b>mich</b>."},
        {s: "Merk ___ bitte diese Regel!", a: "dir", e: "sich (Dativ) etwas merken – <i>diese Regel</i> ist das Akkusativobjekt → <b>dir</b>."},
        {s: "Die Studenten bereiten ___ auf die Prüfung vor.", a: "sich", e: "sich vorbereiten – <i>sie</i> (Plural) → <b>sich</b>."}
      ]
    },
    { type: "select",
      instr: "Welche Adjektive passen zusammen? Ordnen Sie zu.",
      hint: "Gesucht ist jeweils das Gegenteil. Nicht alle Wörter passen: Manche gibt es gar nicht, und manche bedeuten etwas anderes. Achtung: Ein „-los“-Wort ist diesmal richtig!",
      bank: ["hoffnungslos", "hoffnungsfrei", "billig", "kostenlos", "teuerlos", "leise", "faul", "fleißlos", "unordentlich", "ordnungslos", "schmal", "breitlos"],
      rows: [
        {s: "hoffnungsvoll vs. ___", a: "hoffnungslos", e: "<b>hoffnungslos</b>. Dieses -los-Wort gibt es wirklich (-voll ↔ -los). „hoffnungsfrei“ gibt es nicht."},
        {s: "teuer vs. ___", a: "billig", e: "<b>billig</b>. Falle: <i>kostenlos</i> gibt es, bedeutet aber „kostet nichts“. „teuerlos“ gibt es nicht."},
        {s: "laut vs. ___", a: "leise", e: "<b>leise</b>."},
        {s: "fleißig vs. ___", a: "faul", e: "<b>faul</b>. „fleißlos“ gibt es nicht."},
        {s: "ordentlich vs. ___", a: "unordentlich", e: "<b>unordentlich</b>. „ordnungslos“ ist kein normales Wort."},
        {s: "breit vs. ___", a: "schmal", e: "<b>schmal</b>. „breitlos“ gibt es nicht."}
      ]
    },
    { type: "select",
      instr: "Ergänzen Sie die Relativpronomen der, die, das in der korrekten Form.",
      bank: ["der", "die", "das", "den", "dem", "deren", "dessen", "denen"],
      rows: [
        {s: "Die Kinder, ___ ich Nachhilfe gebe, sind sehr fleißig.", a: "denen", e: "<i>jemandem</i> Nachhilfe geben → Dativ Plural → <b>denen</b>."},
        {s: "Der Mann, ___ Auto vor der Tür steht, ist mein Onkel.", a: "dessen", e: "Besitz (sein Auto), maskulin → <b>dessen</b>."},
        {s: "Die Stadt, in ___ ich geboren bin, liegt im Norden.", a: "der", e: "<i>in</i> + Dativ (wo?), feminin → <b>der</b>."},
        {s: "Das Mädchen, ___ du gestern gesehen hast, ist meine Cousine.", a: "das", e: "<i>jemanden</i> sehen → Akkusativ neutral → <b>das</b>."},
        {s: "Die Nachbarn, ___ Garten so schön ist, sind im Urlaub.", a: "deren", e: "Besitz (ihr Garten), Plural → <b>deren</b>."}
      ]
    }
  ]
};
})();
