/* Übungstest 13 – genau wie der Online-Aufnahmetest Mettingen, etwas schwerer */
(function(){
const WF = ["Wahr", "Falsch"];

const bar = (label, val, max, txt) => `<div class="b"><span class="l">${label}</span><span class="t"><i style="width:${Math.round(val / max * 100)}%"></i></span><span class="v">${txt}</span></div>`;

const CHART1 = `
<figure class="chart">
  <figcaption>Wie informieren sich junge Erwachsene über Nachrichten?<br><span>Befragte zwischen 18 und 29 Jahren, Angaben in Prozent, 2015 und 2025*</span></figcaption>
  <div class="bars">
    ${bar("Fernsehen 2015", 54, 68, "54 %")}
    ${bar("Fernsehen 2025", 31, 68, "31 %")}
    ${bar("Zeitung 2015", 28, 68, "28 %")}
    ${bar("Zeitung 2025", 11, 68, "11 %")}
    ${bar("Soziale Medien 2015", 37, 68, "37 %")}
    ${bar("Soziale Medien 2025", 68, 68, "68 %")}
    ${bar("Nachrichten-Websites 2015", 45, 68, "45 %")}
    ${bar("Nachrichten-Websites 2025", 49, 68, "49 %")}
    ${bar("Radio 2015", 33, 68, "33 %")}
    ${bar("Radio 2025", 24, 68, "24 %")}
  </div>
  <div class="src">* Mehrfachnennungen möglich. Übungsdaten.</div>
</figure>`;

const CHART2 = `
<figure class="chart">
  <figcaption>Wie viele Stunden schlafen Studierende pro Nacht?<br><span>Anteil der Befragten in Prozent*</span></figcaption>
  <div class="bars">
    ${bar("weniger als 5 Std.", 6, 37, "6 %")}
    ${bar("5 bis unter 6 Std.", 24, 37, "24 %")}
    ${bar("6 bis unter 7 Std.", 37, 37, "37 %")}
    ${bar("7 bis 8 Std.", 25, 37, "25 %")}
    ${bar("mehr als 8 Std.", 8, 37, "8 %")}
  </div>
  <div class="src">* eine Antwort pro Person. Übungsdaten.</div>
</figure>`;

const TEXT = `<h3>Zurück ins Büro?</h3>
  <p>Während der Corona-Pandemie arbeiteten Millionen Beschäftigte plötzlich von zu Hause aus. Was zunächst als Notlösung gedacht war, hat sich bei vielen Unternehmen dauerhaft durchgesetzt: Zahlreiche Firmen bieten ihren Mitarbeitern inzwischen an, an einigen Tagen pro Woche im Homeoffice zu arbeiten.</p>
  <p>Die Vorteile liegen auf der Hand: Der Weg zur Arbeit entfällt, und viele Beschäftigte können Beruf und Familie leichter miteinander vereinbaren. Studien deuten zudem darauf hin, dass die Produktivität im Homeoffice nicht zwangsläufig sinkt. Allerdings berichten manche Beschäftigte, dass ihnen der persönliche Austausch mit Kollegen fehlt und dass es ihnen schwerfällt, nach Feierabend abzuschalten.</p>
  <p>Einige große Unternehmen fordern ihre Angestellten mittlerweile auf, wieder häufiger ins Büro zu kommen. Sie argumentieren, dass neue Ideen vor allem im direkten Gespräch entstünden. Kritiker halten dagegen, dass die Firmen damit vor allem ihre teuren Büroflächen rechtfertigen wollten.</p>`;

window.TEST = {
  id: "13",
  kind: "exam",
  minutes: 45,
  intro: `Aufbau <b>genau wie der echte Online-Aufnahmetest in Mettingen</b>: Wahr oder Falsch → Relativpronomen → Aufnahme C-Test → Multiple Choice.<br>
    Zeit: <b>45 Minuten</b>. <b>Diesmal etwas schwerer:</b> Prozent und <i>Prozentpunkte</i>, Relativpronomen nach Präpositionen mit Genitiv (<i>auf deren Hilfe</i>), <i>was</i> nach Superlativ, Passiv mit Modalverb im Perfekt, <i>je … desto</i> und <i>ohne … zu</i> sowie ein C-Test mit Wissenschaftssprache. Die Grafikdaten sind erfunden.`,
  tasks: [
    /* ---------------- WAHR ODER FALSCH ---------------- */
    { section: "Wahr oder Falsch",
      type: "single", plain: true,
      instr: "Entscheiden Sie anhand der Grafik: Ist die Aussage wahr oder falsch?",
      prompt: CHART1,
      items: [
        { prompt: "Der Anteil der jungen Erwachsenen, die sich über soziale Medien informieren, ist um 31 Prozentpunkte gestiegen.", options: WF, correct: 0, expl: "68 − 37 = 31 <b>Prozentpunkte</b>." },
        { prompt: "Der Anteil der jungen Erwachsenen, die sich über soziale Medien informieren, ist um 31 Prozent gestiegen.", options: WF, correct: 1, expl: "Achtung: Prozent ≠ Prozentpunkte! Von 37 auf 68 ist ein Anstieg um 31 <b>Prozentpunkte</b>. In Prozent sind das etwa 84 % (31 ÷ 37)." },
        { prompt: "2025 informierten sich mehr junge Erwachsene über Nachrichten-Websites als über das Fernsehen.", options: WF, correct: 0, expl: "49 % &gt; 31 %." },
        { prompt: "Bei allen Medien ist der Anteil zwischen 2015 und 2025 gesunken.", options: WF, correct: 1, expl: "Soziale Medien (37 → 68) und Nachrichten-Websites (45 → 49) sind <b>gestiegen</b>." },
        { prompt: "Der Anteil derjenigen, die Zeitung lesen, ist auf weniger als die Hälfte gesunken.", options: WF, correct: 0, expl: "Die Hälfte von 28 wäre 14. 11 &lt; 14." },
        { prompt: "2015 war das Fernsehen die am häufigsten genannte Nachrichtenquelle.", options: WF, correct: 0, expl: "2015: Fernsehen 54 %, der höchste Wert in diesem Jahr." },
        { prompt: "Die Werte des Jahres 2025 ergeben zusammen 100 Prozent.", options: WF, correct: 1, expl: "31 + 11 + 68 + 49 + 24 = 183 %. Mehrfachnennungen waren möglich." },
        { prompt: "Das Radio hat weniger Prozentpunkte verloren als das Fernsehen.", options: WF, correct: 0, expl: "Radio: −9; Fernsehen: −23." },
        { prompt: "Die Befragten waren zwischen 18 und 29 Jahre alt.", options: WF, correct: 0, expl: "So steht es in der Unterzeile." },
        { prompt: "Bei den Nachrichten-Websites hat sich der Anteil am stärksten verändert.", options: WF, correct: 1, expl: "Nur +4 Punkte, die <b>kleinste</b> Veränderung. Am stärksten: soziale Medien (+31)." }
      ]
    },

    /* ---------------- RELATIVPRONOMEN ---------------- */
    { section: "Relativpronomen",
      type: "single",
      instr: "Ergänzen Sie die Lücken durch ein Relativpronomen, indem Sie die richtige Form ankreuzen.",
      items: [
        { prompt: "Die Kollegin, auf ___ Hilfe ich mich immer verlassen konnte, geht in Rente.", options: ["deren", "die", "der"], correct: 0, expl: "Die Präposition <i>auf</i> gehört zu <i>Hilfe</i>. Besitz (ihre Hilfe), feminin → <b>deren</b>." },
        { prompt: "Das Projekt, an ___ Erfolg zuerst niemand geglaubt hatte, wurde ausgezeichnet.", options: ["dem", "dessen", "das"], correct: 1, expl: "an <i>seinen</i> Erfolg glauben → Besitz, neutral → <b>dessen</b>." },
        { prompt: "Wir hatten zehn Bewerber, von ___ wir drei eingeladen haben.", options: ["denen", "deren", "die"], correct: 0, expl: "<i>von</i> + Dativ Plural → <b>denen</b>." },
        { prompt: "Der Vertrag, ___ Bedingungen wir nicht akzeptieren konnten, wurde nicht unterschrieben.", options: ["deren", "dessen", "dem"], correct: 1, expl: "Besitz (seine Bedingungen), Bezugswort maskulin → <b>dessen</b>, nicht „deren“, obwohl <i>Bedingungen</i> Plural ist!" },
        { prompt: "Es gibt noch vieles, ___ ich lernen muss.", options: ["das", "was", "welches"], correct: 1, expl: "Nach <i>vieles, alles, nichts, etwas</i> → <b>was</b>." },
        { prompt: "Das ist das Beste, ___ mir passieren konnte.", options: ["was", "das", "dem"], correct: 0, expl: "Nach einem substantivierten Superlativ (<i>das Beste</i>) → <b>was</b>." },
        { prompt: "Die Nachbarn, mit ___ Kindern unsere Tochter spielt, kommen aus Polen.", options: ["deren", "denen", "dessen"], correct: 0, expl: "mit <i>ihren</i> Kindern → Besitz, Plural → <b>deren</b>. (<i>mit denen</i> würde heißen: mit den Nachbarn selbst.)" },
        { prompt: "Der Kunde, ___ wir das Angebot geschickt hatten, hat sich nicht gemeldet.", options: ["den", "dem", "dessen"], correct: 1, expl: "<i>jemandem</i> etwas schicken → Dativ maskulin → <b>dem</b>." },
        { prompt: "Die Gründe, aus ___ er gekündigt hat, sind bis heute unklar.", options: ["denen", "deren", "die"], correct: 0, expl: "<i>aus</i> + Dativ Plural → <b>denen</b>." },
        { prompt: "Er hat die Prüfung schon beim ersten Versuch bestanden, ___ alle überrascht hat.", options: ["was", "das", "die"], correct: 0, expl: "Das Relativpronomen bezieht sich auf den <b>ganzen Satz</b> → <b>was</b>." }
      ]
    },

    /* ---------------- C-TEST ---------------- */
    { section: "Aufnahme C-Test",
      type: "gaps",
      instr: "Vervollständigen Sie die jeweiligen Lücken durch die Eingabe der fehlenden Buchstaben. Achten Sie dabei auf die orthografische und grammatische Korrektheit.",
      hint: "Beispiel: D<u>er</u> Zug na<u>ch</u> Berlin i<u>st</u> heute ga<u>nz</u> pünktlich abgef<u>ahren</u>. Achten Sie bei Wortendungen auf die grammatikalische Anpassung.",
      text: "Schätzungen zufolge spricht mehr als die Hälfte der Weltbevölkerung im Alltag mindestens zwei Sprachen. Lange Ze{it} wurde angen{ommen}, dass Kin{der} durch ei{ne} zweite Spr{ache} überfordert wür{den}. Heute we{iß} man jed{och}, dass eh{er} das Gege{nteil} der Fa{ll} ist. Zahlr{eiche} Untersuchungen ha{ben} gezeigt, da{ss} mehrsprachige Mens{chen} häufig bes{ser} zwischen versch{iedenen} Aufgaben wech{seln} können. I{hr} Gehirn i{st} es gew{ohnt}, ständig z{u} entscheiden, wel{che} Sprache ger{ade} benötigt wi{rd}. Einige Fors{cher} vermuten so{gar}, dass Mehrspra{chigkeit} im Al{ter} vor besti{mmten} Krankheiten schü{tzen} könnte. Aller{dings} sind di{ese} Ergebnisse no{ch} umstritten, d{a} nicht al{le} Studien z{u} denselben Ergeb{nissen} gekommen si{nd}. Unbestritten i{st} hingegen, dass das Erlernen einer Sprache den Zugang zu anderen Kulturen erleichtert.",
      expl: "Schwierige Stellen: <i>angen<b>ommen</b></i> (Partizip II von <i>annehmen</i>), <i>überfordert wür<b>den</b></i> (Konjunktiv II), <i>we<b>iß</b></i> (ß!), <i>zwischen versch<b>iedenen</b> Aufgaben</i> (Dativ Plural), <i>vor besti<b>mmten</b> Krankheiten</i> (Dativ Plural, Doppel-m), <i>d<b>a</b></i> (Grund), <i>zu denselben Ergeb<b>nissen</b></i> (Dativ Plural, Doppel-s)."
    },

    /* ---------------- MULTIPLE CHOICE ---------------- */
    { section: "Multiple Choice",
      type: "multi",
      instr: "Beide Sätze sollen sinnvoll miteinander verbunden werden. Kreuzen Sie die richtigen Lösungen an.",
      items: [
        { prompt: "Man lernt mehr Vokabeln. Man versteht Texte besser.",
          options: ["Je mehr Vokabeln man lernt, desto man versteht Texte besser.", "Je mehr Vokabeln man lernt, desto besser versteht man Texte.", "Je mehr man lernt Vokabeln, desto besser versteht man Texte.", "Je mehr Vokabeln man lernt, umso besser versteht man Texte."],
          correct: [1, 3], expl: "<i>je</i> + Nebensatz (Verb am Ende), <i>desto/umso</i> + Komparativ + <b>Verb</b> + Subjekt. <b>a</b> ✗ „desto besser versteht man“. <b>c</b> ✗ im <i>je</i>-Satz steht das Verb am Ende." },
        { prompt: "Er ist gegangen. Er hat sich nicht verabschiedet.",
          options: ["Er ist gegangen, ohne zu sich verabschieden.", "Er ist gegangen, damit er sich nicht verabschiedet hat.", "Er ist gegangen, ohne sich zu verabschieden.", "Er ist gegangen, ohne dass er sich verabschiedet hat."],
          correct: [2, 3], expl: "<b>c</b> ✓ <i>ohne … zu</i> + Infinitiv (das Reflexivpronomen steht vor <i>zu</i>). <b>d</b> ✓ <i>ohne dass</i> + Nebensatz. <b>a</b> ✗ Wortstellung. <b>b</b> ✗ falscher Sinn (<i>damit</i> = Ziel)." }
      ]
    },
    { type: "single",
      instr: "Wie lautet der Satz im Passiv?",
      items: [
        { prompt: "Man hat den Termin verschieben müssen.",
          options: ["Der Termin ist verschoben werden müssen.", "Der Termin hat verschoben werden müssen.", "Der Termin hat verschoben worden müssen.", "Der Termin musste verschoben geworden."],
          correct: 1, expl: "Perfekt mit Modalverb: <b>hat</b> + Partizip II + <b>werden</b> + <b>müssen</b> (Infinitiv!). Mit Modalverb immer <i>haben</i>, nie „worden“." },
        { prompt: "Man wird die Straße nächstes Jahr erneuern.",
          options: ["Die Straße wird nächstes Jahr erneuert worden sein.", "Die Straße wird nächstes Jahr erneuert geworden.", "Die Straße wird nächstes Jahr erneuert werden.", "Die Straße wurde nächstes Jahr erneuert werden."],
          correct: 2, expl: "Futur I Passiv: <b>wird</b> + Partizip II + <b>werden</b>. (a) wäre Futur II, also eine andere Zeitform." }
      ]
    },
    { type: "single",
      instr: "Welche Schlussfolgerung lässt sich aus der Grafik ziehen?",
      prompt: CHART2,
      options: [
        "Die meisten Studierenden schlafen mindestens sieben Stunden pro Nacht.",
        "Mehr als die Hälfte der Studierenden schläft sechs bis sieben Stunden.",
        "Ein Drittel der Studierenden schläft mindestens sieben Stunden pro Nacht.",
        "Fast jeder dritte Studierende schläft weniger als fünf Stunden."
      ],
      correct: 2,
      expl: "7 bis 8 Std. (25 %) + mehr als 8 Std. (8 %) = 33 %, also ein Drittel. (a) ✗ nur 33 %. (b) ✗ 37 % ist weniger als die Hälfte. (d) ✗ nur 6 %."
    },
    { type: "multi",
      instr: "Lesen Sie den Text und entscheiden Sie, welche der unten genannten Aussagen mit dem Inhalt übereinstimmen, und kreuzen Sie diese an.",
      prompt: TEXT, reading: true,
      items: [
        { prompt: "Welche Aussagen stimmen mit dem Text überein?",
          options: [
            "Homeoffice war ursprünglich nicht als dauerhafte Lösung geplant.",
            "Inzwischen arbeiten die meisten Beschäftigten ausschließlich zu Hause.",
            "Laut Studien arbeiten Menschen im Homeoffice deutlich weniger produktiv.",
            "Manchen Beschäftigten fällt es schwer, Arbeit und Freizeit zu trennen.",
            "Alle Unternehmen wollen, dass ihre Mitarbeiter wieder ins Büro kommen.",
            "Kritiker vermuten, dass es den Firmen auch um die Kosten für ihre Büros geht."
          ],
          correct: [0, 3, 5],
          expl: "<b>a</b> ✓ „zunächst als Notlösung gedacht“. <b>b</b> ✗ nur „an einigen Tagen pro Woche“. <b>c</b> ✗ die Produktivität sinkt „nicht zwangsläufig“. <b>d</b> ✓ „schwerfällt, nach Feierabend abzuschalten“. <b>e</b> ✗ nur „einige große Unternehmen“. <b>f</b> ✓ „teure Büroflächen rechtfertigen“." }
      ]
    },
    { type: "select",
      instr: "Setzen Sie die passenden Reflexivpronomen per Drag-n-Drop in die Sätze ein.",
      hint: "Hier als Auswahlliste. Ein Wort kann mehrmals passen. Achtung: Dativ oder Akkusativ?",
      bank: ["sich", "mich", "mir", "dich", "uns", "dir", "euch"],
      rows: [
        {s: "Ich kann ___ ein Leben ohne Internet nicht vorstellen.", a: "mir", e: "sich (Dativ) <i>etwas</i> vorstellen. <i>ein Leben</i> ist das Akkusativobjekt → <b>mir</b>."},
        {s: "Du musst ___ bis morgen entscheiden.", a: "dich", e: "sich entscheiden → Akkusativ <b>dich</b>."},
        {s: "Wir haben ___ lange über das Thema unterhalten.", a: "uns", e: "sich unterhalten – <i>wir</i> → <b>uns</b>."},
        {s: "Hast du ___ das gut überlegt?", a: "dir", e: "sich (Dativ) <i>etwas</i> überlegen. <i>das</i> ist das Akkusativobjekt → <b>dir</b>."},
        {s: "Ich habe ___ schnell an die neue Wohnung gewöhnt.", a: "mich", e: "sich gewöhnen an → Akkusativ <b>mich</b>."},
        {s: "Ihr müsst ___ mehr Mühe geben.", a: "euch", e: "sich Mühe geben – <i>ihr</i> → <b>euch</b> (Dativ und Akkusativ sind gleich)."},
        {s: "Sie ist beim Skifahren gestürzt und hat ___ den Arm gebrochen.", a: "sich", e: "sich (Dativ) den Arm brechen – <i>sie</i> → <b>sich</b>."},
        {s: "Darf ich ___ kurz deinen Stift ausleihen?", a: "mir", e: "sich (Dativ) <i>etwas</i> ausleihen. <i>deinen Stift</i> ist das Akkusativobjekt → <b>mir</b>."}
      ]
    },
    { type: "select",
      instr: "Welche Adjektive passen zusammen? Ordnen Sie zu.",
      hint: "Gesucht ist jeweils das Gegenteil. Nicht alle Wörter passen, denn manche gibt es gar nicht.",
      bank: ["geizig", "kleinzügig", "pessimistisch", "unoptimistisch", "leichtsinnig", "vorsichtslos", "verschwenderisch", "sparlos", "überheblich", "bescheidenlos", "dauerhaft", "übergehend"],
      rows: [
        {s: "großzügig vs. ___", a: "geizig", e: "<b>geizig</b>. „kleinzügig“ gibt es nicht."},
        {s: "optimistisch vs. ___", a: "pessimistisch", e: "<b>pessimistisch</b>. „unoptimistisch“ ist kein normales Wort."},
        {s: "vorsichtig vs. ___", a: "leichtsinnig", e: "<b>leichtsinnig</b> (auch: unvorsichtig). „vorsichtslos“ gibt es nicht."},
        {s: "sparsam vs. ___", a: "verschwenderisch", e: "<b>verschwenderisch</b> (= gibt viel Geld unnötig aus). „sparlos“ gibt es nicht."},
        {s: "bescheiden vs. ___", a: "überheblich", e: "<b>überheblich</b> (= hält sich für besser als andere). „bescheidenlos“ gibt es nicht."},
        {s: "vorübergehend vs. ___", a: "dauerhaft", e: "<b>dauerhaft</b>. „übergehend“ ist kein Adjektiv."}
      ]
    },
    { type: "select",
      instr: "Ergänzen Sie die Relativpronomen der, die, das in der korrekten Form.",
      bank: ["der", "die", "das", "den", "dem", "deren", "dessen", "denen"],
      rows: [
        {s: "Die Firma, für ___ mein Vater arbeitet, sucht neue Mitarbeiter.", a: "die", e: "<i>für</i> + Akkusativ, feminin → <b>die</b>."},
        {s: "Das Buch, von ___ Autor alle sprechen, habe ich noch nicht gelesen.", a: "dessen", e: "von <i>seinem</i> Autor → Besitz, neutral → <b>dessen</b>."},
        {s: "Es gibt Menschen, ___ man einfach nicht helfen kann.", a: "denen", e: "<i>jemandem</i> helfen → Dativ Plural → <b>denen</b>."},
        {s: "Der Grund, aus ___ ich anrufe, ist leider unangenehm.", a: "dem", e: "<i>aus</i> + Dativ, maskulin → <b>dem</b>."},
        {s: "Die Ärztin, ___ Praxis gerade neu eröffnet wurde, ist sehr nett.", a: "deren", e: "Besitz (ihre Praxis), feminin → <b>deren</b>."}
      ]
    }
  ]
};
})();
