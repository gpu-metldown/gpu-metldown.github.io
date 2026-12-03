/* Übungstest 15 – Format Mettingen + Hörverstehen, durchgehend B2 */
(function(){
const WF = ["Wahr", "Falsch"];

const bar = (label, val, max, txt) => `<div class="b"><span class="l">${label}</span><span class="t"><i style="width:${Math.round(val / max * 100)}%"></i></span><span class="v">${txt}</span></div>`;

const CHART1 = `
<figure class="chart">
  <figcaption>Aus welchen Gründen haben Sie Ihr Studium abgebrochen?<br><span>Befragte: 2.400 ehemalige Studierende ohne Abschluss, Angaben in Prozent*</span></figcaption>
  <div class="bars">
    ${bar("Leistungsprobleme", 31, 31, "31 %")}
    ${bar("mangelnde Motivation", 27, 31, "27 %")}
    ${bar("finanzielle Schwierigkeiten", 19, 31, "19 %")}
    ${bar("Wunsch nach praktischer Tätigkeit", 17, 31, "17 %")}
    ${bar("familiäre Gründe", 10, 31, "10 %")}
    ${bar("sonstige Gründe", 8, 31, "8 %")}
  </div>
  <div class="src">* Höchstens zwei Antworten pro Person. Übungsdaten.</div>
</figure>`;

const CHART2 = `
<figure class="chart">
  <figcaption>Monatliche Ausgaben eines Studierenden<br><span>Durchschnitt in Euro, insgesamt 850 €*</span></figcaption>
  <div class="bars">
    ${bar("Miete inkl. Nebenkosten", 410, 410, "410 €")}
    ${bar("Lebensmittel", 180, 410, "180 €")}
    ${bar("Freizeit", 70, 410, "70 €")}
    ${bar("Sonstiges", 65, 410, "65 €")}
    ${bar("Mobilität", 60, 410, "60 €")}
    ${bar("Kleidung", 40, 410, "40 €")}
    ${bar("Lernmittel", 25, 410, "25 €")}
  </div>
  <div class="src">* Übungsdaten.</div>
</figure>`;

const TEXT = `<h3>Die Stadt der kurzen Wege</h3>
  <p>Stadtplaner in ganz Europa beschäftigen sich derzeit mit einer Idee, die eigentlich gar nicht neu ist: Alles, was man im Alltag braucht – Supermarkt, Arztpraxis, Schule, Park –, soll innerhalb von fünfzehn Minuten zu Fuß oder mit dem Fahrrad erreichbar sein. Bekannt geworden ist das Konzept vor allem durch Paris, wo die Bürgermeisterin es zu einem zentralen Ziel ihrer Politik gemacht hat.</p>
  <p>Befürworter versprechen sich davon weniger Autoverkehr, sauberere Luft und lebendigere Stadtviertel, in denen sich Nachbarn häufiger begegnen. Gleichzeitig würden kleine Geschäfte gestärkt, die in den vergangenen Jahrzehnten unter der Konkurrenz großer Einkaufszentren am Stadtrand gelitten haben.</p>
  <p>Doch das Konzept stößt nicht überall auf Zustimmung. Kritiker geben zu bedenken, dass es sich in dicht bebauten Innenstädten leichter umsetzen lässt als in ländlichen Regionen. Zudem befürchten manche, dass attraktive Viertel mit kurzen Wegen teurer werden und sich Menschen mit geringem Einkommen das Wohnen dort bald nicht mehr leisten können.</p>`;

window.TEST = {
  id: "15",
  kind: "exam",
  minutes: 60,
  intro: `Ein neuer Test im <b>Format des Online-Tests in Mettingen</b> (Wahr oder Falsch → Relativpronomen → C-Test → Multiple Choice), mit <b>Hörteil</b> und <b>durchgehend auf B2-Niveau</b>.<br>
    <b>Hören:</b> Die deutsche Stimme deines Geräts liest den Text vor. Du kannst jeden Text <b>zweimal</b> hören, also lies die Aufgaben vorher! Ton anschalten 🔊<br>
    B2-Themen: Nominalisierung (<i>aufgrund der …</i>), Passiversatz (<i>lässt sich …</i>), <i>worüber</i>, Relativpronomen nach Präpositionen, Konjunktiv II und anspruchsvoller Wortschatz.<br>
    <span class="small-note">Die Gespräche und alle Grafikdaten sind erfunden.</span>`,
  tasks: [
    /* ---------------- HÖREN ---------------- */
    { section: "Hörverstehen",
      type: "single", plain: true,
      instr: "Hörtext 1: Karim spricht mit einer Studienberaterin. Sind die Aussagen wahr oder falsch?",
      audio: { maxPlays: 2, script: [
        {sp: "Beraterin", g: "f", text: "Guten Tag, Herr Aziz, nehmen Sie doch Platz. Was führt Sie zu uns?"},
        {sp: "Karim", g: "m", text: "Ich studiere im dritten Semester Maschinenbau, aber ehrlich gesagt bin ich ziemlich unzufrieden. Mir fehlt der Praxisbezug, alles ist sehr theoretisch. Ich überlege, ob ich das Studium abbrechen und stattdessen eine Ausbildung machen soll."},
        {sp: "Beraterin", g: "f", text: "Da sind Sie bei Weitem nicht der Einzige. Viele Studierende stellen sich diese Frage, besonders in den ersten Semestern. Und ein Abbruch ist übrigens kein Scheitern, sondern oft eine vernünftige Entscheidung."},
        {sp: "Beraterin", g: "f", text: "Bevor Sie sich festlegen, sollten Sie aber prüfen, ob vielleicht ein duales Studium für Sie infrage kommt. Dabei wechseln sich Theoriephasen an der Hochschule und Praxisphasen in einem Betrieb ab."},
        {sp: "Karim", g: "m", text: "Davon habe ich schon gehört. Aber müsste ich dann wieder ganz von vorne anfangen?"},
        {sp: "Beraterin", g: "f", text: "Nicht unbedingt. Leistungen, die Sie bereits erbracht haben, können unter Umständen angerechnet werden. Das entscheidet allerdings die jeweilige Hochschule, versprechen kann ich Ihnen das also nicht."},
        {sp: "Karim", g: "m", text: "Und wenn ich mich doch für eine Ausbildung entscheide?"},
        {sp: "Beraterin", g: "f", text: "Dann ließe sich die Ausbildungszeit unter Umständen verkürzen. Viele Betriebe suchen übrigens gezielt nach Studienabbrechern, weil sie bereits Vorkenntnisse mitbringen."},
        {sp: "Karim", g: "m", text: "Das klingt besser als gedacht. Was würden Sie mir raten?"},
        {sp: "Beraterin", g: "f", text: "Ich würde Ihnen empfehlen, nichts zu überstürzen. Machen Sie in den Semesterferien ein Praktikum in einem Betrieb. Dann wissen Sie genauer, ob Ihnen die praktische Arbeit wirklich mehr liegt."}
      ]},
      items: [
        { prompt: "Karim ist mit seinem Studium zufrieden, möchte aber das Fach wechseln.", options: WF, correct: 1, expl: "„ehrlich gesagt bin ich ziemlich unzufrieden“." },
        { prompt: "Karim bemängelt, dass das Studium zu wenig praxisorientiert ist.", options: WF, correct: 0, expl: "„Mir fehlt der Praxisbezug, alles ist sehr theoretisch.“" },
        { prompt: "Die Beraterin betrachtet einen Studienabbruch als Misserfolg.", options: WF, correct: 1, expl: "„ein Abbruch ist übrigens kein Scheitern“." },
        { prompt: "In einem dualen Studium lernt man abwechselnd an der Hochschule und in einem Unternehmen.", options: WF, correct: 0, expl: "„Dabei wechseln sich Theoriephasen an der Hochschule und Praxisphasen in einem Betrieb ab.“" },
        { prompt: "Die Beraterin sichert Karim zu, dass seine bisherigen Leistungen anerkannt werden.", options: WF, correct: 1, expl: "„können unter Umständen angerechnet werden … versprechen kann ich Ihnen das also nicht.“ <i>zusichern</i> = versprechen." },
        { prompt: "Die Beraterin rät Karim, keine voreilige Entscheidung zu treffen.", options: WF, correct: 0, expl: "„nichts zu überstürzen“ = sich nicht zu schnell entscheiden." }
      ]
    },
    { type: "single",
      instr: "Hörtext 2: Sie hören einen Radiobeitrag. Wählen Sie die richtige Antwort.",
      audio: { maxPlays: 2, script: [
        {sp: "Moderator", g: "m", text: "Weniger arbeiten bei gleichem Lohn: Das klingt für viele wie ein Traum. Trotzdem testen immer mehr Firmen in Deutschland die Vier-Tage-Woche. Eine davon ist ein mittelständisches IT-Unternehmen aus Hannover. Die Geschäftsführerin hat uns erzählt, warum."},
        {sp: "Geschäftsführerin", g: "f", text: "Ehrlich gesagt war der Fachkräftemangel der Hauptgrund. Wir haben kaum noch Bewerbungen bekommen. Seit wir die Vier-Tage-Woche anbieten, hat sich die Zahl der Bewerbungen ungefähr verdreifacht."},
        {sp: "Moderator", g: "m", text: "Damit das funktioniert, hat die Firma ihre Arbeitsabläufe grundlegend verändert. Besprechungen dürfen höchstens dreißig Minuten dauern, und vormittags gibt es zwei Stunden, in denen niemand gestört werden darf."},
        {sp: "Geschäftsführerin", g: "f", text: "Am Anfang waren viele skeptisch, auch ich. Inzwischen erledigen wir in vier Tagen ungefähr genauso viel wie früher in fünf. Und die Zahl der Krankmeldungen ist deutlich zurückgegangen."},
        {sp: "Moderator", g: "m", text: "Doch nicht für jede Branche ist das Modell geeignet. In Krankenhäusern oder in der Pflege, wo rund um die Uhr Personal gebraucht wird, lässt sich die Arbeitszeit nicht so einfach verkürzen. Dafür bräuchte man zusätzliche Mitarbeiter, und genau die fehlen dort schon heute."}
      ]},
      items: [
        { prompt: "Warum hat das Unternehmen die Vier-Tage-Woche eingeführt?",
          options: ["Die Mitarbeiter hatten es durch einen Streik erzwungen.", "Die Firma wollte Kosten sparen.", "Die Firma fand kaum noch neue Mitarbeiter.", "Ein neues Gesetz schreibt es vor."],
          correct: 2, expl: "„der Fachkräftemangel war der Hauptgrund. Wir haben kaum noch Bewerbungen bekommen.“" },
        { prompt: "Wie hat sich die Zahl der Bewerbungen entwickelt?",
          options: ["Sie ist ungefähr gleich geblieben.", "Sie hat sich etwa verdoppelt.", "Sie ist leicht gesunken.", "Es gibt etwa dreimal so viele Bewerbungen wie vorher."],
          correct: 3, expl: "„ungefähr verdreifacht“ = etwa dreimal so viele." },
        { prompt: "Welche Regel gilt im Unternehmen?",
          options: ["Besprechungen dürfen maximal eine halbe Stunde dauern.", "Vormittags finden alle Besprechungen statt.", "Freitags muss jeder erreichbar sein.", "Man darf nur zu Hause arbeiten."],
          correct: 0, expl: "„Besprechungen dürfen höchstens dreißig Minuten dauern.“" },
        { prompt: "Warum ist das Modell in der Pflege schwer umzusetzen?",
          options: ["Die Beschäftigten wollen dort keine kürzere Arbeitszeit.", "Man bräuchte zusätzliches Personal, das dort ohnehin fehlt.", "Krankenhäuser haben zu viele Besprechungen.", "Die Vier-Tage-Woche ist dort gesetzlich verboten."],
          correct: 1, expl: "„Dafür bräuchte man zusätzliche Mitarbeiter, und genau die fehlen dort schon heute.“" }
      ]
    },

    /* ---------------- WAHR ODER FALSCH ---------------- */
    { section: "Wahr oder Falsch",
      type: "single", plain: true,
      instr: "Entscheiden Sie anhand der Grafik: Ist die Aussage wahr oder falsch?",
      prompt: CHART1,
      items: [
        { prompt: "Leistungsprobleme wurden am häufigsten als Grund genannt.", options: WF, correct: 0, expl: "31 %, der höchste Wert." },
        { prompt: "Knapp ein Fünftel der Befragten nannte finanzielle Schwierigkeiten.", options: WF, correct: 0, expl: "19 % = knapp (etwas weniger als) 20 % = ein Fünftel." },
        { prompt: "Mangelnde Motivation spielte eine geringere Rolle als finanzielle Gründe.", options: WF, correct: 1, expl: "27 % &gt; 19 %, also spielte die Motivation eine <b>größere</b> Rolle." },
        { prompt: "Die Befragten durften beliebig viele Gründe angeben.", options: WF, correct: 1, expl: "„Höchstens zwei Antworten pro Person“." },
        { prompt: "Da Mehrfachantworten möglich waren, ergeben die Werte zusammen mehr als 100 Prozent.", options: WF, correct: 0, expl: "31 + 27 + 19 + 17 + 10 + 8 = 112 %." },
        { prompt: "Familiäre Gründe wurden etwa halb so oft genannt wie finanzielle Schwierigkeiten.", options: WF, correct: 0, expl: "10 % ≈ die Hälfte von 19 %." },
        { prompt: "Der Wunsch nach einer praktischen Tätigkeit wurde häufiger genannt als finanzielle Schwierigkeiten.", options: WF, correct: 1, expl: "17 % &lt; 19 %." },
        { prompt: "Die Grafik gibt Auskunft darüber, wie viele Studierende ihr Studium abbrechen.", options: WF, correct: 1, expl: "Die Grafik zeigt nur die <b>Gründe</b> der Abbrecher, nicht die Abbrecherquote." },
        { prompt: "Befragt wurden ausschließlich Personen, die ihr Studium nicht abgeschlossen haben.", options: WF, correct: 0, expl: "„ehemalige Studierende ohne Abschluss“." },
        { prompt: "Mehr als die Hälfte der Befragten nannte Leistungsprobleme oder mangelnde Motivation.", options: WF, correct: 1, expl: "Vorsicht: 31 + 27 = 58, aber eine Person durfte <b>beide</b> Gründe nennen. Wie viele Personen es wirklich waren, lässt sich aus der Grafik nicht ablesen. Die Aussage ist also nicht belegt." }
      ]
    },

    /* ---------------- RELATIVPRONOMEN ---------------- */
    { section: "Relativpronomen",
      type: "single",
      instr: "Ergänzen Sie die Lücken durch ein Relativpronomen, indem Sie die richtige Form ankreuzen.",
      items: [
        { prompt: "Die Maßnahmen, ___ Wirksamkeit bisher nicht bewiesen ist, sollen trotzdem eingeführt werden.", options: ["deren", "dessen", "denen"], correct: 0, expl: "Besitz (<i>ihre</i> Wirksamkeit), Bezugswort Plural → <b>deren</b>." },
        { prompt: "Das Unternehmen, bei ___ ich mich beworben habe, hat mir leider abgesagt.", options: ["dem", "das", "dessen"], correct: 0, expl: "<i>bei</i> + Dativ, neutral → <b>dem</b>." },
        { prompt: "Die Bedingungen, unter ___ die Arbeiter leben müssen, sind katastrophal.", options: ["die", "denen", "deren"], correct: 1, expl: "<i>unter</i> + Dativ (wo?), Plural → <b>denen</b>." },
        { prompt: "Der Wissenschaftler, ___ Theorie lange umstritten war, erhielt schließlich den Nobelpreis.", options: ["deren", "dessen", "dem"], correct: 1, expl: "Besitz (<i>seine</i> Theorie), maskulin → <b>dessen</b>." },
        { prompt: "Das Einzige, ___ ich wirklich bereue, ist meine Ungeduld.", options: ["was", "das", "welches"], correct: 0, expl: "Nach <i>das Einzige</i> (substantiviertes Adjektiv) → <b>was</b>." },
        { prompt: "Der Kollege, ___ ich die Verantwortung übertragen habe, ist sehr zuverlässig.", options: ["den", "dem", "dessen"], correct: 1, expl: "<i>jemandem</i> etwas übertragen → Dativ → <b>dem</b>." },
        { prompt: "Die Länder, in ___ Hauptstädten die Konferenzen stattfanden, unterzeichneten das Abkommen.", options: ["denen", "deren", "die"], correct: 1, expl: "in <i>ihren</i> Hauptstädten → Besitz, Plural → <b>deren</b>." },
        { prompt: "Die Frage, mit ___ wir uns heute beschäftigen, ist äußerst komplex.", options: ["der", "die", "deren"], correct: 0, expl: "sich beschäftigen <i>mit</i> + Dativ, feminin → <b>der</b>." },
        { prompt: "Das Abkommen, ___ Inhalt lange geheim gehalten wurde, sorgte für heftige Kritik.", options: ["dessen", "das", "dem"], correct: 0, expl: "Besitz (<i>sein</i> Inhalt), neutral → <b>dessen</b>." },
        { prompt: "Alles, ___ wir gesprochen haben, bleibt unter uns.", options: ["worüber", "über das", "über was"], correct: 0, expl: "Nach <i>alles, nichts, etwas</i> + Präposition → <b>wo(r)</b> + Präposition: <b>worüber</b>." }
      ]
    },

    /* ---------------- C-TEST ---------------- */
    { section: "Aufnahme C-Test",
      type: "gaps",
      instr: "Vervollständigen Sie die jeweiligen Lücken durch die Eingabe der fehlenden Buchstaben. Achten Sie dabei auf die orthografische und grammatische Korrektheit.",
      hint: "Beispiel: D<u>er</u> Zug na<u>ch</u> Berlin i<u>st</u> heute ga<u>nz</u> pünktlich abgef<u>ahren</u>. Achten Sie bei Wortendungen auf die grammatikalische Anpassung.",
      text: "Künstliche Intelligenz verändert zunehmend auch die Medizin. Schon he{ute} werden Computer{programme} eingesetzt, u{m} Röntgenbilder auszu{werten} oder Krank{heiten} frühzeitig z{u} erkennen. I{n} manchen Bere{ichen} erzielen s{ie} dabei vergle{ichbare} Ergebnisse w{ie} erfahrene Ärzt{innen} und Är{zte}. Befürworter bet{onen}, dass dad{urch} wertvolle Ze{it} gespart wer{den} könnte, d{ie} anschließend f{ür} Gespräche m{it} den Pati{enten} zur Verf{ügung} stünde. Krit{iker} hingegen wei{sen} darauf h{in}, dass d{ie} Programme n{ur} so g{ut} sind w{ie} die Da{ten}, mit de{nen} sie trai{niert} wurden. Si{nd} diese Da{ten} unvollständig od{er} einseitig, kön{nen} falsche Diag{nosen} die Fo{lge} sein. Auße{rdem} ist bis{lang} ungeklärt, wer die Verantwortung trägt, wenn ein Fehler passiert. Die meisten Experten sind sich daher einig, dass die endgültige Entscheidung auch künftig bei einem Menschen liegen sollte.",
      expl: "Schwierige Stellen: <i>auszu<b>werten</b></i> (Infinitiv mit zu bei trennbarem Verb), <i>in manchen Bere<b>ichen</b></i> (Dativ Plural), <i>vergle<b>ichbare</b> Ergebnisse</i> (Plural ohne Artikel), <i>mit den Pati<b>enten</b></i> (n-Deklination), <i>zur Verf<b>ügung</b> stehen</i>, <i>darauf h<b>in</b>weisen</i>, <i>mit de<b>nen</b></i> (Relativpronomen Dativ Plural), <i>Si<b>nd</b> diese Daten …</i> (Bedingungssatz ohne <i>wenn</i>)."
    },

    /* ---------------- MULTIPLE CHOICE ---------------- */
    { section: "Multiple Choice",
      type: "multi",
      instr: "Beide Sätze sollen sinnvoll miteinander verbunden werden. Kreuzen Sie die richtigen Lösungen an.",
      items: [
        { prompt: "Die Regierung hat die Steuern erhöht. Die Bürger sind unzufrieden.",
          options: ["Seitdem die Regierung die Steuern erhöht hat, sind die Bürger unzufrieden.", "Trotz der Steuererhöhung durch die Regierung sind die Bürger unzufrieden.", "Aufgrund der Steuererhöhung durch die Regierung sind die Bürger unzufrieden.", "Weil die Regierung hat die Steuern erhöht, sind die Bürger unzufrieden."],
          correct: [0, 2], expl: "<b>a</b> ✓ zeitlicher Zusammenhang mit <i>seitdem</i>. <b>b</b> ✗ <i>trotz</i> = Gegensatz, passt nicht. <b>c</b> ✓ Nominalisierung: <i>aufgrund</i> + Genitiv = weil. <b>d</b> ✗ nach <i>weil</i> Verb ans Ende." },
        { prompt: "Sie lernt sehr viel. Sie möchte das Stipendium bekommen.",
          options: ["Sie lernt sehr viel, um das Stipendium zu bekommen.", "Sie lernt sehr viel, um dass sie das Stipendium bekommt.", "Sie lernt sehr viel, damit sie das Stipendium bekommt.", "Sie lernt sehr viel, obwohl sie das Stipendium bekommen möchte."],
          correct: [0, 2], expl: "Ziel: <b>a</b> ✓ <i>um … zu</i> (gleiches Subjekt). <b>c</b> ✓ <i>damit</i> + Nebensatz. <b>b</b> ✗ „um dass“ gibt es nicht. <b>d</b> ✗ falscher Sinn." }
      ]
    },
    { type: "single",
      instr: "Welcher Passivsatz hat dieselbe Bedeutung?",
      items: [
        { prompt: "Man konnte das Problem nicht lösen.",
          options: ["Das Problem konnte nicht gelöst worden.", "Das Problem konnte nicht gelöst werden.", "Das Problem wurde nicht gelöst werden können.", "Das Problem hat nicht gelöst werden gekonnt."],
          correct: 1, expl: "Modalverb im Präteritum + Partizip II + <b>werden</b>: <i>konnte … gelöst werden</i>." },
        { prompt: "Dieses Problem lässt sich leicht lösen.",
          options: ["Dieses Problem muss leicht gelöst werden.", "Dieses Problem ist leicht gelöst worden.", "Dieses Problem wird leicht gelöst.", "Dieses Problem kann leicht gelöst werden."],
          correct: 3, expl: "Passiversatz: <i>sich lassen</i> + Infinitiv = <b>kann</b> … <b>werden</b> (Möglichkeit)." }
      ]
    },
    { type: "single",
      instr: "Welche Schlussfolgerung lässt sich aus der Grafik ziehen?",
      prompt: CHART2,
      options: [
        "Mehr als ein Viertel der Ausgaben entfällt auf Lebensmittel.",
        "Für Freizeit wird mehr ausgegeben als für Mobilität und Lernmittel zusammen.",
        "Fast die Hälfte der monatlichen Ausgaben entfällt auf die Miete.",
        "Die Ausgaben für Kleidung sind höher als die für Mobilität."
      ],
      correct: 2,
      expl: "410 € von 850 € ≈ 48 %, also fast die Hälfte. (a) 180 € ≈ 21 %, weniger als ein Viertel. (b) 70 € &lt; 60 € + 25 € = 85 €. (d) 40 € &lt; 60 €."
    },
    { type: "multi",
      instr: "Lesen Sie den Text und entscheiden Sie, welche der unten genannten Aussagen mit dem Inhalt übereinstimmen, und kreuzen Sie diese an.",
      prompt: TEXT, reading: true,
      items: [
        { prompt: "Welche Aussagen stimmen mit dem Text überein?",
          options: [
            "Das Konzept der kurzen Wege ist eine völlig neue Erfindung.",
            "Wichtige Einrichtungen des Alltags sollen ohne Auto schnell erreichbar sein.",
            "Durch Paris hat das Konzept größere Bekanntheit erlangt.",
            "Kleine Geschäfte haben in den letzten Jahrzehnten von großen Einkaufszentren profitiert.",
            "Nach Ansicht von Kritikern ist das Konzept auf dem Land schwerer umzusetzen.",
            "Kritiker befürchten, dass die Mieten in solchen Vierteln sinken könnten."
          ],
          correct: [1, 2, 4],
          expl: "<b>a</b> ✗ „eigentlich gar nicht neu“. <b>b</b> ✓ in 15 Minuten zu Fuß oder mit dem Fahrrad. <b>c</b> ✓ „Bekannt geworden … vor allem durch Paris“. <b>d</b> ✗ Sie haben unter der Konkurrenz <i>gelitten</i>. <b>e</b> ✓ in ländlichen Regionen schwerer. <b>f</b> ✗ Sie befürchten, dass die Viertel <i>teurer</i> werden." }
      ]
    },
    { type: "select",
      instr: "Setzen Sie die passenden Reflexivpronomen per Drag-n-Drop in die Sätze ein.",
      hint: "Hier als Auswahlliste. Ein Wort kann mehrmals passen. Achtung: Dativ oder Akkusativ?",
      bank: ["sich", "mich", "mir", "dich", "uns", "dir", "euch"],
      rows: [
        {s: "Ich habe ___ vorgenommen, im neuen Jahr mehr Sport zu treiben.", a: "mir", e: "sich (Dativ) <i>etwas</i> vornehmen → <b>mir</b>."},
        {s: "Wir müssen ___ endlich mit diesem Problem auseinandersetzen.", a: "uns", e: "sich auseinandersetzen mit – <i>wir</i> → <b>uns</b>."},
        {s: "Hast du ___ schon nach den Öffnungszeiten erkundigt?", a: "dich", e: "sich erkundigen nach → Akkusativ <b>dich</b>."},
        {s: "Mein Bruder kann ___ einfach nicht entscheiden.", a: "sich", e: "sich entscheiden – <i>er</i> → <b>sich</b>."},
        {s: "Diesen Erfolg habt ihr ___ wirklich verdient.", a: "euch", e: "sich (Dativ) etwas verdienen – <i>ihr</i> → <b>euch</b>."},
        {s: "Bilde ___ bloß nichts auf deine gute Note ein!", a: "dir", e: "sich (Dativ) etwas einbilden – <i>nichts</i> ist das Akkusativobjekt → <b>dir</b>."},
        {s: "Ich kann ___ leider nicht mehr an seinen Namen erinnern.", a: "mich", e: "sich erinnern an → Akkusativ <b>mich</b>."},
        {s: "Die Firma hat ___ bei ihren Kunden für die Verspätung entschuldigt.", a: "sich", e: "sich entschuldigen – <i>die Firma</i> (sie) → <b>sich</b>."}
      ]
    },
    { type: "select",
      instr: "Welche Adjektive passen zusammen? Ordnen Sie zu.",
      hint: "Gesucht ist jeweils das Gegenteil. Nicht alle Wörter passen: Manche gibt es gar nicht, und manche bedeuten etwas anderes.",
      bank: ["unzuverlässig", "verlässlos", "abstrakt", "konkretlos", "starr", "flexlos", "nachlässig", "sorglos", "verpflichtend", "unwillig", "endgültig", "nachläufig"],
      rows: [
        {s: "zuverlässig vs. ___", a: "unzuverlässig", e: "<b>unzuverlässig</b>. „verlässlos“ gibt es nicht."},
        {s: "konkret vs. ___", a: "abstrakt", e: "<b>abstrakt</b>. „konkretlos“ gibt es nicht."},
        {s: "flexibel vs. ___", a: "starr", e: "<b>starr</b> (auch: unflexibel). „flexlos“ gibt es nicht."},
        {s: "sorgfältig vs. ___", a: "nachlässig", e: "<b>nachlässig</b>. Falle: <i>sorglos</i> gibt es, bedeutet aber „ohne Sorgen“."},
        {s: "freiwillig vs. ___", a: "verpflichtend", e: "<b>verpflichtend</b> (= Pflicht). Falle: <i>unwillig</i> bedeutet „keine Lust haben“."},
        {s: "vorläufig vs. ___", a: "endgültig", e: "<b>endgültig</b>. „nachläufig“ gibt es nicht."}
      ]
    },
    { type: "select",
      instr: "Ergänzen Sie die Relativpronomen der, die, das in der korrekten Form.",
      bank: ["der", "die", "das", "den", "dem", "deren", "dessen", "denen"],
      rows: [
        {s: "Die Studie, auf ___ sich der Artikel bezieht, wurde letztes Jahr veröffentlicht.", a: "die", e: "sich beziehen <i>auf</i> + Akkusativ, feminin → <b>die</b>."},
        {s: "Die Mitarbeiter, ___ Verträge verlängert wurden, sind erleichtert.", a: "deren", e: "Besitz (<i>ihre</i> Verträge), Plural → <b>deren</b>."},
        {s: "Der Politiker, ___ man Bestechlichkeit vorwirft, ist zurückgetreten.", a: "dem", e: "<i>jemandem</i> etwas vorwerfen → Dativ → <b>dem</b>."},
        {s: "Das Problem, mit ___ wir uns befassen müssen, ist dringend.", a: "dem", e: "sich befassen <i>mit</i> + Dativ, neutral → <b>dem</b>."},
        {s: "Die Kinder, um ___ sich die Großeltern kümmern, sind sechs und acht Jahre alt.", a: "die", e: "sich kümmern <i>um</i> + Akkusativ, Plural → <b>die</b>."}
      ]
    }
  ]
};
})();
