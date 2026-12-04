import etudes from "@/assets/etudes.jpg.asset.json";
import ouvrage from "@/assets/ouvrage.jpg.asset.json";
import controle from "@/assets/controle.jpg.asset.json";
import assainissement from "@/assets/assainissement.jpg.asset.json";
import logements from "@/assets/logements.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import about_office from "@/assets/about-office.jpg.asset.json";
import about_building from "@/assets/about-building.jpg.asset.json";
import services_aerial from "@/assets/services-aerial.jpg.asset.json";
import contact_meeting from "@/assets/contact-meeting.jpg.asset.json";
import svc_etudes from "@/assets/svc-etudes.jpg.asset.json";
import svc_realisation from "@/assets/svc-realisation.jpg.asset.json";
import svc_controle from "@/assets/svc-controle.jpg.asset.json";
import svc_immobilier from "@/assets/svc-immobilier.jpg.asset.json";
import svc_automobile from "@/assets/svc-automobile.jpg.asset.json";
import svc_environnement from "@/assets/svc-environnement.jpg.asset.json";
import svc_btp from "@/assets/svc-btp.jpg.asset.json";
import svc_assainissement from "@/assets/svc-assainissement.jpg.asset.json";

export const COMPANY = {
  name: "ZAHO INGÉNIERIE & CONSTRUCTION",
  short: "ZIC SARL",
  email: "zahoingenierie.construction@gmail.com",
  phones: ["+229 01 96 52 71 41", "+229 01 96 23 62 87"],
  whatsapp: "22996527141",
  address: "Logements sociaux, Ouèdo, commune d'Abomey-Calavi, Bénin",
  tagline: "Construire avec expertise, bâtir pour l'avenir.",
};

export const IMAGES = { etudes, ouvrage, controle, assainissement, logements, hero, aboutOffice: about_office, aboutBuilding: about_building, servicesAerial: services_aerial, contactMeeting: contact_meeting };

export const SERVICES = [
  { slug: "etudes", title: "Études techniques", img: etudes.url, detailImg: svc_etudes.url, desc: "Études de faisabilité, conception structurelle, plans d'exécution et notes de calcul conformes aux normes en vigueur." },
  { slug: "realisation", title: "Réalisation", img: logements.url, detailImg: svc_realisation.url, desc: "Construction de bâtiments clés en main, du terrassement à la livraison, avec un pilotage rigoureux des coûts et délais." },
  { slug: "controle", title: "Contrôle", img: controle.url, detailImg: svc_controle.url, desc: "Contrôle technique, suivi de chantier et essais de matériaux pour garantir la qualité et la sécurité des ouvrages." },
  { slug: "expertise-immobiliere", title: "Expertise immobilière, industrielle et bâtiment", img: hero.url, detailImg: svc_immobilier.url, desc: "Évaluation de biens, diagnostic de pathologies du bâti et expertise d'installations industrielles." },
  { slug: "expertise-automobile", title: "Expertise automobile et industrielle", img: controle.url, detailImg: svc_automobile.url, desc: "Évaluation de véhicules et d'équipements, expertise après sinistre et rapports pour assurances et tribunaux." },
  { slug: "audit-environnemental", title: "Audit environnemental", img: assainissement.url, detailImg: svc_environnement.url, desc: "Études d'impact, audits de conformité et plans de gestion environnementale et sociale." },
  { slug: "btp-ouvrage-art", title: "BTP et ouvrages d'art", img: ouvrage.url, detailImg: svc_btp.url, desc: "Ponts, dalots, voiries et ouvrages hydrauliques conçus et réalisés pour durer." },
  { slug: "assainissement", title: "Assainissement", img: assainissement.url, detailImg: svc_assainissement.url, desc: "Réseaux de drainage, caniveaux, collecte des eaux usées et pluviales pour des villes plus saines." },
];

export const FAQS = [
  { q: "Dans quelles zones intervenez-vous ?", a: "Notre siège est à Ouèdo, Abomey-Calavi. Nous intervenons partout au Bénin et pouvons accompagner des projets dans la sous-région sur étude du dossier." },
  { q: "Comment obtenir un devis ?", a: "Remplissez le formulaire de contact en précisant le service et la localisation du projet, ou appelez-nous. Nous revenons vers vous pour une première analyse et, si besoin, une visite du site." },
  { q: "Pouvez-vous prendre en charge un projet de A à Z ?", a: "Oui. Nous couvrons les études techniques, la réalisation et le contrôle, ce qui vous donne un interlocuteur unique du plan à la réception des travaux." },
  { q: "Réalisez-vous des expertises pour les assurances ou la justice ?", a: "Oui, nos experts produisent des rapports d'expertise immobilière, industrielle et automobile utilisables auprès des assureurs, banques et tribunaux." },
  { q: "Travaillez-vous avec les particuliers comme avec les entreprises ?", a: "Nous accompagnons les particuliers, les entreprises privées, les ONG et les maîtres d'ouvrage publics, quel que soit la taille du projet." },
  { q: "Proposez-vous des audits environnementaux réglementaires ?", a: "Oui, nous réalisons des études d'impact et audits environnementaux pour vous aider à obtenir vos autorisations et à rester conforme." },
];
