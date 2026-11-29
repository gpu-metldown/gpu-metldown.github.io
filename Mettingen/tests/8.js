/* Übungstest 8 – so nah wie möglich am echten Online-Test Mettingen (Aufbau wie 07.12.2024, Aufgabentypen vom 16.12.2024) */
(function(){
const WF = ["Wahr", "Falsch"];

const CHART = `
<figure class="chart">
  <figcaption>Wonach wählen Studienanfänger ihre Hochschule?<br><span>Anteil der Befragten, für die der Grund „sehr wichtig“ ist*</span></figcaption>
  <div class="bars">
    <div class="b"><span class="l">Studienangebot</span><span class="t"><i style="width:100%"></i></span><span class="v">71 %</span></div>
    <div class="b"><span class="l">Ruf der Hochschule</span><span class="t"><i style="width:90%"></i></span><span class="v">64 %</span></div>
    <div class="b"><span class="l">Nähe zum Wohnort</span><span class="t"><i style="width:68%"></i></span><span class="v">48 %</span></div>
    <div class="b"><span class="l">Lebenshaltungskosten in der Stadt</span><span class="t"><i style="width:63%"></i></span><span class="v">45 %</span></div>
    <div class="b"><span class="l">Freizeitangebot</span><span class="t"><i style="width:31%"></i></span><span class="v">22 %</span></div>
    <div class="b"><span class="l">Freunde studieren dort</span><span class="t"><i style="width:25%"></i></span><span class="v">18 %</span></div>
  </div>
  <div class="src">* Basis: 2.150 Studienanfängerinnen und Studienanfänger in Deutschland; Mehrfachnennung möglich; Befragung im Oktober 2025. Übungsdaten.</div>
</figure>`;

const TEXT = `<h3>Morgen fange ich an!</h3>
  <p>Fast jeder kennt das: Eine wichtige Aufgabe wartet, doch statt sie zu erledigen, räumt man lieber den Schreibtisch auf oder schaut noch schnell aufs Handy. Psychologen nennen dieses Verhalten Prokrastination. Lange galt es einfach als Faulheit. Heute weiß man jedoch, dass meistens etwas anderes dahintersteckt: Viele Menschen schieben vor allem Aufgaben auf, die unangenehme Gefühle auslösen – zum Beispiel die Angst zu scheitern oder Langeweile.</p>
  <p>Besonders häufig betroffen sind Studierende. Im Studium gibt es oft bis zur Prüfung keine festen Termine, und niemand kontrolliert, ob man regelmäßig lernt. Wer prokrastiniert, lernt deshalb häufig erst in den letzten Tagen – mit viel Stress und schlechteren Ergebnissen.</p>
  <p>Was hilft? Fachleute empfehlen, große Aufgaben in kleine Schritte zu teilen und sich feste Zeiten zum Arbeiten zu setzen. Auch das Handy sollte in dieser Zeit in einem anderen Raum liegen. Wichtig ist außerdem, sich für erledigte Schritte zu belohnen, statt sich für Verzögerungen zu bestrafen.</p>`;

window.TEST = {
  id: "8",
  kind: "exam",
  minutes: 45,
  intro: `Dieser Test ist <b>so nah wie möglich am echten Online-Test in Mettingen</b> gebaut: gleiche Reihenfolge wie die Klausur vom 07.12.2024 (Wahr oder Falsch → Relativpronomen → C-Test → Multiple Choice), gleiche Arbeitsanweisungen und dieselben Aufgabentypen wie am 16.12.2024 (Mehrfachauswahl, Drag-and-Drop, Auswahllisten).<br>
    Zeit wie im echten Test: <b>45 Minuten</b>. Die Grafikdaten sind erfunden.`,
  tasks: [
    /* ---------------- WAHR ODER FALSCH ---------------- */
    { section: "Wahr oder Falsch",
      type: "single", plain: true,
      instr: "Entscheiden Sie anhand der Grafik: Ist die Aussage wahr oder falsch?",
      prompt: CHART,
      items: [
        { prompt: "Die Befragten durften mehrere Gründe nennen.", options: WF, correct: 0, expl: "„Mehrfachnennung möglich“." },
        { prompt: "Für die meisten Befragten ist das Studienangebot sehr wichtig.", options: WF, correct: 0, expl: "71 % – der höchste Wert und mehr als die Hälfte." },
        { prompt: "Die Grafik zeigt absolute Zahlen.", options: WF, correct: 1, expl: "Es sind <b>Prozentangaben</b> (Anteile)." },
        { prompt: "Der Ruf der Hochschule ist den Befragten wichtiger als die Nähe zum Wohnort.", options: WF, correct: 0, expl: "64 % &gt; 48 %." },
        { prompt: "Fast die Hälfte der Befragten findet die Nähe zum Wohnort sehr wichtig.", options: WF, correct: 0, expl: "48 % = fast die Hälfte." },
        { prompt: "Die Kosten in der Stadt spielen für die Befragten keine Rolle.", options: WF, correct: 1, expl: "45 % finden die Lebenshaltungskosten sehr wichtig." },
        { prompt: "Für etwa jeden fünften Befragten ist das Freizeitangebot sehr wichtig.", options: WF, correct: 0, expl: "22 % ≈ ein Fünftel (20 %)." },
        { prompt: "Die Befragung wurde unter Schülerinnen und Schülern durchgeführt.", options: WF, correct: 1, expl: "Befragt wurden <b>Studienanfänger</b>, keine Schüler." },
        { prompt: "Dass Freunde an derselben Hochschule studieren, ist den Befragten am wenigsten wichtig.", options: WF, correct: 0, expl: "18 % – der niedrigste Wert." },
        { prompt: "Die Befragung fand im Jahr 2026 statt.", options: WF, correct: 1, expl: "Oktober <b>2025</b>." }
      ]
    },

    /* ---------------- RELATIVPRONOMEN ---------------- */
    { section: "Relativpronomen",
      type: "single",
      instr: "Ergänzen Sie die Lücken durch ein Relativpronomen, indem Sie die richtige Form ankreuzen.",
      items: [
        { prompt: "Die Busse, ___ in der Innenstadt fahren, sind oft voll.", options: ["die", "denen", "deren"], correct: 0, expl: "<i>Busse</i> (Plural), Subjekt → <b>die</b>." },
        { prompt: "Der Bahnhof, an ___ wir uns treffen, ist neu gebaut worden.", options: ["den", "dem", "der"], correct: 1, expl: "<i>an</i> + Dativ (wo?), maskulin → <b>dem</b>." },
        { prompt: "Viele Pendler, ___ Arbeitsweg sehr lang ist, ziehen in die Stadt.", options: ["die", "dessen", "deren"], correct: 2, expl: "Besitz, Bezugswort <i>Pendler</i> (Plural) → <b>deren</b>." },
        { prompt: "Das Fahrrad, ___ ich jeden Tag benutze, ist schon zehn Jahre alt.", options: ["dem", "dessen", "das"], correct: 2, expl: "<i>etwas</i> benutzen → Akkusativ neutral → <b>das</b>." },
        { prompt: "Die Straßenbahn, mit ___ ich zur Uni fahre, kommt oft zu spät.", options: ["die", "der", "den"], correct: 1, expl: "<i>mit</i> + Dativ, feminin → <b>der</b>." },
        { prompt: "Ein Problem, ___ viele Städte haben, ist der Lärm.", options: ["dem", "das", "der"], correct: 1, expl: "<i>etwas</i> haben → Akkusativ neutral → <b>das</b>." },
        { prompt: "Die Autofahrer, ___ die Parkplätze zu teuer sind, nehmen den Bus.", options: ["die", "deren", "denen"], correct: 2, expl: "<i>jemandem</i> ist etwas zu teuer → Dativ Plural → <b>denen</b>." },
        { prompt: "Der Stadtteil, ___ Mieten stark gestiegen sind, liegt im Zentrum.", options: ["der", "dessen", "deren"], correct: 1, expl: "Besitz, Bezugswort <i>der Stadtteil</i> (maskulin) → <b>dessen</b> – auch wenn <i>Mieten</i> Plural ist!" },
        { prompt: "Die Brücke, über ___ täglich tausende Autos fahren, muss repariert werden.", options: ["die", "der", "dem"], correct: 0, expl: "<i>über</i> + Akkusativ (Bewegung, wohin?), feminin → <b>die</b>." },
        { prompt: "Der Verkehr ist ein Thema, über ___ in der Stadt viel diskutiert wird.", options: ["den", "dem", "das"], correct: 2, expl: "diskutieren <i>über</i> + Akkusativ, <i>das</i> Thema → <b>das</b>." }
      ]
    },

    /* ---------------- C-TEST ---------------- */
    { section: "Aufnahme C-Test",
      type: "gaps",
      instr: "Vervollständigen Sie die jeweiligen Lücken durch die Eingabe der fehlenden Buchstaben. Achten Sie dabei auf die orthografische und grammatische Korrektheit.",
      hint: "Beispiel (wie im echten Test): D<u>ie</u> Prüfung begi<u>nnt</u> morgen u<u>m</u> neun Uhr. – Achten Sie bei Wortendungen auf die grammatikalische Anpassung.",
      text: "Jed{er} Mensch i{n} Deutschland verbr{aucht} durchschnittlich ru{nd} 125 Liter Was{ser} pro T{ag}. D{er} größte Te{il} davon wi{rd} für Körperpflege u{nd} Toilettenspülung genu{tzt}, nur e{in} kleiner Anteil zu{m} Trinken u{nd} Kochen. Da{s} klingt zunä{chst} nach se{hr} viel, do{ch} im Verglei{ch} mit and{eren} Industrieländern i{st} der Verbrauch rela{tiv} gering. I{n} den letzten Jahrze{hnten} ist e{r} sogar lei{cht} gesunken, we{il} moderne Wasch{maschinen} und Toil{etten} deutlich wen{iger} Wasser benö{tigen}. Trotzdem rat{en} Experten daz{u}, sparsam m{it} Wasser umzu{gehen}, de{nn} durch d{ie} trockenen Sommer d{er} vergangenen Jah{re} sinken in manchen Regionen d{ie} Grundwasserspiegel.",
      expl: "Wichtige Stellen: <i>verbr<b>aucht</b></i>, <i>genu<b>tzt</b></i> (Passiv: wird … genutzt), <i>zu<b>m</b> Trinken</i>, <i>mit and<b>eren</b> Industrieländern</i> (Dativ Plural), <i>in den letzten Jahrze<b>hnten</b></i> (Dativ Plural), <i>umzu<b>gehen</b></i> (trennbares Verb + zu), <i>der vergangenen Jah<b>re</b></i> (Genitiv Plural)."
    },

    /* ---------------- MULTIPLE CHOICE ---------------- */
    { section: "Multiple Choice",
      type: "multi",
      instr: "Beide Sätze sollen sinnvoll miteinander verbunden werden. Kreuzen Sie die richtigen Lösungen an.",
      items: [
        { prompt: "Das Wetter war schlecht. Wir sind wandern gegangen.",
          options: ["Obwohl das Wetter schlecht war, sind wir wandern gegangen.", "Das Wetter war schlecht, trotzdem sind wir wandern gegangen.", "Das Wetter war schlecht, deshalb sind wir wandern gegangen.", "Trotz das Wetter schlecht war, sind wir wandern gegangen."],
          correct: [0, 1], expl: "<b>a</b> ✓ <i>obwohl</i> + Verb am Ende. <b>b</b> ✓ <i>trotzdem</i> + Verb auf Position 2. <b>c</b> ✗ falscher Sinn (Grund statt Gegengrund). <b>d</b> ✗ <i>trotz</i> ist eine Präposition (trotz des schlechten Wetters), keine Konjunktion." },
        { prompt: "Ich habe mich beeilt. Ich wollte den Zug nicht verpassen.",
          options: ["Ich habe mich beeilt, damit ich den Zug nicht verpasse.", "Ich habe mich beeilt, um den Zug nicht zu verpassen.", "Ich habe mich beeilt, weil ich wollte den Zug nicht verpassen.", "Ich habe mich beeilt, um ich den Zug nicht verpasse."],
          correct: [0, 1], expl: "Ziel: <b>damit</b> + Nebensatz oder <b>um … zu</b> + Infinitiv. <b>c</b> ✗ nach <i>weil</i> Verb ans Ende (<i>weil ich … verpassen wollte</i>). <b>d</b> ✗ <i>um</i> und <i>damit</i> vermischt." }
      ]
    },
    { type: "single",
      instr: "Wie lautet der Satz im Passiv?",
      items: [
        { prompt: "Die Polizei nahm den Dieb gestern fest.",
          options: ["Der Dieb wird gestern von der Polizei festgenommen.", "Der Dieb ist gestern von der Polizei festgenommen worden.", "Der Dieb wurde gestern von der Polizei festgenommen.", "Der Dieb wurde gestern von der Polizei festgenommen worden."],
          correct: 2, expl: "Aktiv im <b>Präteritum</b> (nahm … fest) → Passiv Präteritum: <b>wurde</b> + Partizip II. b wäre Perfekt – die Zeitform muss gleich bleiben." },
        { prompt: "Man muss die Medikamente kühl lagern.",
          options: ["Die Medikamente müssen kühl gelagert werden.", "Die Medikamente müssen kühl gelagert worden.", "Die Medikamente werden kühl lagern müssen.", "Die Medikamente muss kühl gelagert werden."],
          correct: 0, expl: "Passiv mit Modalverb: <b>müssen</b> + Partizip II + <b>werden</b>; Plural → <i>müssen</i>." }
      ]
    },
    { type: "multi",
      instr: "Lesen Sie den Text und entscheiden Sie, welche der unten genannten Aussagen mit dem Inhalt übereinstimmen, und kreuzen Sie diese an.",
      prompt: TEXT, reading: true,
      items: [
        { prompt: "Welche Aussagen stimmen mit dem Text überein?",
          options: [
            "Prokrastination bedeutet, wichtige Aufgaben aufzuschieben.",
            "Nach heutigem Wissen ist Prokrastination vor allem ein Zeichen von Faulheit.",
            "Häufig werden Aufgaben aufgeschoben, die negative Gefühle hervorrufen.",
            "Studierende prokrastinieren selten, weil sie viele feste Termine haben.",
            "Wer erst kurz vor der Prüfung lernt, hat oft mehr Stress.",
            "Fachleute raten, sich für Verzögerungen zu bestrafen."
          ],
          correct: [0, 2, 4],
          expl: "<b>a</b> ✓ Beschreibung im 1. Absatz. <b>b</b> ✗ Es galt <i>lange</i> als Faulheit – heute weiß man, dass etwas anderes dahintersteckt. <b>c</b> ✓ „Aufgaben, die unangenehme Gefühle auslösen“. <b>d</b> ✗ Im Studium gibt es oft <i>keine</i> festen Termine. <b>e</b> ✓ „mit viel Stress und schlechteren Ergebnissen“. <b>f</b> ✗ Man soll sich <i>belohnen</i>, statt sich zu bestrafen." }
      ]
    },
    { type: "select",
      instr: "Setzen Sie die passenden Reflexivpronomen per Drag-n-Drop in die Sätze ein.",
      hint: "Hier als Auswahlliste. Ein Wort kann mehrmals passen.",
      bank: ["sich", "mich", "mir", "dich", "uns", "dir", "euch"],
      rows: [
        {s: "Ich interessiere ___ sehr für Biologie.", a: "mich", e: "sich interessieren für – <i>ich</i> → Akkusativ <b>mich</b>."},
        {s: "Hast du ___ am Wochenende gut erholt?", a: "dich", e: "sich erholen – <i>du</i> → <b>dich</b>."},
        {s: "Wir haben ___ im Studienkolleg kennengelernt.", a: "uns", e: "sich kennenlernen – <i>wir</i> → <b>uns</b>."},
        {s: "Er kann ___ nicht entscheiden, welches Fach er studieren soll.", a: "sich", e: "sich entscheiden – <i>er</i> → <b>sich</b>."},
        {s: "Ihr solltet ___ beim Lernen nicht vom Handy ablenken lassen.", a: "euch", e: "sich ablenken lassen – <i>ihr</i> → <b>euch</b>."},
        {s: "Ich habe ___ beim Sport das Bein gebrochen.", a: "mir", e: "sich (Dativ) etwas brechen – es gibt schon ein Akkusativobjekt (<i>das Bein</i>) → <b>mir</b>."},
        {s: "Du musst ___ keine Sorgen machen.", a: "dir", e: "sich (Dativ) Sorgen machen – Akkusativobjekt <i>keine Sorgen</i> → <b>dir</b>."},
        {s: "Die Studierenden bereiten ___ auf die Prüfung vor.", a: "sich", e: "sich vorbereiten – <i>sie</i> (Plural) → <b>sich</b>."}
      ]
    },
    { type: "select",
      instr: "Welche Adjektive passen zusammen? Ordnen Sie zu.",
      hint: "Gesucht ist jeweils das Gegenteil. Nicht alle Wörter passen – und manche Wörter gibt es gar nicht.",
      bank: ["traurig", "fröhlos", "schweigsam", "gesprächlos", "leichtsinnig", "vorsichtlos", "arrogant", "bescheidenlos", "unselbstständig", "höflich", "intolerant", "pünktlich"],
      rows: [
        {s: "fröhlich vs. ___", a: "traurig", e: "<b>traurig</b>. „fröhlos“ gibt es nicht."},
        {s: "gesprächig vs. ___", a: "schweigsam", e: "<b>schweigsam</b> (sagt wenig). „gesprächlos“ gibt es nicht."},
        {s: "vorsichtig vs. ___", a: "leichtsinnig", e: "<b>leichtsinnig</b>. „vorsichtlos“ gibt es nicht."},
        {s: "bescheiden vs. ___", a: "arrogant", e: "<b>arrogant</b> (eingebildet). „bescheidenlos“ gibt es nicht."},
        {s: "selbstständig vs. ___", a: "unselbstständig", e: "<b>unselbstständig</b>."},
        {s: "tolerant vs. ___", a: "intolerant", e: "<b>intolerant</b>."}
      ]
    },
    { type: "select",
      instr: "Ergänzen Sie die Relativpronomen der, die, das in der korrekten Form.",
      bank: ["der", "die", "das", "den", "dem", "deren", "dessen", "denen"],
      rows: [
        {s: "Das ist die Professorin, ___ Vorlesung ich besuche.", a: "deren", e: "Besitz, feminin → <b>deren</b>."},
        {s: "Der Laptop, ___ ich mir gekauft habe, war sehr teuer.", a: "den", e: "<i>etwas</i> kaufen → Akkusativ maskulin → <b>den</b>."},
        {s: "Die Kinder, mit ___ ich Fußball spiele, sind sehr nett.", a: "denen", e: "<i>mit</i> + Dativ Plural → <b>denen</b>."},
        {s: "Das Fach, für ___ ich mich interessiere, heißt Pharmazie.", a: "das", e: "<i>für</i> + Akkusativ, neutral → <b>das</b>."},
        {s: "Der Mann, ___ ich den Weg gezeigt habe, kam aus Polen.", a: "dem", e: "<i>jemandem</i> etwas zeigen → Dativ maskulin → <b>dem</b>."}
      ]
    }
  ]
};
})();
