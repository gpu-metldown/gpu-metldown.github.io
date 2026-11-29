/* Übungstest 9 – Mettingen-Format mit Hörverstehen */
(function(){
const WF = ["Wahr", "Falsch"];

const CHART = `
<figure class="chart">
  <figcaption>Wie lange nutzen Jugendliche täglich ihr Smartphone?<br><span>Anteil der Befragten nach Nutzungsdauer pro Tag*</span></figcaption>
  <div class="bars">
    <div class="b"><span class="l">weniger als 1 Stunde</span><span class="t"><i style="width:21%"></i></span><span class="v">6 %</span></div>
    <div class="b"><span class="l">1 bis 2 Stunden</span><span class="t"><i style="width:59%"></i></span><span class="v">17 %</span></div>
    <div class="b"><span class="l">2 bis 3 Stunden</span><span class="t"><i style="width:100%"></i></span><span class="v">29 %</span></div>
    <div class="b"><span class="l">3 bis 4 Stunden</span><span class="t"><i style="width:90%"></i></span><span class="v">26 %</span></div>
    <div class="b"><span class="l">mehr als 4 Stunden</span><span class="t"><i style="width:76%"></i></span><span class="v">22 %</span></div>
  </div>
  <div class="src">* Basis: 800 Befragte zwischen 14 und 19 Jahren in Deutschland; eine Antwort pro Person; Juni 2025. Übungsdaten.</div>
</figure>`;

const TEXT = `<h3>Hunde im Büro</h3>
  <p>In immer mehr Unternehmen dürfen Mitarbeiter ihren Hund mit zur Arbeit bringen. Befürworter sind überzeugt, dass die Tiere die Stimmung verbessern: Wer seinen Hund streichelt, baut Stress ab, und gemeinsame Spaziergänge in der Mittagspause sorgen für Bewegung und Gespräche unter Kollegen. Einige Firmen nutzen das Angebot sogar, um neue Fachkräfte zu gewinnen.</p>
  <p>Doch nicht alle sind begeistert. Manche Menschen haben Angst vor Hunden oder sind allergisch gegen Tierhaare. Andere fühlen sich durch Bellen gestört. Deshalb legen viele Unternehmen klare Regeln fest: Die Kollegen im Raum müssen einverstanden sein, der Hund muss gut erzogen sein, und es dürfen nicht zu viele Tiere gleichzeitig im Büro sein.</p>
  <p>Experten raten außerdem, den Hund langsam an die neue Umgebung zu gewöhnen. Für manche Tiere ist ein lauter Arbeitsplatz eher anstrengend als angenehm.</p>`;

window.TEST = {
  id: "9",
  kind: "exam",
  minutes: 60,
  intro: `Ein neuer Test im <b>Format des Online-Tests in Mettingen</b> (Wahr oder Falsch → Relativpronomen → C-Test → Multiple Choice) – mit einem <b>Hörteil</b> am Anfang.<br>
    <b>Hören:</b> Der Text wird von der deutschen Stimme deines Geräts vorgelesen. Du kannst jeden Text <b>zweimal</b> hören – lies die Aufgaben vorher! Nach der Auswertung kannst du beliebig oft hören und den Text mitlesen. Ton anschalten 🔊<br>
    <span class="small-note">Das Telefonat und alle Grafikdaten sind erfunden – sie beschreiben nicht die echten Regeln eines Studienkollegs.</span>`,
  tasks: [
    /* ---------------- HÖREN ---------------- */
    { section: "Hörverstehen",
      type: "single", plain: true,
      instr: "Hörtext 1: Lina ruft im Sekretariat eines Studienkollegs an. Sind die Aussagen wahr oder falsch?",
      audio: { maxPlays: 2, script: [
        {sp: "Herr Becker", g: "m", text: "Studienkolleg, Sekretariat, Becker, guten Tag."},
        {sp: "Lina", g: "f", text: "Guten Tag, hier ist Lina Haddad. Ich habe mich für das Sommersemester beworben und habe eine Frage zum Aufnahmetest."},
        {sp: "Herr Becker", g: "m", text: "Gern. Was möchten Sie wissen?"},
        {sp: "Lina", g: "f", text: "In der Einladung steht, dass der Test online stattfindet. Muss ich dafür trotzdem zu Ihnen kommen?"},
        {sp: "Herr Becker", g: "m", text: "Nein, Sie machen den Test zu Hause am Computer. Sie brauchen nur eine stabile Internetverbindung. Mit einem Handy oder Tablet sollten Sie den Test aber nicht schreiben, das funktioniert nicht zuverlässig."},
        {sp: "Lina", g: "f", text: "Verstehe. Und wie lange dauert der Test?"},
        {sp: "Herr Becker", g: "m", text: "Der Deutschtest dauert fünfundvierzig Minuten. Ein Wörterbuch dürfen Sie nicht benutzen."},
        {sp: "Lina", g: "f", text: "Und wann bekomme ich das Ergebnis?"},
        {sp: "Herr Becker", g: "m", text: "Normalerweise innerhalb von zwei Wochen per E-Mail. Wenn Sie bestanden haben, bekommen Sie eine Einladung zur Anmeldung. Dafür brauchen Sie dann Ihren Pass und Ihr Schulabschlusszeugnis im Original."},
        {sp: "Lina", g: "f", text: "Muss ich etwas bezahlen?"},
        {sp: "Herr Becker", g: "m", text: "Der Test selbst ist kostenlos. Erst wenn Sie einen Platz annehmen, zahlen Sie eine Anmeldegebühr."},
        {sp: "Lina", g: "f", text: "Vielen Dank, das hat mir sehr geholfen."},
        {sp: "Herr Becker", g: "m", text: "Gern geschehen. Viel Erfolg!"}
      ]},
      items: [
        { prompt: "Lina muss für den Test persönlich zum Studienkolleg kommen.", options: WF, correct: 1, expl: "„Nein, Sie machen den Test zu Hause am Computer.“" },
        { prompt: "Für den Test braucht man eine stabile Internetverbindung.", options: WF, correct: 0, expl: "„Sie brauchen nur eine stabile Internetverbindung.“" },
        { prompt: "Man kann den Test problemlos auf dem Handy schreiben.", options: WF, correct: 1, expl: "„Mit einem Handy oder Tablet sollten Sie den Test aber nicht schreiben.“" },
        { prompt: "Der Deutschtest dauert eine Dreiviertelstunde.", options: WF, correct: 0, expl: "45 Minuten = eine Dreiviertelstunde. Im Test werden Zahlen oft anders ausgedrückt!" },
        { prompt: "Während des Tests darf man ein Wörterbuch benutzen.", options: WF, correct: 1, expl: "„Ein Wörterbuch dürfen Sie nicht benutzen.“" },
        { prompt: "Für den Aufnahmetest muss man nichts bezahlen.", options: WF, correct: 0, expl: "„Der Test selbst ist kostenlos.“ Erst die Anmeldung kostet etwas." }
      ]
    },
    { type: "single",
      instr: "Hörtext 2: Sie hören einen Radiobericht. Wählen Sie die richtige Antwort.",
      audio: { maxPlays: 2, script: [
        {sp: "Reporter", g: "m", text: "In vielen deutschen Städten entstehen seit einigen Jahren Gemeinschaftsgärten. Auf ungenutzten Flächen, zum Beispiel auf alten Parkplätzen oder auf Dächern, bauen Nachbarn gemeinsam Gemüse, Kräuter und Blumen an. In einem Garten in Leipzig, den wir besucht haben, gärtnern Menschen aus mehr als fünfzehn Ländern."},
        {sp: "Reporter", g: "m", text: "Für viele Teilnehmende geht es nicht in erster Linie um das Gemüse. Eine Rentnerin erzählt uns:"},
        {sp: "Rentnerin", g: "f", text: "Hier lerne ich meine Nachbarn kennen. Früher habe ich in meinem Haus niemanden gekannt. Das ist für mich das Wichtigste."},
        {sp: "Reporter", g: "m", text: "Auch für Familien mit Kindern sind die Gärten interessant: Die Kinder lernen, wie Tomaten wachsen und woher das Essen kommt. Die Gärten haben aber auch Vorteile für die Stadt. Pflanzen kühlen die Umgebung an heißen Tagen und bieten Bienen und anderen Insekten Nahrung."},
        {sp: "Reporter", g: "m", text: "Ein Problem ist allerdings, dass viele Gärten nur befristete Verträge haben. Wenn die Stadt eine Fläche für Wohnungen braucht, müssen die Gärtner oft nach wenigen Jahren wieder umziehen. Deshalb fordern die Initiativen langfristige Lösungen von der Politik."}
      ]},
      items: [
        { prompt: "Wo entstehen die Gemeinschaftsgärten?",
          options: ["nur in großen Parks", "auf ungenutzten Flächen wie Parkplätzen oder Dächern", "in privaten Gärten", "nur am Stadtrand"],
          correct: 1, expl: "„Auf ungenutzten Flächen, zum Beispiel auf alten Parkplätzen oder auf Dächern“." },
        { prompt: "Was ist für die Rentnerin das Wichtigste am Garten?",
          options: ["das günstige Gemüse", "die frische Luft", "der Kontakt zu den Nachbarn", "die Arbeit mit Kindern"],
          correct: 2, expl: "„Hier lerne ich meine Nachbarn kennen … Das ist für mich das Wichtigste.“" },
        { prompt: "Welchen Vorteil haben die Gärten für die Stadt?",
          options: ["Sie kühlen an heißen Tagen die Umgebung.", "Sie schaffen neue Wohnungen.", "Sie senken die Mieten.", "Sie ersetzen Parkplätze für Autos."],
          correct: 0, expl: "„Pflanzen kühlen die Umgebung an heißen Tagen.“" },
        { prompt: "Welches Problem nennt der Bericht?",
          options: ["Es gibt zu wenige Interessenten.", "Das Gemüse wird oft gestohlen.", "Die Gärten sind zu teuer.", "Viele Gärten dürfen nur für eine begrenzte Zeit bleiben."],
          correct: 3, expl: "„… dass viele Gärten nur <b>befristete</b> Verträge haben.“ Befristet = nur für eine begrenzte Zeit." }
      ]
    },

    /* ---------------- WAHR ODER FALSCH ---------------- */
    { section: "Wahr oder Falsch",
      type: "single", plain: true,
      instr: "Entscheiden Sie anhand der Grafik: Ist die Aussage wahr oder falsch?",
      prompt: CHART,
      items: [
        { prompt: "Jeder Befragte konnte nur eine Antwort geben.", options: WF, correct: 0, expl: "„eine Antwort pro Person“." },
        { prompt: "Die Werte ergeben zusammen 100 Prozent.", options: WF, correct: 0, expl: "6 + 17 + 29 + 26 + 22 = 100. (Bei Mehrfachauswahl wäre die Summe größer als 100.)" },
        { prompt: "Die größte Gruppe nutzt das Smartphone zwei bis drei Stunden täglich.", options: WF, correct: 0, expl: "29 % – der höchste Wert." },
        { prompt: "Fast die Hälfte der Befragten nutzt das Smartphone mehr als drei Stunden täglich.", options: WF, correct: 0, expl: "3–4 Stunden (26 %) + mehr als 4 Stunden (22 %) = 48 %." },
        { prompt: "Mehr als zehn Prozent der Befragten nutzen das Smartphone weniger als eine Stunde täglich.", options: WF, correct: 1, expl: "Nur 6 %." },
        { prompt: "Alle Befragten waren volljährig.", options: WF, correct: 1, expl: "Die Befragten waren zwischen <b>14</b> und 19 Jahre alt." },
        { prompt: "Mehr Jugendliche nutzen das Smartphone über vier Stunden als ein bis zwei Stunden täglich.", options: WF, correct: 0, expl: "22 % &gt; 17 %." },
        { prompt: "Die Grafik zeigt die Antworten von Erwachsenen.", options: WF, correct: 1, expl: "Befragt wurden Jugendliche (14–19 Jahre)." },
        { prompt: "Die Befragung fand im Winter statt.", options: WF, correct: 1, expl: "Juni = Sommer." },
        { prompt: "Etwa ein Viertel der Befragten nutzt das Smartphone drei bis vier Stunden täglich.", options: WF, correct: 0, expl: "26 % ≈ ein Viertel (25 %)." }
      ]
    },

    /* ---------------- RELATIVPRONOMEN ---------------- */
    { section: "Relativpronomen",
      type: "single",
      instr: "Ergänzen Sie die Lücken durch ein Relativpronomen, indem Sie die richtige Form ankreuzen.",
      items: [
        { prompt: "Der Arzt, ___ mich untersucht hat, war sehr freundlich.", options: ["der", "den", "dem"], correct: 0, expl: "<i>der Arzt</i> ist Subjekt im Relativsatz → Nominativ <b>der</b>." },
        { prompt: "Die Patientin, ___ Operation gut verlaufen ist, darf morgen nach Hause.", options: ["die", "deren", "dessen"], correct: 1, expl: "Besitz, feminin → <b>deren</b>." },
        { prompt: "Das Medikament, ___ der Arzt mir verschrieben hat, wirkt schnell.", options: ["dem", "das", "dessen"], correct: 1, expl: "<i>etwas</i> verschreiben → Akkusativ neutral → <b>das</b>." },
        { prompt: "Die Krankenschwestern, ___ ich danken möchte, arbeiten auf Station 3.", options: ["die", "deren", "denen"], correct: 2, expl: "<i>jemandem</i> danken → Dativ Plural → <b>denen</b>." },
        { prompt: "Das Krankenhaus, in ___ meine Schwester arbeitet, ist sehr modern.", options: ["das", "dem", "den"], correct: 1, expl: "<i>in</i> + Dativ (wo?), neutral → <b>dem</b>." },
        { prompt: "Der Patient, ___ Bein gebrochen ist, muss lange liegen.", options: ["dessen", "der", "deren"], correct: 0, expl: "Besitz, maskulin → <b>dessen</b>." },
        { prompt: "Die Ärztin, mit ___ ich telefoniert habe, hat mir einen Termin gegeben.", options: ["dem", "die", "der"], correct: 2, expl: "<i>mit</i> + Dativ, feminin → <b>der</b>." },
        { prompt: "Es gibt vieles, ___ man für seine Gesundheit tun kann.", options: ["das", "was", "welches"], correct: 1, expl: "Nach <i>vieles</i> → <b>was</b>." },
        { prompt: "Die Medikamente, ___ man ohne Rezept kaufen kann, gibt es in jeder Apotheke.", options: ["die", "denen", "deren"], correct: 0, expl: "<i>etwas</i> kaufen → Akkusativ Plural → <b>die</b>." },
        { prompt: "Der Termin, auf ___ ich drei Wochen gewartet habe, wurde abgesagt.", options: ["dem", "den", "der"], correct: 1, expl: "warten <i>auf</i> + Akkusativ, maskulin → <b>den</b>." }
      ]
    },

    /* ---------------- C-TEST ---------------- */
    { section: "Aufnahme C-Test",
      type: "gaps",
      instr: "Vervollständigen Sie die jeweiligen Lücken durch die Eingabe der fehlenden Buchstaben. Achten Sie dabei auf die orthografische und grammatische Korrektheit.",
      hint: "Beispiel: D<u>as</u> Studienkolleg begi<u>nnt</u> i<u>m</u> März. – Achten Sie bei Wortendungen auf die grammatikalische Anpassung.",
      text: "Deutsch{land} gehört z{u} den beliebtesten Studienländern d{er} Welt. Derz{eit} studieren hi{er} rund 400.000 jun{ge} Menschen a{us} dem Ausland, vie{le} von ihnen kom{men} aus Indi{en} und China. Ein wich{tiger} Grund dafü{r} ist, da{ss} an staatl{ichen} Hochschulen mei{st|stens} keine Studiengebühren anfa{llen}. Außerdem genie{ßen} deutsche Abschlüsse weltw{eit} einen gu{ten} Ruf, beson{ders} in d{en} Ingenieurwissenschaften. Allerd{ings} ist d{er} Anfang f{ür} viele ni{cht} leicht. Ne{ben} der Spra{che} müssen si{e} sich a{n} ein neu{es} Lernsystem gewö{hnen}, eine Woh{nung} finden u{nd} viele Formu{lare} ausfü{llen}. Vie{le} Hochschulen bieten deshalb spezielle Beratungsangebote für internationale Studierende an.",
      expl: "Wichtige Stellen: <i>jun<b>ge</b> Menschen</i> (Plural ohne Artikel), <i>ein wich<b>tiger</b> Grund</i> (maskulin nach <i>ein</i>), <i>da<b>ss</b></i>, <i>an staatl<b>ichen</b> Hochschulen</i> (Dativ Plural), <i>genie<b>ßen</b></i> (ß!), <i>einen gu<b>ten</b> Ruf</i> (Akkusativ maskulin), <i>ein neu<b>es</b> Lernsystem</i> (neutral nach <i>ein</i>), <i>sich gewö<b>hnen</b> an</i>."
    },

    /* ---------------- MULTIPLE CHOICE ---------------- */
    { section: "Multiple Choice",
      type: "multi",
      instr: "Beide Sätze sollen sinnvoll miteinander verbunden werden. Kreuzen Sie die richtigen Lösungen an.",
      items: [
        { prompt: "Er ist krank. Er kann nicht zur Prüfung kommen.",
          options: ["Weil er krank ist, kann er nicht zur Prüfung kommen.", "Er ist krank, deshalb kann er nicht zur Prüfung kommen.", "Er ist krank, obwohl er nicht zur Prüfung kommen kann.", "Er ist krank, denn er kann nicht zur Prüfung kommen."],
          correct: [0, 1], expl: "<b>a</b> ✓ und <b>b</b> ✓: Krankheit = Grund, Prüfung verpassen = Folge. <b>c</b> ✗ falscher Sinn. <b>d</b> ✗ <i>denn</i> nennt einen Grund – hier wäre die Folge der Grund (vertauscht)." },
        { prompt: "Ich lerne Deutsch. Gleichzeitig arbeite ich in einem Café.",
          options: ["Während ich Deutsch lerne, arbeite ich in einem Café.", "Ich lerne Deutsch, und gleichzeitig arbeite ich in einem Café.", "Während ich lerne Deutsch, arbeite ich in einem Café.", "Ich lerne Deutsch, nachdem ich in einem Café arbeite."],
          correct: [0, 1], expl: "<b>a</b> ✓ <i>während</i> = gleichzeitig, Verb am Ende. <b>b</b> ✓ zwei Hauptsätze mit <i>und</i>. <b>c</b> ✗ Verb muss ans Ende. <b>d</b> ✗ <i>nachdem</i> = vorher, nicht gleichzeitig." }
      ]
    },
    { type: "single",
      instr: "Wie lautet der Satz im Passiv?",
      items: [
        { prompt: "Man hatte das Paket schon geöffnet.",
          options: ["Das Paket wurde schon geöffnet.", "Das Paket war schon geöffnet worden.", "Das Paket ist schon geöffnet worden.", "Das Paket hatte schon geöffnet worden."],
          correct: 1, expl: "Aktiv im <b>Plusquamperfekt</b> → Passiv: <b>war</b> + Partizip II + <b>worden</b>." },
        { prompt: "Man repariert die Heizung morgen.",
          options: ["Die Heizung wird morgen repariert worden.", "Die Heizung hat morgen repariert.", "Die Heizung wurde morgen repariert.", "Die Heizung wird morgen repariert."],
          correct: 3, expl: "Aktiv im <b>Präsens</b> → Passiv Präsens: <b>wird</b> + Partizip II." }
      ]
    },
    { type: "multi",
      instr: "Lesen Sie den Text und entscheiden Sie, welche der unten genannten Aussagen mit dem Inhalt übereinstimmen, und kreuzen Sie diese an.",
      prompt: TEXT, reading: true,
      items: [
        { prompt: "Welche Aussagen stimmen mit dem Text überein?",
          options: [
            "Laut Befürwortern helfen Hunde im Büro, Stress abzubauen.",
            "Alle Mitarbeiter finden Hunde im Büro gut.",
            "Manche Firmen nutzen Bürohunde, um neue Mitarbeiter zu gewinnen.",
            "In vielen Firmen darf man den Hund nur mitbringen, wenn die Kollegen einverstanden sind.",
            "Für Hunde ist das Büro immer ein angenehmer Ort.",
            "Experten empfehlen, den Hund sofort jeden Tag mitzubringen."
          ],
          correct: [0, 2, 3],
          expl: "<b>a</b> ✓ „Wer seinen Hund streichelt, baut Stress ab“. <b>b</b> ✗ „Doch nicht alle sind begeistert.“ <b>c</b> ✓ „um neue Fachkräfte zu gewinnen“. <b>d</b> ✓ „Die Kollegen im Raum müssen einverstanden sein“. <b>e</b> ✗ Für manche Tiere ist es eher anstrengend. <b>f</b> ✗ Den Hund <i>langsam</i> an die Umgebung gewöhnen." }
      ]
    },
    { type: "select",
      instr: "Setzen Sie die passende Präposition per Drag-n-Drop in die Sätze ein.",
      hint: "Hier als Auswahlliste. Zwei Wörter bleiben übrig.",
      bank: ["an", "auf", "für", "mit", "über", "von", "vor", "zu", "nach", "um"],
      rows: [
        {s: "Sie hat sich ___ ein Stipendium beworben.", a: "um", e: "sich bewerben <b>um</b> + Akkusativ."},
        {s: "Ich muss mich erst ___ den neuen Stundenplan gewöhnen.", a: "an", e: "sich gewöhnen <b>an</b> + Akkusativ."},
        {s: "Wir haben lange ___ das Thema diskutiert.", a: "über", e: "diskutieren <b>über</b> + Akkusativ."},
        {s: "Er hat sich ___ seine Verspätung entschuldigt.", a: "für", e: "sich entschuldigen <b>für</b> + Akkusativ."},
        {s: "Ich bin ___ meinem Ergebnis sehr zufrieden.", a: "mit", e: "zufrieden sein <b>mit</b> + Dativ."},
        {s: "Ob ich den Kurs bestehe, hängt ___ der Prüfung ab.", a: "von", e: "abhängen <b>von</b> + Dativ."},
        {s: "Sie schützt sich ___ der Sonne.", a: "vor", e: "sich schützen <b>vor</b> + Dativ."},
        {s: "Ich gratuliere dir ___ deinem Geburtstag!", a: "zu", e: "gratulieren <b>zu</b> + Dativ."}
      ]
    },
    { type: "select",
      instr: "Welche Adjektive passen zusammen? Ordnen Sie zu.",
      hint: "Gesucht ist jeweils das Gegenteil. Nicht alle Wörter passen – und manche Wörter gibt es gar nicht.",
      bank: ["hilfsbereit", "egolos", "humorvoll", "ernstlos", "flexibel", "sturlos", "verschwenderisch", "sparlos", "unzufrieden", "unehrlich", "ehrlos", "pünktlich"],
      rows: [
        {s: "egoistisch vs. ___", a: "hilfsbereit", e: "<b>hilfsbereit</b> (denkt an andere). „egolos“ gibt es nicht."},
        {s: "ernst vs. ___", a: "humorvoll", e: "<b>humorvoll</b>. „ernstlos“ gibt es nicht."},
        {s: "stur vs. ___", a: "flexibel", e: "<b>flexibel</b> (kann seine Meinung ändern). „sturlos“ gibt es nicht."},
        {s: "sparsam vs. ___", a: "verschwenderisch", e: "<b>verschwenderisch</b> (gibt zu viel aus). „sparlos“ gibt es nicht."},
        {s: "zufrieden vs. ___", a: "unzufrieden", e: "<b>unzufrieden</b>."},
        {s: "ehrlich vs. ___", a: "unehrlich", e: "<b>unehrlich</b>. Falle: „ehrlos“ gibt es zwar, es bedeutet aber „ohne Ehre“ – nicht das Gegenteil von ehrlich."}
      ]
    }
  ]
};
})();
