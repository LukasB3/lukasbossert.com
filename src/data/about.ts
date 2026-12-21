import type { Lang } from '../i18n';

type Text = Record<Lang, string>;

export interface Entry {
  label: Text;
  meta?: Text;
  short: Text;
  title?: Text;
  long: Text;
}

export const intro: Text[] = [
  {
    en: 'Since 2023 I have been working as a data engineer at Stadtwerke Ulm/Neu-Ulm (SWU), as a working student alongside my studies. I develop Python services, REST APIs and automated data pipelines and model the underlying databases. I’m studying Intelligent Systems (M.Sc.) at Technische Hochschule Ulm.',
    de: 'Seit 2023 arbeite ich als Data Engineer bei den Stadtwerken Ulm/Neu-Ulm (SWU), als Werkstudent neben dem Studium. Ich entwickle Python-Services, REST-APIs und automatisierte Datenpipelines und modelliere die zugehörigen Datenbanken. Ich studiere Intelligent Systems (M.Sc.) an der Technischen Hochschule Ulm.',
  },
  {
    en: 'Working in a team and in close coordination with the business departments, I see these applications through from gathering requirements to running them in production. The services run in Docker containers, deployed and operated via Portainer. What matters to me is that applications and pipelines not only work today, but can also be understood and further developed by others tomorrow. That is why I put particular emphasis on error handling, validation, testing and documentation.',
    de: 'Im Team und in enger Abstimmung mit den Fachbereichen begleite ich diese Anwendungen von der Anforderungsaufnahme bis hin zum produktiven Betrieb. Die Services laufen containerisiert mit Docker, Deployment und Betrieb erfolgen über Portainer. Dabei ist mir wichtig, dass Anwendungen und Pipelines nicht nur heute funktionieren, sondern auch morgen von anderen verstanden und weiterentwickelt werden können. Deshalb lege ich besonderen Wert auf Fehlerbehandlung, Validierung, Tests und Dokumentation.',
  },
];

export const tech: { label: Text; items: string }[] = [
  { label: { en: 'Data & ML', de: 'Daten & ML' }, items: 'pandas, scikit-learn, LightGBM, Pyomo' },
  { label: { en: 'Web & APIs', de: 'Web & APIs' }, items: 'FastAPI, Flask, Pydantic, Dash/Plotly' },
  { label: { en: 'Databases', de: 'Datenbanken' }, items: 'PostgreSQL/PostGIS, MariaDB, SQLAlchemy' },
  { label: { en: 'Background jobs', de: 'Hintergrundjobs' }, items: 'Celery, Redis' },
  { label: { en: 'Infrastructure & tooling', de: 'Infrastruktur & Tooling' }, items: 'Docker, Docker Compose, Portainer, Git, uv, pytest' },
];

