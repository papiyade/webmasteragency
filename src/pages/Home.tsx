import { usePageMeta } from '@/hooks/use-page-meta';
import { HomePage } from '@/components/wma/home-page';

export default function HomeRoute() {
  usePageMeta('Web Master Agency — Agence digitale à Paris & Dakar', 'Des idées, des stratégies et des solutions digitales. WMA accompagne vos projets de développement web, marketing, graphisme et formation à Paris et Dakar.');
  return <HomePage />;
}
