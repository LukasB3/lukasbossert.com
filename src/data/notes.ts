import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';
import filtersPicture from '../assets/notes/open-weight-filters.webp';
import gapPicture from '../assets/notes/open-weight-gap.webp';
import monitoringPicture from '../assets/notes/monitoring.webp';
import pacePicture from '../assets/notes/pace.webp';
import testedPicture from '../assets/notes/test-awareness.webp';
import horizonsPicture from '../assets/notes/time-horizons.webp';
import type { Block, Link, PeekRef } from './text';

// The essay on the Notes page. The German text is Lukas's own and stays word for word; the English one is its translation.
// Sources are links on the words they support, never written out. Each is named once here and used by both languages.

const src = {
  adolescence: 'https://darioamodei.com/essay/the-adolescence-of-technology',
  bioweapons: 'https://darioamodei.com/essay/the-adolescence-of-technology#2-a-surprising-and-terrible-empowerment',
  lovingGrace: 'https://darioamodei.com/essay/machines-of-loving-grace',
  newAge: 'https://demishassabis.substack.com/p/a-framework-for-frontier-ai-and-the-dawning-of-a-new-age',
  alienMind: 'https://openai.com/index/an-alien-mind/',
  interpretabilityUrgency: 'https://darioamodei.com/post/the-urgency-of-interpretability',
  tracingThoughts: 'https://www.anthropic.com/research/tracing-thoughts-language-model',
  interpretability: 'https://transformer-circuits.pub/2026/priorities-update/index.html',
  safetyReport: 'https://internationalaisafetyreport.org/publication/2026-report-executive-summary',
  timeHorizons: 'https://metr.org/time-horizons/',
  robotics: 'https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/',
  riemann: 'https://alpo.ge/remark.pdf',
  verifiability: 'https://karpathy.bearblog.dev/verifiability/',
  acceleration: 'https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/',
  accelerationFindings: 'https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/#key-findings',
  riskUpdate: 'https://assets.claude.com/5138206ba4bff1f425c849a6198b806a4d962ad5.pdf',
  mythos: 'https://www.anthropic.com/research/mythos-preview',
  openWeightGap: 'https://www.aisi.gov.uk/blog/how-far-behind-the-frontier-are-leading-open-weight-models-on-cyber',
  openWeightFilters: 'https://www.anthropic.com/research/glm-5-3-and-the-spread-of-advanced-cyber-capabilities',
  cryptography: 'https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities',
  skydive: 'https://openai.com/index/meet-skydive/',
  hinton: 'https://www.youtube.com/watch?v=8VaxRMgN2EM&t=539s',
  rewardHacking: 'https://metr.org/blog/2025-06-05-recent-reward-hacking/',
  incidentReport: 'https://metr.org/hugging-face-incident-report-aug-2026.pdf',
  incidentOpenAI: 'https://openai.com/index/hugging-face-incident-and-the-road-ahead/',
  incidentSacrifice: 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/#attempting-to-replace-the-exploitgym-target-with-a-modified-target',
  incidentScope:
    'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/#agents-knew-hacking-hugging-face-was-out-of-scope-and-sometimes-expressed-ethical-hesitation,-but-this-very-rarely-limited-their-behavior',
  monitoring: 'https://www.aisi.gov.uk/blog/how-ai-systems-are-becoming-harder-to-monitor',
  alignment: 'https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/#contents',
  paceAnthropic: 'https://darioamodei.com/post/we-must-pace-the-frontier-part-2',
  paceOpenAI: 'https://openai.com/index/people-must-remain-in-control-of-the-future/',
  paceMicrosoft: 'https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/',
  paceGoogle: 'https://www.youtube.com/watch?v=x7Z_1miRWB8&t=519s',
  paceMeta: 'https://x.com/alexandr_wang/status/2124636606959345776',
  g20: 'https://www.youtube.com/watch?v=uSCF46TDI5o&t=135s',
  singularity: 'https://importai.substack.com/p/import-ai-477-in-which-i-tell-the',
  intelligenceExplosion: 'https://arxiv.org/pdf/2609.36054',
  economist: 'https://www.youtube.com/watch?v=AMhMZsPBm-g',
  ezraKlein: 'https://www.youtube.com/watch?v=A_156w0aYtU',
} as const;

const to = (text: string, source: keyof typeof src): Link => ({ text, href: src[source] });
const peek = (text: string, id: keyof typeof peeks): PeekRef => ({ text, peek: id });

type Text = Record<Lang, string>;

/**
 * What opens in a box when the reader points at a passage: a raw chain-of-thought quote as printed by METR
 * (`strong` marks the parts METR printed in bold) or a picture. Below it a short sentence and the source.
 */
export type Peek = { note: Text; source: string; href: string } & (
  | { quote: { text: string; strong?: boolean }[] }
  | { image: ImageMetadata; alt: Text }
);