export const applications: Entry[] = [
  {
    label: { en: 'Energy trading', de: 'Energiehandel' },
    short: {
      en: 'Microservices and data pipelines that automatically feed market data into the energy trading system.',
      de: 'Microservices und Datenpipelines, die Marktdaten automatisiert ins Energiehandelssystem liefern.',
    },
    long: {
      en: 'The microservices connect external data sources to the trading system, while the pipelines fetch and process market data on a regular schedule. If something fails, monitoring sends an alert by email, the code is covered by automated tests, and the business requirements are documented in feature files.',
      de: 'Die Microservices binden externe Datenquellen an das Handelssystem an, die Pipelines rufen Marktdaten periodisch ab und bereiten sie auf. Bei Fehlern informiert ein Monitoring per E-Mail, automatisierte Tests sichern den Code ab, und die Fachanforderungen sind in Feature Files dokumentiert.',
    },
  },
  {
    label: { en: 'EV charging infrastructure Ulm', de: 'E-Ladeinfrastruktur Ulm' },
    short: {
      en: 'Platform for monitoring, reporting and planning the charging infrastructure, with a dashboard and automated customer reports.',
      de: 'Plattform für Monitoring, Reporting und Planung der Ladeinfrastruktur, mit Dashboard und automatisierten Kundenberichten.',
    },
    long: {
      en: 'A central backend retrieves data from external sources (charging sessions, station data, etc.) and stores it in a database. Two services access it via an API. The dashboard covers analytics and includes a back office for managing charging stations and charge points. The reporting service lets you configure which customers automatically receive reports on their charging stations, for example on station utilization and the energy delivered over a chosen period.',
      de: 'Ein zentrales Backend übernimmt Daten aus externen Quellen (Ladevorgänge, Stationsdaten, etc.) und speichert sie in einer Datenbank. Zwei Services greifen über eine API darauf zu. Das Dashboard dient für Auswertungen und enthält ein Backoffice zur Verwaltung der Ladestationen und Ladepunkte. Über den Report-Service lässt sich konfigurieren, welche Kunden automatisch Berichte zu ihren Ladestationen erhalten, etwa zu Auslastung der Station und der abgegebenen Energiemenge im gewählten Zeitraum.',
    },
  },
  {
    label: { en: 'Electricity and gas consumption data', de: 'Verbrauchsdaten Strom/Gas' },
    short: {
      en: 'Pipeline that turns the annual consumption of more than 100,000 customers into more than 3.5 billion quarter-hourly values per year.',
      de: 'Pipeline, die die Jahresverbräuche von über 100.000 Kunden in über 3,5 Milliarden Viertelstundenwerte pro Jahr umrechnet.',
    },
    long: {
      en: 'A Python pipeline that first calculates each electricity and gas customer’s consumption pro rata per year and then uses various load profiles to distribute it across quarter-hourly and hourly values, over several years. Batch processing and Parquet-based intermediate storage keep the pipeline efficient. Raw data is processed and validated automatically, and the results are covered by tests.',
      de: 'Eine Python-Pipeline, die den Verbrauch jedes Strom- und Gaskunden zunächst anteilig pro Jahr berechnet und anschließend anhand verschiedener Lastprofile über mehrere Jahre hinweg auf Viertelstunden- und Stundenwerte verteilt. Dank Batchverarbeitung und Parquet-basierter Zwischenspeicherung bleibt die Pipeline effizient. Die Rohdaten werden automatisiert aufbereitet und validiert, die Ergebnisse sind durch Tests abgesichert.',
    },
  },
  {
    label: { en: 'Grid peak load forecasting', de: 'Netzhöchstlast-Prognose' },
    short: {
      en: 'Machine learning model (LightGBM) that predicts when the grid’s peak load will occur.',
      de: 'Machine-Learning-Modell (LightGBM), das den Zeitpunkt der Netzhöchstlast prognostiziert.',
    },
    long: {
      en: 'It is based on historical grid load data and external factors such as weather and public holidays. From these, calendar, temperature and lag features, among others, are derived to capture typical load behavior. When a grid peak load is forecast, the application automatically notifies the business department by email.',
      de: 'Grundlage sind historische Netzlastdaten und externe Einflussfaktoren wie Wetter und Feiertage. Daraus werden unter anderem Kalender-, Temperatur- und Lag-Features abgeleitet, die das typische Lastverhalten abbilden. Wird eine Netzhöchstlast prognostiziert, benachrichtigt die Anwendung den Fachbereich automatisch per E-Mail.',
    },
  },
  {
    label: { en: 'Solar site acquisition', de: 'PV-Akquise' },
    short: {
      en: 'Geodata application that supports the search for sites for new solar plants.',
      de: 'Geodatenanwendung, die die Standortsuche für neue PV-Anlagen unterstützt.',
    },
    long: {
      en: 'The interactive application (PostGIS) maps solar installations, power plants and nature reserves. In a back office, the business department maintains site and master data.',
      de: 'Die interaktive Anwendung (PostGIS) visualisiert PV-Anlagen, Kraftwerke und Naturschutzgebiete auf einer Karte. In einem Backoffice pflegt der Fachbereich Standort- und Stammdaten.',
    },
  },
  {
    label: { en: 'Price API', de: 'Preis-API' },
    short: {
      en: 'REST API that provides electricity and gas prices as well as peak-load time windows to other systems.',
      de: 'REST-API, die Strom- und Gaspreise sowie Höchstlastzeitfenster für andere Systeme bereitstellt.',
    },
    long: {
      en: 'Besides downstream systems, the business departments use it directly as well.',
      de: 'Neben nachgelagerten Systemen greifen auch die Fachbereiche direkt darauf zu.',
    },
  },
  {
    label: { en: 'Internal packages', de: 'Interne Packages' },
    short: {
      en: 'Reusable Python components used across teams in new projects.',
      de: 'Wiederverwendbare Python-Komponenten, die teamübergreifend in neuen Projekten eingesetzt werden.',
    },
    long: {
      en: 'Contributions to internal Python packages with standard components, for example for database access, API integrations and login management. They make new projects faster to build and more consistent.',
      de: 'Mitarbeit an unternehmensinternen Python-Packages mit Standardkomponenten, etwa für Datenbankzugriffe, API-Anbindungen und Login-Management. Sie machen neue Projekte schneller und einheitlicher.',
    },
  },
];

