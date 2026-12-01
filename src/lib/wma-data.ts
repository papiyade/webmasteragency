import digital from '@/assets/images/wma-digital-studio.webp';
import marketing from '@/assets/images/wma-marketing-studio.webp';
import design from '@/assets/images/wma-design-studio.webp';
import training from '@/assets/images/wma-training-studio.webp';

export const services = [
  { id: 'ingenierie-digitale', number: '01', title: 'Ingénierie digitale', short: 'Concevoir. Développer. Transformer.', description: 'De votre première idée à sa mise en ligne, nous concevons les solutions digitales qui font avancer votre entreprise.', image: digital, alt: 'Composition illustrative : studio digital, architecture bleue et poste de développement', tags: ['Sites web', 'Applications', 'Solutions sur mesure'], details: ['Sites institutionnels, vitrines et e-commerce', 'Applications Web et mobiles', 'Fonctionnalités adaptées et solutions sur mesure', 'Hébergement Web et optimisation', 'Élaboration de cahiers des charges', 'Audit, stratégie et conduite du changement', 'Accompagnement et conseil'] },
  { id: 'marketing-digital', number: '02', title: 'Marketing digital', short: 'Connecter. Engager. Développer.', description: 'Une stratégie de communication digitale pensée pour conquérir de nouveaux clients et construire des relations durables.', image: marketing, alt: 'Composition illustrative : mégaphone bleu et supports de stratégie marketing', tags: ['Stratégie digitale', 'SEO & SEA', 'Réseaux sociaux'], details: ['Élaboration de votre stratégie digitale', 'Gestion des réseaux sociaux', 'Publicité sponsorisée', 'Campagnes d’e-mailing', 'Référencement naturel et payant', 'Suivi des taux de conversion et d’activation'] },
  { id: 'graphisme-et-communication', number: '03', title: 'Graphisme et communication', short: 'Imaginer. Créer. Se démarquer.', description: 'Nous donnons forme à votre identité avec des supports de communication cohérents, expressifs et adaptés à votre entreprise.', image: design, alt: 'Composition illustrative : créations en papier et palette de couleurs sur un bureau de graphiste', tags: ['Identité visuelle', 'Design', 'Photo & vidéo'], details: ['Conseil en graphisme et design', 'Identité visuelle et logos', 'Affiches et flyers', 'Supports numériques et physiques', 'Vidéos de présentation', 'Cartes de visite', 'Photographie publicitaire'] },
  { id: 'formation-et-coaching', number: '04', title: 'Formation et coaching', short: 'Apprendre. Pratiquer. Évoluer.', description: 'Des formations sur mesure pour les particuliers et les entreprises, afin de développer des compétences concrètes et durables.', image: training, alt: 'Photographie illustrative d’un atelier de formation digitale entre deux professionnels', tags: ['Web marketing', 'Méthodes agiles', 'Programmation'], details: ['Web Marketing', 'Gestion de projets digitaux', 'Méthodes agiles', 'Assistance à maîtrise d’ouvrage (AMOA)', 'Programmation informatique', 'Formations personnalisées pour particuliers et entreprises'] },
] as const;
export function contactPrefill(id?: string) {
  const service = services.find(item => item.id === id);
  return service ? { subject: `Demande d’information – ${service.title}`, message: `Bonjour,\n\nJe souhaite obtenir des informations sur votre expertise en ${service.title.toLowerCase()} et échanger avec vous au sujet de mon projet.\n\nMerci de me recontacter pour en discuter.` } : { subject: '', message: '' };
}
export function validateContact(values: { name: string; email: string; phone: string; subject: string; message: string }) {
  const errors: Partial<Record<keyof typeof values, string>> = {};
  if (!values.name.trim()) errors.name = 'Veuillez indiquer votre nom.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Veuillez saisir une adresse e-mail valide.';
  if (!/^[+\d\s().-]{6,25}$/.test(values.phone)) errors.phone = 'Veuillez saisir un numéro de téléphone valide.';
  if (!values.subject.trim()) errors.subject = 'Veuillez préciser l’objet de votre demande.';
  if (!values.message.trim()) errors.message = 'Veuillez écrire votre message.';
  return errors;
}
export const mapUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2626.172372128797!2d2.4049687000000004!3d48.83585069999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e67260b6a08a31%3A0xc0f844eb8f85e125!2s270%20Av.%20Daumesnil%2C%2075012%20Paris%2C%20France!5e0!3m2!1sfr!2ssn!4v1658332683871!5m2!1sfr!2ssn';
// Professional WhatsApp number explicitly confirmed by the agency.
export const whatsappNumber: string | null = '221784552870';
export function whatsappUrl(message: string) {
  return whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` : null;
}
export const navigation = [ { to: '/', label: 'Accueil' }, { to: '/about', label: 'L’agence' }, { to: '/services', label: 'Nos services' }, { to: '/contact', label: 'Contact' } ] as const;
export function pageHead(title: string, description: string) {
  return { meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
