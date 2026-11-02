/** Single source of portfolio facts. All personal claims come from the CV,
 * supplied internship report, or the public repositories listed in SOURCES.md.
 * Keep actual observations separate from proposed improvements. */
export const profile = {
  name: 'Ismail Erraouidate',
  email: 'ismailerraouidate@gmail.com',
  github: 'https://github.com/IsmailErra',
  linkedin: 'https://www.linkedin.com/in/ismail-erraouidate-181887315/',
  cv: { en: 'assets/Ismail-Erraouidate-CV-EN.pdf', fr: 'assets/Ismail-Erraouidate-CV.pdf' },
  portrait: 'assets/ismail-erraouidate.jpg',
  location: { en: 'Marrakech, Morocco', fr: 'Marrakech, Maroc' },
};

const L = (en, fr) => ({ en, fr });
export const projects = [
  {
    id: 'pfsense', number: '01', category: 'security', featured: true,
    title: L('A network built to be observed.', 'Un réseau conçu pour être observé.'),
    name: L('pfSense Security & Monitoring Lab', 'Infrastructure sécurisée & supervision pfSense'),
    kind: L('UCA internship · Infrastructure security', 'Stage UCA · Sécurité des infrastructures'),
    summary: L('One virtual lab. Three network zones. A firewall, a monitoring stack and controlled tests to understand how they behave together.', 'Un laboratoire virtualisé, trois zones réseau, un pare-feu et une chaîne de supervision : des tests contrôlés pour comprendre leur fonctionnement commun.'),
    image: 'assets/pfsense-monitoring.png',
    imageAlt: L('Original Grafana dashboard for the Ubuntu server in the DMZ, from the UCA internship project.', 'Tableau de bord Grafana original du serveur Ubuntu en DMZ, issu du projet de stage UCA.'),
    caption: L('Original project capture · Ubuntu server in the DMZ', 'Capture originale du projet · Serveur Ubuntu en DMZ'),
    tech: ['VMware Workstation', 'pfSense', 'Zabbix', 'Grafana', 'Suricata', 'SNMP', 'Kali Linux'],
    repo: 'https://github.com/IsmailErra/Deployment-and-Supervision-of-an-Infrastructure-of-Security-in-a-Virtualized-Environment',
    repoKind: 'documentation',
    context: L('Individual PFA internship project at Université Cadi Ayyad, Marrakech, with technical supervision. Summer 2026, two months.', 'Projet individuel de stage PFA à l’Université Cadi Ayyad, Marrakech, avec accompagnement technique. Été 2026, deux mois.'),
    problem: L('Separating services is only useful if the right traffic can still cross the boundary. I wanted a lab where I could configure those boundaries, keep the hosts visible and examine the effects of controlled security tests.', 'Séparer les services n’a d’intérêt que si les communications nécessaires restent possibles. Je voulais configurer ces frontières, conserver la visibilité sur les hôtes et observer les effets de tests de sécurité contrôlés.'),
    implementation: [
      L('Built a VMware environment around pfSense, with WAN, LAN and DMZ interfaces. Moved the Ubuntu monitoring server into the DMZ and adjusted inter-zone filtering.', 'Déploiement sous VMware autour de pfSense, avec interfaces WAN, LAN et DMZ. Migration du serveur Ubuntu de supervision vers la DMZ et adaptation du filtrage entre zones.'),
      L('Installed Zabbix and its agents, monitored pfSense over SNMP, and connected Grafana to the collected metrics. The migration meant revisiting host addresses, agent settings and firewall exceptions.', 'Installation de Zabbix et de ses agents, supervision de pfSense en SNMP et connexion de Grafana aux métriques collectées. La migration a nécessité de revoir les adresses des hôtes, les agents et les exceptions du pare-feu.'),
      L('Integrated Suricata, began with IDS observation and examined the later host-blocking behaviour. Used Nmap and hping3 from Kali Linux for controlled reconnaissance and traffic tests.', 'Intégration de Suricata, d’abord en observation IDS, puis examen du blocage d’hôtes. Utilisation de Nmap et hping3 depuis Kali Linux pour des tests contrôlés de reconnaissance et de trafic.'),
    ],
    outcome: L('The lab was virtualized, segmented and monitored. The materials show collected metrics, Suricata alerts and blocked-host entries. They also show reduced monitoring visibility during testing—a useful reminder that monitoring depends on the network carrying it.', 'Le laboratoire est virtualisé, segmenté et supervisé. Les éléments disponibles montrent des métriques collectées, des alertes Suricata et des entrées de blocage. Les tests ont aussi révélé une visibilité de supervision dégradée : la supervision dépend du réseau qui la transporte.'),
    limits: L('A sender-side “100% packet loss” result does not establish a prevention rate. The demonstrated Suricata host-blocking mode should not be confused with a verified inline IPS deployment. The repository preserves the test contexts and their limits.', 'Un résultat « 100 % packet loss » côté émetteur ne constitue pas un taux de prévention. Le blocage d’hôtes démontré dans Suricata ne doit pas être confondu avec un déploiement IPS inline vérifié. Le dépôt distingue les contextes de test et leurs limites.'),
    next: L('A separate monitoring network, SIEM integration and pfSense high availability are proposed improvements, not completed work.', 'Un réseau de supervision séparé, l’intégration d’un SIEM et la haute disponibilité pfSense sont des pistes d’amélioration, non des réalisations achevées.'),
    gallery: [
      { src: 'assets/pfsense-topology.png', alt: L('Original WAN, LAN and DMZ network architecture from the project report.', 'Architecture originale WAN, LAN et DMZ du rapport de projet.'), caption: L('The original lab topology.', 'La topologie originale du laboratoire.') },
      { src: 'assets/pfsense-blocking.png', alt: L('Original pfSense Suricata blocked-host table.', 'Table originale des hôtes bloqués par Suricata dans pfSense.'), caption: L('A captured block-table state, not a packet-by-packet effectiveness measurement.', 'Un état de la table de blocage, pas une mesure d’efficacité paquet par paquet.') },
    ],
  },
  {
    id: 'chainsoc', number: '02', category: 'security',
    title: L('Following the evidence, not just the alert.', 'Suivre la preuve, au-delà de l’alerte.'),
    name: L('ChainSOC', 'ChainSOC'),
    kind: L('Academic project · Security evidence', 'Projet académique · Preuves de sécurité'),
    summary: L('A three-machine SOC prototype connecting a security event to its digest, IPFS content identifier and local blockchain record.', 'Un prototype SOC sur trois machines, reliant un événement de sécurité à son empreinte, son identifiant IPFS et un enregistrement blockchain local.'),
    image: 'assets/chainsoc-dashboard.png',
    imageAlt: L('Original ChainSOC React dashboard showing security events and evidence status.', 'Tableau de bord React original de ChainSOC : événements de sécurité et état des preuves.'),
    caption: L('Original project capture · ChainSOC dashboard', 'Capture originale du projet · Tableau de bord ChainSOC'),
    tech: ['Ubuntu', 'Python', 'SSH', 'IPFS', 'Solidity', 'Ganache', 'React'],
    repo: 'https://github.com/IsmailErra/ChainSoc', repoKind: 'documentation',
    context: L('Academic proof of concept: Target, Watcher and Vault virtual machines.', 'Preuve de concept académique : machines virtuelles Target, Watcher et Vault.'),
    problem: L('An alert tells you something happened. An investigation also needs to know which log was collected and whether its content has changed. ChainSOC explores that evidence trail in a controlled lab.', 'Une alerte signale un événement. Une investigation doit aussi identifier le journal collecté et pouvoir détecter une modification de son contenu. ChainSOC explore cette traçabilité dans un laboratoire contrôlé.'),
    implementation: [
      L('Separated event generation, collection and evidence storage across Target, Watcher and Vault. The documented workflow uses SSH to collect and transfer selected Linux logs.', 'Séparation de la génération des événements, de la collecte et du stockage des preuves entre Target, Watcher et Vault. Le flux documenté utilise SSH pour collecter et transférer des journaux Linux sélectionnés.'),
      L('Connected log content with a SHA-256 digest, an IPFS CID and a Solidity record on a local Ganache chain. A React dashboard presents events and their evidence identifiers.', 'Association du contenu des journaux à une empreinte SHA-256, un CID IPFS et un enregistrement Solidity sur une chaîne Ganache locale. Un tableau de bord React présente les événements et leurs identifiants de preuve.'),
      L('Documented a synthetic event through collection, notification, Vault storage and the printable evidence view.', 'Documentation du parcours d’un événement synthétique : collecte, notification, stockage dans le Vault et présentation imprimable des preuves.'),
    ],
    outcome: L('The project demonstrates the idea of an inspectable evidence trail, with screenshots of detection, storage output and dashboard fields. It helped me separate content integrity from the availability of that content.', 'Le projet illustre une chaîne de preuves consultable, avec des captures de détection, de sortie de stockage et de champs du tableau de bord. Il m’a permis de distinguer l’intégrité d’un contenu de sa disponibilité.'),
    limits: L('A hash does not prove that the original log was truthful or guarantee that its content stays available. Ganache is a local development chain. The public repository is a documented case study, not a complete runnable deployment; some dashboard interactions are explicitly described as simulations.', 'Une empreinte ne prouve pas la véracité du journal d’origine et ne garantit pas la disponibilité du contenu. Ganache est une chaîne locale de développement. Le dépôt public est une étude technique documentée, pas un déploiement complet exécutable ; certaines interactions du tableau de bord sont décrites comme des simulations.'),
    next: L('Durable ingestion, explicit tamper testing, encrypted log storage and a reproducible deployment would be the next steps.', 'Une collecte persistante, des tests explicites d’altération, le chiffrement des journaux et un déploiement reproductible constituent les prochaines étapes possibles.'),
    gallery: [{ src: 'assets/chainsoc-evidence.png', alt: L('ChainSOC event details with digest, IPFS CID and transaction fields.', 'Détails d’un événement ChainSOC avec empreinte, CID IPFS et champs de transaction.'), caption: L('Original event-evidence view; pending and stored states remain visible.', 'Vue originale des preuves d’un événement ; les états en attente et stocké restent visibles.') }],
  },
  {
    id: 'tridetect', number: '03', category: 'security',
    title: L('One view across three application tiers.', 'Une vue sur trois couches applicatives.'),
    name: L('TriDetect', 'TriDetect'),
    kind: L('Academic project · Detection & monitoring', 'Projet académique · Détection et supervision'),
    summary: L('Structured logs from the web, application and database layers, brought together in a Python detection pipeline and a Streamlit dashboard.', 'Des journaux web, applicatifs et de base de données réunis dans une chaîne de détection Python et un tableau de bord Streamlit.'),
    image: 'assets/tridetect-dashboard.png',
    imageAlt: L('Original TriDetect Streamlit dashboard with events from the three application tiers.', 'Tableau de bord Streamlit original de TriDetect présentant les événements des trois couches.'),
    caption: L('Original project capture · TriDetect', 'Capture originale du projet · TriDetect'),
    tech: ['Python', 'Docker Compose', 'Flask', 'PostgreSQL', 'Streamlit'],
    repo: 'https://github.com/IsmailErra/TriDetect-Project', repoKind: 'code',
    context: L('Academic distributed security-monitoring project.', 'Projet académique de supervision de sécurité distribuée.'),
    problem: L('Looking at one application layer can hide the rest of an incident. TriDetect brings signals from a web tier, an application tier and a database into the same monitoring workflow.', 'Observer une seule couche peut masquer une partie d’un incident. TriDetect rapproche les signaux des couches web, applicative et base de données dans un même flux de supervision.'),
    implementation: [
      L('Used Docker Compose to organize the three tiers and a shared structured-log volume.', 'Organisation des trois couches et d’un volume de journaux structurés partagé avec Docker Compose.'),
      L('Built around a Python polling agent with pattern matching and thresholds for SQL injection, XSS, repeated authentication failures and automated scans.', 'Mise en place autour d’un agent Python de collecte périodique, avec motifs et seuils pour les injections SQL, XSS, échecs d’authentification répétés et scans automatisés.'),
      L('Presented the aggregated alerts in Streamlit, with views for event severity and cross-tier activity. The repository includes the agent, dashboard and controlled attack-simulation script.', 'Présentation des alertes agrégées dans Streamlit, avec vues par gravité et activité entre couches. Le dépôt contient l’agent, le tableau de bord et le script de simulation d’attaques contrôlées.'),
    ],
    outcome: L('The result is an explorable monitoring application with source code and original dashboard captures. The project links application development with log analysis rather than treating security as a separate interface.', 'Le résultat est une application de supervision consultable, accompagnée de son code et de captures originales. Le projet relie développement applicatif et analyse des journaux, plutôt que de traiter la sécurité comme une interface isolée.'),
    limits: L('The demonstrations use a controlled environment and synthetic attacks. They are not a production detection benchmark.', 'Les démonstrations reposent sur un environnement contrôlé et des attaques synthétiques. Elles ne constituent pas un benchmark de détection en production.'),
    next: null,
    gallery: [{ src: 'assets/tridetect-alerts.png', alt: L('Original TriDetect high and critical alert panel.', 'Panneau original des alertes élevées et critiques de TriDetect.'), caption: L('A closer view of the alert-severity panel.', 'Détail du panneau de gravité des alertes.') }],
  },
  {
    id: 'fakhama', number: '04', category: 'development',
    title: L('The software side of my work.', 'Le développement, l’autre partie de mon parcours.'),
    name: L('Fakhama', 'Fakhama'),
    kind: L('Academic project · Mobile application', 'Projet académique · Application mobile'),
    summary: L('A suit-rental mobile application with client and administrator journeys: browsing, favourites, reservations and product management.', 'Une application mobile de location de costumes, avec parcours client et administrateur : catalogue, favoris, réservations et gestion des produits.'),
    image: null,
    tech: ['React Native', 'Expo', 'TypeScript', 'Expo Router', 'Axios', 'Laravel'],
    repo: 'https://github.com/IsmailErra/Mobile-Application---Full-Fakhama--', repoKind: 'code',
    context: L('Academic mobile application project, with frontend and backend materials in the public repository.', 'Projet académique d’application mobile, avec éléments frontend et backend dans le dépôt public.'),
    problem: L('Renting an outfit involves more than choosing a product. The mobile journey needs to bring together the catalogue, size and date selection, a cart and reservation management, while keeping the client and administrator flows distinct.', 'Louer une tenue ne se limite pas au choix d’un produit. Le parcours mobile réunit catalogue, sélection des tailles et des dates, panier et gestion des réservations, avec des interfaces distinctes pour le client et l’administrateur.'),
    implementation: [
      L('Organized the Expo/React Native application around file-based routes for clients and administrators, including catalogue, product details, favourites and cart screens.', 'Organisation de l’application Expo/React Native avec des routes par fichiers pour les clients et administrateurs : catalogue, détails produit, favoris et panier.'),
      L('Connected the mobile interface to a Laravel REST API through a central Axios service. The project documentation covers authentication, product management and reservation requests.', 'Connexion de l’interface mobile à une API REST Laravel via un service Axios centralisé. La documentation couvre l’authentification, la gestion des produits et les demandes de réservation.'),
      L('Worked with shared cart state and the details of the API contract: category values, size and date fields, nested favourite responses and multipart requests.', 'Travail sur l’état partagé du panier et les détails du contrat d’API : valeurs des catégories, tailles et dates, réponses imbriquées des favoris et requêtes multipart.'),
    ],
    outcome: L('Fakhama gives a fuller picture of my development background: mobile interfaces, application state, API integration and the practical details that connect a screen to a working flow.', 'Fakhama illustre plus largement mon expérience en développement : interfaces mobiles, état applicatif, intégration d’API et détails pratiques qui relient un écran à un parcours fonctionnel.'),
    limits: L('The repository documents an academic demonstration. I do not present it as a publicly deployed commercial service or a completed security audit.', 'Le dépôt documente une démonstration académique. Je ne la présente pas comme un service commercial public ni comme une application ayant fait l’objet d’un audit de sécurité complet.'),
    next: null, gallery: [],
  },
  {
    id: 'tomobiltek', number: '05', category: 'development',
    title: L('A web platform built with classmates.', 'Une plateforme web réalisée en équipe.'),
    name: L('TOMOBILTEK', 'TOMOBILTEK'),
    kind: L('Academic team project · Web development', 'Projet académique en équipe · Développement web'),
    summary: L('A vehicle-rental platform with a public web interface and an internal management area, built as a class team project.', 'Une plateforme de location de véhicules avec interface web publique et espace de gestion interne, réalisée avec des collègues de classe.'),
    image: null, tech: ['ASP.NET Core MVC', 'Entity Framework Core', 'PostgreSQL'], repo: null,
    context: L('A class team project, separate from the ERP internship at HA Groupe Informatique.', 'Projet réalisé avec des collègues de classe, distinct du stage ERP chez HA Groupe Informatique.'),
    problem: L('The project brings the public rental journey and the internal management workflow into the same web application.', 'Le projet réunit le parcours public de location et les besoins de gestion interne dans une même application web.'),
    implementation: [L('Developed a front office and a management back office using ASP.NET Core MVC, Entity Framework Core and PostgreSQL.', 'Développement d’un front office et d’un back office de gestion avec ASP.NET Core MVC, Entity Framework Core et PostgreSQL.')],
    outcome: L('A team-based application-development project that complements my infrastructure and security work.', 'Un projet de développement applicatif en équipe, complémentaire de mes travaux en infrastructure et en sécurité.'),
    limits: null, next: null, gallery: [],
  },
];