export const theses: Entry[] = [
  {
    label: { en: 'Bachelor’s thesis', de: 'Bachelorarbeit' },
    meta: { en: 'SWU, August 2025', de: 'SWU, August 2025' },
    short: {
      en: 'Optimization model that calculates whether a battery storage system pays off for a company and how large it should be.',
      de: 'Optimierungsmodell, das berechnet, ob sich ein Batteriespeicher für ein Unternehmen lohnt und wie groß er sein sollte.',
    },
    title: {
      en: 'Optimization-based assessment of the economic potential of battery storage for industrial electricity consumers – design and development of a web application',
      de: 'Optimierungsbasierte Bewertung des wirtschaftlichen Potenzials von Batteriespeichern im industriellen Strombezug – Konzeption und Entwicklung einer webbasierten Anwendung',
    },
    long: {
      en: 'Web application that lets the business department calculate whether a battery storage system pays off for a company and what specifications it should have. At its core is a linear optimization model (Pyomo, HiGHS) that determines the optimal capacity (kWh) and power (kW) based on historical load curves and electricity prices, taking into account battery degradation and each customer’s individual peak-load time windows. The battery saves costs by shaving load peaks, charging when electricity is cheap and discharging when it is expensive. Different battery sizes can be compared, including the expected payback period, and the optimizations run asynchronously in the background.',
      de: 'Webanwendung, mit der der Fachbereich berechnen kann, ob sich ein Batteriespeicher für ein Unternehmen lohnt und welche Spezifikationen er haben sollte. Kern ist ein lineares Optimierungsmodell (Pyomo, HiGHS), das auf Basis historischer Lastgänge und Strompreise sowie unter Berücksichtigung der Speicheralterung und individueller Hochlastzeitfenster die optimale Kapazität (kWh) und Leistung (kW) bestimmt. Der Speicher spart dabei Kosten, indem er Lastspitzen kappt, zu günstigen Zeiten lädt und zu teuren entlädt. Verschiedene Speichergrößen lassen sich inklusive Amortisationszeit vergleichen, die Optimierungen laufen asynchron im Hintergrund.',
    },
  },
  {
    label: { en: 'Master’s thesis', de: 'Masterarbeit' },
    meta: { en: 'SWU, November 2026 to April 2027', de: 'SWU, November 2026 bis April 2027' },
    short: {
      en: 'Self-hosted platform on which coding agents develop software in isolated sandboxes, verified by automated tests and a reviewer agent.',
      de: 'Selbst gehostete Plattform, auf der Coding-Agenten in isolierten Sandboxes Software entwickeln, geprüft durch automatisierte Tests und einen Reviewer-Agenten.',
    },
    title: {
      en: 'Verifying Open-Weight LLM Coding Agents: A Self-Hosted, Sandboxed Platform with Automated Tests, Self-Review and Cross-Model Review',
      de: 'Verifying Open-Weight LLM Coding Agents: A Self-Hosted, Sandboxed Platform with Automated Tests, Self-Review and Cross-Model Review',
    },
    long: {
      en: 'I am building a model-agnostic platform on which coding agents autonomously implement medium-sized software projects. Security is a core focus: each agent is contained in a sandbox with no network access and no credentials, and everything runs on self-hosted open-weight models, so that source code and sensitive data never leave the company. Every result is verified in layers, by automated tests and then by a reviewer agent, and reaches the team as a GitLab merge request. The research question is how much each layer improves the success rate, and whether a reviewer on a different model helps more than one on the same model.',
      de: 'Ich baue eine modellagnostische Plattform, auf der Coding-Agenten mittelgroße Softwareprojekte automatisiert umsetzen. Sicherheit ist ein zentraler Schwerpunkt: Jeder Agent ist in einer Sandbox ohne Netzwerkzugriff und ohne Zugangsdaten eingeschlossen, und alles läuft auf selbst gehosteten Open-Weight-Modellen, damit Quellcode und sensible Daten das Unternehmen nie verlassen. Jedes Ergebnis wird in mehreren Stufen geprüft, erst durch automatisierte Tests und dann durch einen Reviewer-Agenten, und erreicht das Team als GitLab-Merge-Request. Die Forschungsfrage ist, wie stark jede Stufe die Erfolgsrate verbessert und ob ein Reviewer mit einem anderen Modell mehr hilft als einer mit demselben Modell.',
    },
  },
];