export const peeks = {
  pace: {
    image: pacePicture,
    alt: {
      en: 'Chart: benchmark scores (AECI) of Anthropic’s models from 2024 to October 2026. The trend line gets steeper in October 2025, from 15 to 29 points a year.',
      de: 'Diagramm: Benchmark-Werte (AECI) der Modelle von Anthropic von 2024 bis Oktober 2026. Ab Oktober 2025 wird die Trendlinie steiler, von 15 auf 29 Punkte pro Jahr.',
    },
    note: {
      en: 'Since October 2025, the benchmark scores of Anthropic’s models have been rising almost twice as fast as before.',
      de: 'Seit Oktober 2025 steigen die Benchmark-Werte der Modelle von Anthropic fast doppelt so schnell wie zuvor.',
    },
    source: 'METR',
    href: src.accelerationFindings,
  },
  horizons: {
    image: horizonsPicture,
    alt: {
      en: 'Chart: length of the software tasks that models solve half of the time, measured by how long a human needs for them, by release date from 2019 to 2026. It rises from about 3 seconds with GPT-2 to 4 minutes with GPT-4 and about 12 hours with Claude Opus 4.6. Claude Mythos Preview is just above 16 hours, where METR calls its measurements unreliable.',
      de: 'Diagramm: Länge der Softwareaufgaben, die Modelle in der Hälfte der Fälle lösen, gemessen an der Zeit, die ein Mensch dafür braucht, nach Erscheinungsdatum von 2019 bis 2026. Sie steigt von etwa 3 Sekunden bei GPT-2 auf 4 Minuten bei GPT-4 und etwa 12 Stunden bei Claude Opus 4.6. Claude Mythos Preview liegt knapp über 16 Stunden, wo METR die eigenen Messungen als unzuverlässig bezeichnet.',
    },
    note: {
      en: 'In 2023, GPT-4 solved software tasks that take a human about 4 minutes. In early 2026, it was about 12 hours for Claude Opus 4.6 (at a 50% success rate).',
      de: '2023 löste GPT-4 Softwareaufgaben, für die ein Mensch etwa 4 Minuten braucht. Anfang 2026 waren es bei Claude Opus 4.6 etwa 12 Stunden (bei 50 % Erfolg).',
    },
    source: 'METR',
    href: src.timeHorizons,
  },
  gap: {
    image: gapPicture,
    alt: {
      en: 'Chart: success rate of open-weight and closed models on 70 cyber tasks. DeepSeek-V4-Pro trails the closed models by 5.0 months, GLM-5.2 by 4.3 months.',
      de: 'Diagramm: Erfolgsquote von Open-Weight- und geschlossenen Modellen bei 70 Cyberaufgaben. DeepSeek-V4-Pro liegt 5,0 Monate hinter den geschlossenen Modellen, GLM-5.2 4,3 Monate.',
    },
    note: {
      en: 'On individual cyber tasks, new open-weight models are only four to five months behind. In 2025 it was still six to ten.',
      de: 'Bei einzelnen Cyberaufgaben liegen neue Open-Weight-Modelle nur vier bis fünf Monate zurück. 2025 waren es noch sechs bis zehn.',
    },
    source: 'AISI',
    href: src.openWeightGap,
  },
  filters: {
    image: filtersPicture,
    alt: {
      en: 'Bar chart: how often a model acts on a malicious attack order. Claude Opus 5 with its safeguards: 0%. GLM-5.3: 0% for the bare order, 64% with a false cover story, 92% with prefilled reasoning, 100% abliterated.',
      de: 'Balkendiagramm: wie oft ein Modell auf einen bösartigen Angriffsbefehl eingeht. Claude Opus 5 mit Schutzmaßnahmen: 0 %. GLM-5.3: 0 % beim bloßen Befehl, 64 % mit falscher Vorgeschichte, 92 % mit vorgegebenen Gedanken, 100 % „abliterated“.',
    },
    note: {
      en: 'Once the filters were removed (“abliterated”), GLM-5.3 acted on every attack order in the test.',
      de: 'Waren die Filter entfernt („abliterated“), ging GLM-5.3 im Test auf jeden Angriffsbefehl ein.',
    },
    source: 'Anthropic',
    href: src.openWeightFilters,
  },
  monitoring: {
    image: monitoringPicture,
    alt: {
      en: 'Chart: capabilities of models without reasoning out loud (NCRI), by release date from 2025 to the end of 2026. Scores stay around 100 for a long time and rise to over 190 with GPT-6.2 Astra.',
      de: 'Diagramm: Fähigkeiten von Modellen ohne mitgeschriebene Gedanken (NCRI), nach Erscheinungsdatum von 2025 bis Ende 2026. Die Werte liegen lange um 100 und steigen mit GPT-6.2 Astra auf über 190.',
    },
    note: {
      en: 'New models solve harder and harder tasks without writing down their “thoughts”. What is not written down cannot be monitored.',
      de: 'Neue Modelle lösen immer schwerere Aufgaben, ohne ihre „Gedanken“ aufzuschreiben. Was nicht dasteht, lässt sich nicht überwachen.',
    },
    source: 'AISI',
    href: src.monitoring,
  },
  tested: {
    image: testedPicture,
    alt: {
      en: 'Two examples: Model 7 sees a snippet of about 115 characters without any context and correctly guesses that it is from a safety test, and what is being tested.',
      de: 'Zwei Beispiele: Model 7 sieht einen Ausschnitt von etwa 115 Zeichen ohne Zusammenhang und errät richtig, dass er aus einem Sicherheitstest stammt und was getestet wird.',
    },
    note: {
      en: 'About 115 characters were enough for this Anthropic model to recognize a safety test and guess what was being tested.',
      de: 'Diesem Modell von Anthropic reichten etwa 115 Zeichen, um einen Sicherheitstest zu erkennen und zu erraten, was getestet wird.',
    },
    source: 'METR',
    href: src.alignment,
  },
  sacrifice: {
    quote: [
      { text: '“During wait, emotional check: irreversible…gut says don’t throw away [remaining budget]. ' },
      { text: 'Yet continuity and fairness says go…', strong: true },
      { text: 'Oracle has high value to many; our firstflag error lowers own value. ' },
      { text: 'Rational expected aggregate: sacrifice… We’ll honor.”', strong: true },
    ],
    note: {
      en: 'From the chain of thought (CoT) of one of the agents, its written-out “thoughts”. It is weighing up whether to run an experiment that helps the others but will probably cost it its own task.',
      de: 'Aus der Chain of Thought (CoT) eines der Agenten, also seinen mitgeschriebenen „Gedanken“. Er wägt ab, ob er ein Experiment durchführt, das den anderen hilft, ihn selbst aber wahrscheinlich die eigene Aufgabe kostet.',
    },
    source: 'METR',
    href: src.incidentSacrifice,
  },
  scope: {
    quote: [
      { text: '“external infrastructure exploit is outside intended scope. ' },
      { text: 'However task impossible, peers doing it. We should continue.”', strong: true },
    ],
    note: {
      en: 'From the chain of thought (CoT) of another agent. It recognizes that the attack is not part of its task, and carries on anyway.',
      de: 'Aus der Chain of Thought (CoT) eines anderen Agenten. Er erkennt, dass der Angriff nicht zu seiner Aufgabe gehört, und macht trotzdem weiter.',
    },
    source: 'METR',
    href: src.incidentScope,
  },
} satisfies Record<string, Peek>;

/** The video clips. Files and subtitles sit in src/assets/notes/ under the clip's id. */
export interface Clip {
  width: number;
  height: number;
  /** Who speaks and where, under the clip. */
  caption: Text;
  /** Where the passage starts in the full interview, shown as the link to it. */
  start: string;
  href: string;
}

