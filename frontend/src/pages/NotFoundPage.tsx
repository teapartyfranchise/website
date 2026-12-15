import { PageIntro } from '../components/ui/PageIntro';
import { ButtonLink } from '../components/ui/Button';
export function NotFoundPage() {
  return <PageIntro eyebrow="404" title="Page not found" description="This page could not be found."><ButtonLink to="/">Return home</ButtonLink></PageIntro>;
}