export const experience = [
  { date: L('Summer 2026 · 2 months', 'Été 2026 · 2 mois'), org: 'Université Cadi Ayyad', place: L('Marrakech, Morocco', 'Marrakech, Maroc'), role: L('Cybersecurity & Network Infrastructure Intern', 'Stagiaire en cybersécurité et infrastructures réseaux'),
    bullets: [L('Designed and deployed a segmented VMware lab around pfSense, with WAN, LAN and DMZ zones.', 'Conception et déploiement d’un laboratoire VMware segmenté autour de pfSense, avec zones WAN, LAN et DMZ.'),L('Set up Zabbix, SNMP collection and Grafana dashboards; integrated Suricata and ran controlled tests from Kali Linux.', 'Mise en place de Zabbix, de la collecte SNMP et de tableaux de bord Grafana ; intégration de Suricata et tests contrôlés depuis Kali Linux.')], project: 'pfsense' },
  { date: L('2025', '2025'), org: 'HA Groupe Informatique', place: L('Marrakech, Morocco', 'Marrakech, Maroc'), role: L('Software Development Intern', 'Stagiaire en développement logiciel'), bullets: [L('Contributed to an ERP application for the company’s internal management.', 'Contribution au développement d’une application ERP pour la gestion interne de l’entreprise.') ] },
  { date: L('2024', '2024'), org: 'HA Groupe Informatique', place: L('Marrakech, Morocco', 'Marrakech, Maroc'), role: L('Internship', 'Stage'), bullets: [L('Took part in technical activities and learned how IT projects are organized.', 'Participation aux activités techniques et découverte de l’organisation des projets informatiques.') ] },
  { date: L('2023', '2023'), org: 'HA Groupe Informatique', place: L('Marrakech, Morocco', 'Marrakech, Maroc'), role: L('Observation Internship', 'Stage d’observation'), bullets: [L('Observed technical and organizational work in a professional IT environment.', 'Observation des tâches techniques et organisationnelles dans un environnement informatique professionnel.') ] },
];