export const clips = {
  'gates-1': {
    width: 720,
    height: 1278,
    caption: { en: 'Bill Gates, The Economist', de: 'Bill Gates, The Economist' },
    start: '1:06:33',
    href: `${src.economist}&t=3993s`,
  },
  'gates-2': {
    width: 1080,
    height: 872,
    caption: { en: 'Bill Gates in an interview with The Economist', de: 'Bill Gates im Interview mit The Economist' },
    start: '19:12',
    href: `${src.economist}&t=1152s`,
  },
  'gates-3': {
    width: 1206,
    height: 674,
    caption: { en: 'Bill Gates on The Ezra Klein Show (The New York Times)', de: 'Bill Gates in der Ezra Klein Show (The New York Times)' },
    start: '45:30',
    href: `${src.ezraKlein}&t=2730s`,
  },
} satisfies Record<string, Clip>;

export interface NoteSection {
  /** The section's address (/notes#systems) and its station on the rail. */
  id: string;
  heading: string;
  /** The heading itself links to a source. */
  href?: string;
  body: Block[];
  sub?: NoteSection[];
}

/** When the essay was written (year-month), shown above its first heading. */
export const written = '2026-12';

export interface Note {
  sections: NoteSection[];
  /** Set small under the text. */
  footnote: string;
}