// Paragraphs in order; the last one ends with `before`, a link to the Notes page and `after`.
export const agents: { paragraphs: Text[]; before: Text; link: Text; after: Text } = {
  paragraphs: [
    {
      en: 'For use in a company, I consider the infrastructure around the agents very important; the LLM behind them should be easy to swap. Agents have to work in clearly separated, secure environments and have only the access they need for their task. Within those limits, they should in turn be able to move as freely as possible. What they do has to stay traceable, and in the end a human is still responsible for the result. These are exactly the questions I am working on in my master’s thesis.',
      de: 'Für den Einsatz in einem Unternehmen halte ich die Infrastruktur um die Agenten für sehr wichtig, das LLM dahinter sollte sich einfach austauschen lassen. Agenten müssen in klar abgetrennten und sicheren Umgebungen arbeiten und nur die Zugriffe haben, die sie für ihre Aufgabe brauchen. Innerhalb dieser Grenzen dürfen sie sich dafür möglichst frei bewegen. Was sie tun, muss nachvollziehbar bleiben, und für das Ergebnis ist am Ende weiter ein Mensch verantwortlich. Mit genau diesen Fragen beschäftige ich mich auch in meiner Masterarbeit.',
    },
    {
      en: 'In my own time, I build and experiment a lot with coding agents, mainly Claude Code in the terminal under WSL, and set up a suitable environment for them with CLI tools and MCP servers. I believe that a large part of software development will happen with agents in the future.',
      de: 'Privat entwickle und experimentiere ich viel mit Coding-Agenten, vor allem mit Claude Code im Terminal unter WSL, und richte ihnen dafür eine passende Umgebung mit CLI-Tools und MCP-Servern ein. Ich glaube, dass Softwareentwicklung zukünftig zu einem großen Teil mit Agenten stattfinden wird.',
    },
  ],
  before: {
    en: 'Beyond the technology, I think about where artificial intelligence is heading, what challenges come with it and how it could change our society. I write down my personal thoughts on this under ',
    de: 'Über die Technik hinaus beschäftige ich mich damit, wohin sich künstliche Intelligenz entwickelt, welche Herausforderungen damit verbunden sind und wie sie unsere Gesellschaft verändern könnte. Meine persönlichen Gedanken dazu schreibe ich unter ',
  },
  link: { en: 'Notes', de: 'Notizen' },
  after: { en: '.', de: ' auf.' },
};
