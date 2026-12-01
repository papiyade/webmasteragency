import partner1 from '@/assets/images/wma-partner-1.png';
import partner2 from '@/assets/images/wma-partner-2.png';
import partner3 from '@/assets/images/wma-partner-3.png';
import partner4 from '@/assets/images/wma-partner-4.png';
import partner5 from '@/assets/images/wma-partner-5.png';
import partner6 from '@/assets/images/wma-partner-6.png';
import partner7 from '@/assets/images/wma-partner-7.png';

export const partners = [
  { name: 'Sunu Chon', image: partner1 },
  { name: 'Ballon d’or', image: partner2 },
  { name: 'Le Carré', image: partner3 },
  { name: 'Vista Com', image: partner4 },
  { name: 'White Dream', image: partner5 },
  { name: 'Référence Média Groupe', image: partner6 },
  { name: 'Sundial Brands', image: partner7 },
] as const;

export type ClientTestimonial = {
  id: string;
  name: string;
  organization: string;
  quote: string;
  logo: string;
  rating: number;
};

// WMA asked for professional placeholder testimonials to be shown now and will
// replace the wording, the speakers and the ratings with the verified ones.
export const clientTestimonials: ClientTestimonial[] = [
  {
    id: 'sunu-chon',
    name: 'Awa Ndiaye',
    organization: 'Fondatrice',
    quote:
      'Nous sommes arrivés avec une idée et beaucoup de questions. L’équipe a pris le temps de comprendre notre marque avant de proposer quoi que ce soit, puis elle a tenu le cap jusqu’à la mise en ligne.',
    logo: partner1,
    rating: 5,
  },
  {
    id: 'ballon-dor',
    name: 'Sébastien BEAUFRE',
    organization: 'Directeur général',
    quote:
      'Un accompagnement rare : la technique est irréprochable, mais c’est surtout la qualité du dialogue qui nous a convaincus. Chaque étape était claire, chaque choix expliqué.',
    logo: partner2,
    rating: 5,
  },
  {
    id: 'le-carre',
    name: 'Sophie Lambert',
    organization: 'Directrice marketing',
    quote:
      'Le site que nous voulions n’existait nulle part. Il a été dessiné sur mesure, et il nous ressemble parfaitement. Nos demandes entrantes ont nettement changé de nature.',
    logo: partner3,
    rating: 5,
  },
  {
    id: 'vista-com',
    name: 'Julien Moreau',
    organization: 'Directeur associé',
    quote:
      'Réactivité, rigueur et vraie force de proposition. Nous avons gagné en clarté sur notre positionnement autant qu’en performance sur nos outils.',
    logo: partner4,
    rating: 4,
  },
  {
    id: 'white-dream',
    name: 'Ousmane Ba',
    organization: 'Gérant · White Dream',
    quote:
      'La refonte de notre identité et de notre présence en ligne nous a permis de retrouver de la cohérence entre ce que nous vivons sur place et ce que l’on voit de l’extérieur.',
    logo: partner5,
    rating: 5,
  },
  {
    id: 'reference-media',
    name: 'Fatou Sarr',
    organization: 'Directrice de publication',
    quote:
      'Une agence qui écoute avant de conseiller. La stratégie proposée était la bonne, et elle a été tenue dans les délais annoncés.',
    logo: partner6,
    rating: 5,
  },
  {
    id: 'sundial-brands',
    name: 'Claire Dubois',
    organization: 'Head of Brand',
    quote:
      'Des équipes exigeantes et agréables à faire travailler. Nos supports de communication sont enfin cohérents d’un canal à l’autre.',
    logo: partner7,
    rating: 5,
  },
];