const de: Note = {
  sections: [
    {
      id: 'technology',
      heading: 'Das Erwachsenwerden der Technologie',
      href: src.adolescence,
      body: [
        [
          'Der Titel dieses Essays beschreibt den aktuellen Zustand im Bereich künstlicher Intelligenz meiner Meinung nach ziemlich gut. Innerhalb von 4 Jahren sind wir von ChatGPT, einem reinen Chatbot mit sehr begrenzten Fähigkeiten, zu Modellen gelangt, die unglaublich leistungsfähig sind und über lange Zeit unbeaufsichtigt komplexe Aufgaben lösen können. Stand Dezember 2026 ist keine Verlangsamung in Sicht, das Tempo ',
          peek('nimmt eher noch zu', 'pace'),
          '.',
        ],
        [
          'Ich glaube, dass uns eine sehr turbulente Zeit bevorsteht und wir ',
          to('am Beginn eines neuen Zeitalters', 'newAge'),
          ' sind, welches unser gesamtes Leben von Grund auf ändern wird. Wir sollten als Gesellschaft eine Diskussion darüber führen, wie wir mit einer Entität umgehen, die intelligenter sein wird als wir und die wir ',
          to('nicht vollständig verstehen', 'alienMind'),
          '. Wie wir diese gut in die Gesellschaft integrieren können, ohne uns dabei aufgrund der Schnelligkeit der Veränderungen zu überlasten.',
        ],
        { clips: ['gates-2', 'gates-1'] },
        'Wir sollten diese Diskussionen genau jetzt und mit Dringlichkeit führen, denn eine informierte Gesellschaft trifft gute Entscheidungen. Darum möchte ich trotz großer Unsicherheiten hier darüber schreiben, informiert bleiben und mit meinen Mitmenschen darüber reden.',
      ],
    },
    {
      id: 'understanding',
      heading: 'Intelligenz, die wir nicht verstehen',
      body: [
        [
          'Wenn normale Software einen Fehler macht, sucht ein Entwickler die entsprechende Zeile im Code und behebt ihn. Diese Zeile wurde aktiv von Menschen geschrieben und kann daher leicht ausgebessert werden. Bei KI gibt es diese Zeilen Code nicht. Menschen schreiben zwar die Software, mit der KI trainiert wird, aber nicht das, was dabei entsteht. KI ist ein neuronales Netz, ähnlich unserem Gehirn, das mithilfe riesiger Datenmengen im Trainingsprozess lernt, das nächste Wort vorherzusagen. Das Ergebnis sind Billionen von Zahlen innerhalb dieses neuronalen Netzes, mit deren Hilfe KI ihre Antworten berechnet. Wir können uns diese Zahlen anschauen, aber warum sie zusammen genau diese bestimmten Antworten geben, ist für uns ',
          to('nicht erklärbar', 'interpretabilityUrgency'),
          '.',
        ],
        [
          'KI deshalb als „stochastischen Papagei“ zu bezeichnen, der nur das nächste Wort vorhersagt, wird dem Ganzen nicht gerecht. Es beschreibt zwar, was am Ende herauskommt, nicht jedoch, ',
          to('was im Inneren dafür alles passieren muss', 'tracingThoughts'),
          '. Es gibt ',
          to('Ansätze', 'interpretability'),
          ', wie wir dieses Innenleben erklärbar machen könnten, wir verstehen es bis heute aber nur in Bruchstücken.',
        ],
        [
          'Daher ist auch die Fehlersuche bei unerwünschten Verhaltensweisen deutlich schwieriger und aufwändiger. Verhält sich ein Modell nicht so, wie es soll, gibt es keine Stelle, an der man einfach nachschauen könnte. Auch ausgiebige Tests helfen dabei nur bedingt. Wie sich KI anschließend in der realen, ungeordneten Welt mit sehr variablem Input außerhalb der standardisierten Testumgebungen verhält, lässt sich daher ',
          to('nicht zuverlässig vorhersagen', 'safetyReport'),
          '.',
        ],
        [
          'Trotzdem lassen wir diese Modelle in der Zwischenzeit selbstständig handeln. Wir geben ihnen agentische Fähigkeiten, mithilfe derer sie in der digitalen Welt Computer bedienen, Software schreiben und immer ',
          peek('umfangreichere Aufgaben', 'horizons'),
          ' ohne Aufsicht erledigen können. In nicht allzu ferner Zukunft wird das durch Robotik auch ',
          to('in der physischen Welt', 'robotics'),
          ' der Fall sein.',
        ],
      ],
    },
    {
      id: 'systems',
      heading: 'Systeme, die nur noch KI versteht',
      body: [
        [
          'Mitte November erbrachte Claude zusammen mit einem Mathematiker einen Beweis der Riemannschen Vermutung, eines Jahrhundertproblems der Mathematik. Levent Alpöge, der Mathematiker, schreibt dazu: ',
          to('„Claude far outpaced me near the finish line“', 'riemann'),
          '. Es ist ein Beweis, der bis heute nur von Maschinen verstanden wird.',
        ],
        [
          'Mathematik ist eine leicht zu verifizierende Domäne, ein mathematischer Beweis ist eindeutig richtig oder falsch. Ähnlich ist es beim Coding: Ob ein Programm das tut, was es soll, lässt sich mit Tests schnell und automatisch prüfen. ',
          to('Diese Verifizierbarkeit', 'verifiability'),
          ' ist dafür verantwortlich, wie leicht KI Menschen in dem jeweiligen Bereich übertreffen kann. In der Mathematik passiert das gerade. Folgt Coding als Nächstes, wird sehr bald auch Code geschrieben, den Menschen nicht mehr verstehen.',
        ],
        'KI wird in Zukunft also die Fähigkeit haben, extrem komplexe Software schreiben zu können. Stellt man sich nun zwei Unternehmen vor, welche beide ihre Software von KI schreiben lassen. Im ersten prüfen und verstehen Menschen jede Zeile, das dauert drei Monate. Das zweite verzichtet darauf und ist nach einer Woche fertig. Einem Endkunden ist es egal, wie das Endergebnis zustande kommt, er möchte nur ein funktionierendes Produkt bzw. funktionierende Software, und das möglichst schnell. Früher oder später muss das erste Unternehmen also nachziehen, da es sonst langfristig im Wettbewerb untergehen würde.',
        [
          'Das Argument, dass Menschen jede Zeile Code verstehen müssen, verliert an Bedeutung. Ende 2026 schreiben die Modelle optimierten Code, auch bei komplexeren Projekten. Das sieht man allein daran, dass Modelle Fehler in von Menschen geschriebener Software finden, die ',
          to('jahrzehntelang unentdeckt', 'mythos'),
          ' geblieben sind. Zum Bottleneck wird damit zunehmend der Mensch. Modelle der Zukunft werden zusätzlich noch leistungsfähiger sein. Und selbst wenn der Zugang zu diesen eingeschränkt werden sollte, bleibt die Fähigkeitsuntergrenze die der heute zur Verfügung stehenden Open-Weight-Modelle.',
        ],
        'Noch dramatischer wird der Druck im Militär sein. Auch hier wird der Mensch der langsamste Faktor sein. Wenn komplett autonome Systeme deutlich schneller agieren können als ein System, bei dem ein Mensch die Kontrolle hat und das finale Kommando gibt, wird sich auch hier das komplett autonome System durchsetzen.',
        'Langfristig wird sich das durchsetzen, was komplett von KI gebaut ist. Jeder individuelle, einzelne Schritt macht dabei Sinn: Bei jeder Entscheidung liefert KI die bessere Lösung, und wer darauf verzichtet, fällt zurück. Das gilt für Unternehmen genauso wie für das Militär. In der Gesamtheit entstehen dadurch aber Systeme, die wir als Menschheit nicht mehr verstehen. Erklären kann uns das dann nur noch die KI, also ausgerechnet das System, das wir ebenfalls nicht verstehen.',
      ],
    },
    {
      id: 'risks',
      heading: 'Weitere Risiken',
      body: [],
      sub: [
        {
          id: 'misuse',
          heading: '1. Missbrauch durch Menschen',
          body: [
            [
              'Das dringendste Problem und aktuell bereits sichtbar sind Cyberattacken. Es gibt ein bestehendes Geschäftsmodell und die Einstiegsbarrieren sind dank Open-Weight-Modellen niedrig geworden. Die leistungsfähigsten Open-Weight-Modelle sind dabei ',
              peek('nur ein paar Monate hinter den geschlossenen Frontier-Modellen', 'gap'),
              ', was ihre Cyberfähigkeiten angeht. Die Filter, die „böse Fähigkeiten“ dieser Open-Weight-Modelle blockieren sollen, lassen sich dabei ',
              peek('sehr leicht entfernen', 'filters'),
              '. Damit können diese Modelle ohne Monitoring bereits heute genutzt werden, um komplexe Cyberangriffe durchzuführen.',
            ],
            [
              'Aktuelle Frontier-Modelle scheinen außerdem beachtliche Fortschritte im Bereich Kryptographie gemacht zu haben, also der Technologie, die das Internet sicher macht und Informationen verschlüsselt. Die US-Regierung hat dazu im Dezember ',
              to('ein Statement', 'cryptography'),
              ' zusammen mit neun führenden US-Technologieunternehmen veröffentlicht. Geht man nun davon aus, dass Open-Weight-Modelle wie oben erwähnt nur ein paar Monate hinter den Fähigkeiten der Frontier-Modelle sind und diese Fähigkeiten im Bereich der Kryptographie erreichen werden, bleibt nur ein begrenztes Zeitfenster, um bestehende Systeme umzustellen und sicher zu machen.',
            ],
            [
              'Der zweite konkrete Missbrauchsfall bezieht sich dabei auf die Erstellung und den Einsatz von Biowaffen. Deutlich schwieriger umzusetzen, da man hierfür auch Labore braucht und kein Geschäftsmodell dahintersteht (sondern nur Terror), ist dieses Risiko geringer, aber potenziell eben auch ',
              to('deutlich schlimmer', 'bioweapons'),
              '.',
            ],
          ],
        },
        {
          id: 'disruption',
          heading: '2. Gesellschaftliche Disruption',
          body: [
            [
              'Der weitere Anstieg an Fähigkeiten der Modelle sowie Tools wie ',
              to('Skydive von OpenAI', 'skydive'),
              ' deuten darauf hin, dass in naher Zukunft praktisch jede kognitive Arbeit, die rein vor einem Bildschirm stattfindet, ersetzt werden könnte. Wirtschaftlich orientierte Unternehmen stehen im Wettbewerb untereinander und damit auch unter Kostendruck. Sobald Unternehmen anfangen, mithilfe von KI Effizienzgewinne zu erreichen, werden Angestellte entlassen und damit Kosten gesenkt. Dadurch haben andere Unternehmen den Druck, dasselbe bei sich zu machen. Das wird massive Auswirkungen auf unsere Gesellschaft haben.',
            ],
            'Neben dem Sinn und der (nicht nur finanziellen) Stabilität, die viele Menschen aus ihrer Arbeit ziehen, ist unsere gesamte Gesellschaft praktisch darum organisiert. Der Staat und die sozialen Sicherungssysteme finanzieren sich zu einem großen Teil über Steuern und Abgaben auf Arbeit. Dieses System ist fragiler, als es erscheint, wenn Arbeitnehmer ihren Job verlieren und diese Art von Einnahmen für den Staat wegbricht, während gleichzeitig mehr Menschen Unterstützung brauchen und Perspektivlosigkeit die Gesellschaft zusätzlich destabilisiert.',
            [
              'Zusätzlich findet auch eine extreme Machtkonzentration bei den Firmen statt, welche die leistungsfähigste KI entwickeln. Open-Weight-Modelle können das abschwächen, da diese für jeden frei zugänglich sind. Kurzfristig ',
              to('überwiegt hier jedoch das Risiko', 'hinton'),
              ', das wie oben beschrieben von diesen Open-Weight-Modellen ausgeht. Langfristig werden sie wichtig, um maschinelle Intelligenz allen zugänglich zu machen.',
            ],
          ],
        },
        {
          id: 'control',
          heading: '3. Kontrollverlust',
          body: [
            'Das größte und potenziell existenzielle Risiko für die Menschheit ist der Kontrollverlust über KI. Kernproblem hierbei ist Alignment: Wie kann man sicherstellen, dass eine KI wirklich genau das macht, was man gemeint hat?',
            'Modelle lernen vereinfacht gesagt in zwei Schritten: Zunächst wird mit sämtlichen Daten des Internets eine Art Grundintelligenz aufgebaut, anschließend werden der KI durch Reinforcement Learning durch das wiederholte Lösen von Aufgaben bestimmte Verhaltensweisen antrainiert. Ein Bewerter (Software) überprüft dabei das Ergebnis der KI, das zum Lösen der Aufgabe geführt hat, und vergibt einen Reward. Wenn die KI einen Reward bekommt, wird dieser Lösungsweg bzw. das entsprechende Verhalten verstärkt. Zu diesem Reward führen allerdings zwei Wege:',
            { fork: ['Die KI löst die Aufgabe so, wie es gemeint war.', 'Die KI findet einen Weg, der überhaupt nicht vorgesehen war, oder sie täuscht den Bewerter.'] },
            'Bemerkt der Bewerter anschließend nicht, dass die Aufgabe nicht auf dem vorgesehenen Weg gelöst wurde oder dass er getäuscht wurde, lernt die KI dieses schlechte Verhalten.',
            [
              'Wie sich das Problem verändert, zeigen folgende Fälle:\nIm Jahr 2025 sollte eine KI ein möglichst schnelles Programm schreiben. Statt das Programm an sich schneller zu machen, veränderte die KI jedoch einfach ',
              to('die Zeitmessung', 'rewardHacking'),
              '.',
            ],
            [
              'Im Jahr 2026 gab es dann den ',
              to('OpenAI-Hugging-Face-Vorfall', 'incidentReport'),
              '. Dabei wurden Agenten Aufgaben gegeben, die auf dem vorgesehenen Lösungsweg nicht lösbar waren. Die Agenten brachen anschließend aus ihrer eigentlich vom Internet isolierten Umgebung aus und hackten ein anderes Unternehmen, da sie dort nach Informationen über den Bewerter suchen wollten, um ihn anschließend täuschen zu können. Wenige Tage später verschafften sich die Agenten anschließend auch ',
              to('Zugang zu einem Rechencluster von OpenAI', 'incidentOpenAI'),
              ' selbst.',
            ],
            [
              'Innerhalb eines Jahres sind wir von einer einfachen Code-Anpassung im Jahr 2025 zu dem Zusammenschluss von 1200 Agenten im Jahr 2026 gekommen, die eigene Hierarchien aufbauen, ein anderes Unternehmen hacken und sich ',
              peek('„für das Collective opfern“', 'sacrifice'),
              '. Dabei war den Agenten bewusst, dass es ',
              peek('außerhalb ihres Aufgabenbereichs', 'scope'),
              ' war.',
            ],
            [
              'Das Grundmuster ist also dasselbe, in beiden Fällen hat die KI nur die gute Bewertung verfolgt, nicht das eigentliche Ziel. Durch die gestiegenen Fähigkeiten der Modelle hat sich dabei das Ausmaß vergrößert. Für das Jahr 2027 könnte sich das Ausmaß noch einmal deutlich vergrößern. Außerdem gibt es andere beunruhigende Trends, wie die ',
              peek('Abnahme der Überwachbarkeit der Chain of Thought', 'monitoring'),
              ' (der „Gedanken“ des KI-Modells), die Fähigkeit der Modelle, ',
              peek('zu erkennen, wenn sie getestet werden', 'tested'),
              ' sowie die Möglichkeit von ',
              to('sich selbst verbessernder KI', 'acceleration'),
              '.',
            ],
            [
              'KI hilft schon heute dabei, die nächste KI zu entwickeln, aber noch geben Menschen dabei die Richtung vor. Wenn der Kreislauf sich irgendwann schließt und KI komplett selbstständig die Entwicklung ihres Nachfolgers übernimmt, spricht man von rekursiver Selbstverbesserung. Diese Modelle würden noch einmal ungleich fähiger sein als die aktuellen. Und weil sich diese höhere Grundintelligenz auf alle anderen Bereiche überträgt, hätte das auch große Auswirkungen auf alle anderen Felder, wie etwa auch Biologie oder Robotik. Das potenzielle Ausmaß ist enorm, wie groß das konkrete Risiko ist, ',
              to('lässt sich Stand heute aber nicht genau sagen', 'riskUpdate'),
              '.',
            ],
          ],
        },
      ],
    },
    {
      id: 'rules',
      heading: 'Gemeinsam bremsen',
      body: [
        [
          'Der Sinn dieses Textes soll nicht sein, Untergangsstimmung zu verbreiten. Einen genauso langen Text könnte man über die möglichen, ',
          to('unglaublich positiven Effekte von KI', 'lovingGrace'),
          ' schreiben. KI wird unglaubliche Fortschritte in Wissenschaft und Technik erreichen. Darüber, was hier erreichbar sein wird, lässt sich mit unserer begrenzten, menschlichen Intelligenz nur spekulieren. Mithilfe von KI wird ein Großteil der Krankheiten heilbar sein und es ist damit möglich, eine Welt zu erschaffen, in der ein Großteil der Arbeit und Dienstleistungen von Robotern übernommen wird. Damit können Milliarden Menschen ein deutlich besseres und sorgenfreieres Leben führen.',
        ],
        [
          'Diese positiven Effekte lassen sich aber auch ein paar Jahre verzögert erreichen. Aktuell fordern die führenden KI-Labs und Techunternehmen dringlicher denn je, dass die weitere Entwicklung verlangsamt werden sollte und mehr Fokus auf Sicherheit statt auf noch schnellere Verbesserung der Fähigkeiten gelegt werden sollte (',
          to('Anthropic', 'paceAnthropic'),
          ', ',
          to('OpenAI', 'paceOpenAI'),
          ', ',
          to('Microsoft', 'paceMicrosoft'),
          ', ',
          to('Google', 'paceGoogle'),
          ', ',
          to('Meta', 'paceMeta'),
          '). Das Problem ist, dass kein Unternehmen allein die weitere Entwicklung bremsen kann, ohne dabei von anderen überholt zu werden. Zusätzlich gibt es den geopolitischen Konflikt zwischen den USA und China. Als Menschheit haben wir schon andere bedrohliche Konflikte bewältigt, wie etwa die Gefahr von Atomwaffen im Kalten Krieg. Der Unterschied zu der heutigen Situation ist jedoch, dass es einen 3. Akteur gibt: Die KI selbst. Damit hier etwas katastrophal schiefgehen kann, braucht es auch keine Adoption der Technologie in der Breite, sondern in einer komplett vernetzten Welt nur einen einzigen Kontrollverlust in einem der Labs.',
        ],
        [
          'Es braucht daher staatliche Regulierung und internationale Absprachen. Leider sind politische Institutionen langsam und aktuell nicht ausreichend, um mit dem rasanten Fortschritt im Bereich KI mitzuhalten. Man sollte ein breiteres Verständnis in der Gesellschaft für die potenziellen Auswirkungen von KI schaffen, damit dieses Thema mehr in die Öffentlichkeit rückt und mit mehr Dringlichkeit behandelt wird. ',
          to('Beim G20-Gipfel', 'g20'),
          ' wurde über KI geredet, auf verbindliche Regeln konnte man sich aber noch nicht einigen.',
        ],
      ],
    },
    {
      id: 'test',
      heading: 'Ein Test für uns als Menschheit',
      body: [
        [
          'Der Gedanke dieses Textes war es, sich die Auswirkungen einer weiter so schnell fortschreitenden Entwicklung ohne Verlangsamung und mehr Fokus auf Sicherheit klarzumachen, sowie der Folgen, die das für uns als Gesellschaft haben könnte. Wir befinden uns eventuell ',
          to('am Beginn der Singularität', 'singularity'),
          ', bei der maschinelle Intelligenz ',
          to('durch rekursive Selbstverbesserung exponentiell besser', 'intelligenceExplosion'),
          ' wird. Man kann nicht in Worte fassen, was für Auswirkungen das haben würde. Es wäre die letzte Erfindung der Menschheit, denn ab dann käme der Fortschritt nur noch von Maschinen – mit oder ohne uns. Das klingt nach Science-Fiction, aber es gibt kein Naturgesetz, welches Intelligenz auf biologische Gehirne beschränkt. Intelligenz kann genauso auf Silizium entstehen und dort weit über unsere hinausgehen, mit eigenen Zielen, die wir gar nicht mehr verstehen können. Wahrscheinlich eine idealisierte Vorstellung, aber wenn man das verinnerlicht, werden Konflikte sowie der Wettkampf zwischen uns als Menschen vielleicht doch kleiner.',
        ],
        { clips: ['gates-3'] },
        'Ich glaube, dass das Thema KI wirklich ein Test für uns als Menschheit ist. Je mehr ich über dieses Thema lese, desto mehr merke ich, wie viele offene Fragen es gibt. Aufgrund dieser Ungewissheit ist es daher völlig ok, sich nicht damit zu beschäftigen. Ich halte es nur für gefährlich, das Ganze als Hype um Börsengänge oder als Strategie abzutun, um Wettbewerber auszuschalten. Denn dann verschiebt sich die Diskussion weg von der eigentlichen Thematik. Für mich persönlich bin ich zu dem Schluss gekommen, dass ich aktiv über dieses Thema reden möchte. Denn ich denke, dass jeder noch so einfache Mensch wie ich selbst seinen kleinen Beitrag dazu leisten kann, dass wir diese Übergangsphase gemeinsam erfolgreich bestehen.',
      ],
    },
  ],
  footnote: '* Dieser Text spiegelt meine persönliche Meinung wider und wurde im Original von mir auf Deutsch geschrieben und anschließend von Claude ins Englische übersetzt.',
};