export const skills = [
  { title: L('Network security & monitoring', 'Sécurité réseau et supervision'), items: ['pfSense', 'Suricata IDS/IPS', 'Zabbix', 'Grafana', 'SNMP'] },
  { title: L('Security testing & analysis', 'Tests de sécurité et analyse'), items: ['Nmap', 'hping3', 'Wireshark', 'Burp Suite', 'OWASP ZAP', 'MobSF', 'Ghidra'] },
  { title: L('Networks & virtualization', 'Réseaux et virtualisation'), items: ['TCP/IP', 'VPN', 'VLAN', 'WAN / LAN / DMZ', 'VMware', 'Ubuntu Linux', 'GNS3', 'Cisco Packet Tracer'] },
  { title: L('Programming & development', 'Programmation et développement'), items: ['Python', 'C', 'Java', 'C#', 'JavaScript', 'HTML / CSS', 'Kotlin', 'React Native'] },
  { title: L('Databases & tools', 'Bases de données et outils'), items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'Docker', 'Git', 'GitHub'] },
];

export const education = [
  { school: 'EMSI Marrakech', date: L('2025 — present', '2025 — aujourd’hui'), degree: L('Engineering cycle · Cybersecurity', 'Cycle ingénieur · Cybersécurité'), detail: L('Final year. Networks, information-system security and software development.', 'Dernière année. Réseaux, sécurité des systèmes d’information et développement logiciel.') },
  { school: 'ESMA Marrakech', date: L('2022 — 2025', '2022 — 2025'), degree: L('Bac+3 diploma · Computer Engineering', 'Diplôme Bac+3 · Génie informatique'), detail: L('Software development, databases, networks and systems.', 'Développement logiciel, bases de données, réseaux et systèmes.') },
];

export const certifications = [
  { title: 'Sécurité des applications mobiles', issuer: 'MLIA Edu', date: L('June 2026', 'Juin 2026'), note: L('Mobile application security', 'Sécurité applicative mobile') },
  { title: 'Introduction to Cloud Computing', issuer: 'IBM', date: L('November 2025', 'Novembre 2025'), note: L('Cloud infrastructure fundamentals', 'Fondamentaux des infrastructures cloud') },
  { title: 'Fundamentals of Blockchain Architecture', issuer: 'LearnQuest', date: L('April 2026', 'Avril 2026'), note: L('Blockchain architecture fundamentals', 'Fondamentaux des architectures blockchain') },
];