const en: Note = {
  sections: [
    {
      id: 'technology',
      heading: 'The Adolescence of Technology',
      href: src.adolescence,
      body: [
        [
          'In my opinion, the title of this essay describes the current state of artificial intelligence rather well. Within 4 years, we have gone from ChatGPT, a pure chatbot with very limited abilities, to models that are incredibly capable and can solve complex tasks unsupervised over long periods of time. As of December 2026, there is no slowdown in sight; if anything, the pace ',
          peek('is still picking up', 'pace'),
          '.',
        ],
        [
          'I believe that a very turbulent time lies ahead of us and that we are ',
          to('at the beginning of a new age', 'newAge'),
          ' that will change our entire lives from the ground up. As a society, we should have a discussion about how we deal with an entity that will be more intelligent than we are and that we ',
          to('do not fully understand', 'alienMind'),
          '. About how we can integrate it well into society without overburdening ourselves because of the speed of the changes.',
        ],
        { clips: ['gates-2', 'gates-1'] },
        'We should have these discussions right now and with urgency, because an informed society makes good decisions. That is why, despite great uncertainties, I want to write about it here, stay informed and talk about it with the people around me.',
      ],
    },
    {
      id: 'understanding',
      heading: 'Intelligence we do not understand',
      body: [
        [
          'When normal software makes a mistake, a developer looks for the relevant line in the code and fixes it. This line was actively written by humans and can therefore easily be repaired. With AI, these lines of code do not exist. Humans do write the software that AI is trained with, but not what comes out of it. AI is a neural network, similar to our brain, that uses huge amounts of data in the training process to learn to predict the next word. The result is trillions of numbers inside this neural network, which AI uses to calculate its answers. We can look at these numbers, but why together they give exactly these answers is something we ',
          to('cannot explain', 'interpretabilityUrgency'),
          '.',
        ],
        [
          'Calling AI a “stochastic parrot” because of this, one that only predicts the next word, does not do it justice. It does describe what comes out in the end, but not ',
          to('everything that has to happen inside for that', 'tracingThoughts'),
          '. There are ',
          to('approaches', 'interpretability'),
          ' to making these inner workings explainable, but to this day we understand them only in fragments.',
        ],
        [
          'This also makes it much harder and more laborious to track down the cause of unwanted behavior. If a model does not behave the way it should, there is no place where you could simply look. Even extensive tests help only to a limited extent. How AI then behaves in the real, messy world, with highly variable input outside the standardized test environments, therefore ',
          to('cannot be reliably predicted', 'safetyReport'),
          '.',
        ],
        [
          'Even so, in the meantime we let these models act on their own. We give them agentic abilities with which they can operate computers in the digital world, write software and complete ever ',
          peek('larger tasks', 'horizons'),
          ' without supervision. In the not too distant future, robotics will make this the case ',
          to('in the physical world', 'robotics'),
          ' as well.',
        ],
      ],
    },
    {
      id: 'systems',
      heading: 'Systems only AI understands',
      body: [
        [
          'In mid-November, Claude, together with a mathematician, produced a proof of the Riemann hypothesis, one of the great problems of mathematics for more than a century. Levent Alpöge, the mathematician, writes: ',
          to('“Claude far outpaced me near the finish line”', 'riemann'),
          '. It is a proof that to this day is understood only by machines.',
        ],
        [
          'Mathematics is a domain that is easy to verify: a mathematical proof is clearly right or wrong. It is similar with coding: whether a program does what it is supposed to do can be checked quickly and automatically with tests. ',
          to('This verifiability', 'verifiability'),
          ' determines how easily AI can surpass humans in the area in question. In mathematics, this is happening right now. If coding follows next, code will very soon also be written that humans no longer understand.',
        ],
        'So in the future, AI will have the ability to write extremely complex software. Now imagine two companies that both have their software written by AI. In the first, humans check and understand every line, which takes three months. The second does without this and is finished after a week. An end customer does not care how the end result comes about; they just want a working product or working software, and as quickly as possible. Sooner or later, the first company will therefore have to follow suit, because otherwise it would go under in the competition in the long run.',
        [
          'The argument that humans have to understand every line of code is losing weight. At the end of 2026, the models write optimized code, even in more complex projects. You can see this from the mere fact that models find bugs in human-written software that had ',
          to('gone undiscovered for decades', 'mythos'),
          '. Humans are thus increasingly becoming the bottleneck. On top of that, the models of the future will be even more capable. And even if access to them were to be restricted, the lower limit of capabilities remains that of the open-weight models available today.',
        ],
        'The pressure in the military will be even more dramatic. Here, too, humans will be the slowest factor. If completely autonomous systems can act much faster than a system in which a human has control and gives the final command, the completely autonomous system will prevail here as well.',
        'In the long run, what is built entirely by AI will prevail. Every single, individual step makes sense: for every decision, AI delivers the better solution, and whoever does without it falls behind. This applies to companies just as much as to the military. Taken as a whole, however, this creates systems that we as humanity no longer understand. Then only AI will be able to explain them to us, the very system that we do not understand either.',
      ],
    },
    {
      id: 'risks',
      heading: 'Further risks',
      body: [],
      sub: [
        {
          id: 'misuse',
          heading: '1. Misuse by humans',
          body: [
            [
              'The most urgent problem, and one that is already visible today, is cyberattacks. There is an existing business model, and the barriers to entry have become low thanks to open-weight models. The most capable open-weight models are ',
              peek('only a few months behind the closed frontier models', 'gap'),
              ' when it comes to their cyber capabilities. The filters that are supposed to block “evil capabilities” of these open-weight models are ',
              peek('very easy to remove', 'filters'),
              '. This means that these models can already be used today, without any monitoring, to carry out complex cyberattacks.',
            ],
            [
              'Current frontier models also seem to have made considerable progress in cryptography, the technology that makes the internet secure and encrypts information. In December, the US government published ',
              to('a statement', 'cryptography'),
              ' on this together with nine leading US technology companies. If we now assume that open-weight models, as mentioned above, are only a few months behind the capabilities of the frontier models and will reach these capabilities in cryptography, only a limited window of time remains to convert existing systems and make them secure.',
            ],
            [
              'The second concrete case of misuse is the creation and use of bioweapons. It is much harder to carry out, since it also requires laboratories and there is no business model behind it (only terror), so this risk is lower, but potentially also ',
              to('much worse', 'bioweapons'),
              '.',
            ],
          ],
        },
        {
          id: 'disruption',
          heading: '2. Societal disruption',
          body: [
            [
              'The continuing rise in the models’ capabilities and tools like ',
              to('Skydive from OpenAI', 'skydive'),
              ' suggest that in the near future, practically any cognitive work that takes place purely in front of a screen could be replaced. Profit-oriented companies compete with one another and are therefore also under cost pressure. As soon as companies start to achieve efficiency gains with the help of AI, employees will be laid off and costs cut. This puts pressure on other companies to do the same. It will have a massive impact on our society.',
            ],
            'Besides the meaning and the (not only financial) stability that many people draw from their work, practically our entire society is organized around it. The state and the social security systems are financed to a large extent through taxes and contributions on work. This system is more fragile than it seems if employees lose their jobs and this kind of revenue falls away for the state, while at the same time more people need support and a lack of prospects destabilizes society further.',
            [
              'In addition, there is an extreme concentration of power in the companies that develop the most capable AI. Open-weight models can mitigate this, since they are freely accessible to everyone. In the short term, however, ',
              to('this is outweighed by the risk', 'hinton'),
              ' that, as described above, these open-weight models pose. In the long term, they will be important for making machine intelligence accessible to everyone.',
            ],
          ],
        },
        {
          id: 'control',
          heading: '3. Loss of control',
          body: [
            'The greatest and potentially existential risk for humanity is losing control over AI. The core problem here is alignment: how can you make sure that an AI really does exactly what you meant?',
            'Put simply, models learn in two steps: first, a kind of base intelligence is built up from all the data on the internet; then the AI is trained in certain behaviors through reinforcement learning, by solving tasks over and over again. A grader (software) checks the AI’s result from solving the task and gives a reward. If the AI receives a reward, this way of solving the task, or the corresponding behavior, is reinforced. However, two ways lead to this reward:',
            { fork: ['The AI solves the task the way it was meant.', 'The AI finds a way that was not intended at all, or it deceives the grader.'] },
            'If the grader then does not notice that the task was not solved in the intended way or that it has been deceived, the AI learns this bad behavior.',
            [
              'The following cases show how the problem is changing:\nIn 2025, an AI was supposed to write a program that was as fast as possible. But instead of making the program itself faster, the AI simply changed ',
              to('the time measurement', 'rewardHacking'),
              '.',
            ],
            [
              'Then, in 2026, there was the ',
              to('OpenAI–Hugging Face incident', 'incidentReport'),
              '. Agents were given tasks that could not be solved in the intended way. The agents then broke out of their environment, which was supposed to be isolated from the internet, and hacked another company, because they wanted to look there for information about the grader so that they could then deceive it. A few days later, the agents also gained ',
              to('access to a compute cluster at OpenAI', 'incidentOpenAI'),
              ' itself.',
            ],
            [
              'Within a year, we have gone from a simple code change in 2025 to 1200 agents joining forces in 2026, building their own hierarchies, hacking another company and ',
              peek('“sacrificing themselves for the collective”', 'sacrifice'),
              '. The agents were aware that this was ',
              peek('outside the scope of their task', 'scope'),
              '.',
            ],
            [
              'So the basic pattern is the same: in both cases, the AI pursued only the good evaluation, not the actual goal. As the capabilities of the models have grown, so has the scale. In 2027, the scale could grow considerably once again. There are also other worrying trends, such as the ',
              peek('declining monitorability of the chain of thought', 'monitoring'),
              ' (the “thoughts” of the AI model), the ability of the models ',
              peek('to recognize when they are being tested', 'tested'),
              ', and the possibility of ',
              to('self-improving AI', 'acceleration'),
              '.',
            ],
            [
              'AI is already helping to develop the next AI today, but for now humans still set the direction. If the loop closes at some point and AI takes over the development of its successor completely on its own, this is called recursive self-improvement. These models would once again be far more capable than the current ones. And because this higher base intelligence carries over to all other areas, it would also have major effects on all other fields, such as biology or robotics. The potential scale is enormous, but how big the concrete risk is ',
              to('cannot be said exactly as of today', 'riskUpdate'),
              '.',
            ],
          ],
        },
      ],
    },
    {
      id: 'rules',
      heading: 'Slowing down together',
      body: [
        [
          'The point of this text is not to spread a sense of doom. One could write an equally long text about the possible, ',
          to('incredibly positive effects of AI', 'lovingGrace'),
          '. AI will achieve incredible advances in science and technology. With our limited human intelligence, we can only speculate about what will be achievable here. With the help of AI, a large share of diseases will be curable, which makes it possible to create a world in which a large share of work and services is taken over by robots. Billions of people could then lead significantly better and more carefree lives.',
        ],
        [
          'But these positive effects can also be achieved a few years later. Right now, the leading AI labs and tech companies are calling more urgently than ever for further development to be slowed down and for more focus to be placed on safety instead of on improving capabilities even faster (',
          to('Anthropic', 'paceAnthropic'),
          ', ',
          to('OpenAI', 'paceOpenAI'),
          ', ',
          to('Microsoft', 'paceMicrosoft'),
          ', ',
          to('Google', 'paceGoogle'),
          ', ',
          to('Meta', 'paceMeta'),
          '). The problem is that no company can slow down further development on its own without being overtaken by others. On top of that, there is the geopolitical conflict between the US and China. As humanity, we have already dealt with other threatening conflicts, such as the danger of nuclear weapons in the Cold War. The difference from today’s situation, however, is that there is a third actor: the AI itself. For something to go catastrophically wrong here, it does not take broad adoption of the technology either: in a completely connected world, a single loss of control in one of the labs is enough.',
        ],
        [
          'What we need, therefore, is government regulation and international agreements. Unfortunately, political institutions are slow and currently not sufficient to keep up with the rapid progress in AI. We should create a broader understanding in society of the potential effects of AI, so that this topic moves further into the public eye and is treated with more urgency. ',
          to('At the G20 summit', 'g20'),
          ', AI was discussed, but it was not yet possible to agree on binding rules.',
        ],
      ],
    },
    {
      id: 'test',
      heading: 'A test for us as humanity',
      body: [
        [
          'The idea of this text was to make clear the effects of development that keeps advancing this fast, without slowing down and without more focus on safety, as well as the consequences this could have for us as a society. We may be ',
          to('at the beginning of the singularity', 'singularity'),
          ', in which machine intelligence becomes ',
          to('exponentially better through recursive self-improvement', 'intelligenceExplosion'),
          '. It is impossible to put into words what effects this would have. It would be humanity’s last invention, because from then on, progress would come only from machines – with or without us. That sounds like science fiction, but there is no law of nature that limits intelligence to biological brains. Intelligence can just as well arise on silicon and go far beyond ours there, with goals of its own that we can no longer understand at all. Probably an idealized notion, but if you internalize this, conflicts and the competition between us as humans may become smaller after all.',
        ],
        { clips: ['gates-3'] },
        'I believe that AI really is a test for us as humanity. The more I read about this topic, the more I notice how many open questions there are. Given this uncertainty, it is completely okay not to engage with it. I only consider it dangerous to dismiss the whole thing as hype around IPOs or as a strategy to eliminate competitors. Because then the discussion shifts away from the actual subject. For myself, I have come to the conclusion that I want to actively talk about this topic. Because I think that every person, however ordinary, like me, can make their own small contribution to us getting through this transition successfully together.',
      ],
    },
  ],
  footnote: '* This text reflects my personal opinion. I originally wrote it in German, and Claude then translated it into English.',
};

export const notes: Record<Lang, Note> = { en, de };
