import { PageIntro } from '../components/ui/PageIntro';
import { Card } from '../components/ui/Card';
import { Heading } from '../components/ui/Typography';
import { brand } from '../config/brand';

export function StoryPage() {
  return (
    <PageIntro eyebrow="Our story" title="Good tea. Great food. Better moments." description="A place for families, students, working professionals and food lovers to come together.">
      <div className="tp-grid">
        <Card><Heading as="h2">Since {brand.founded}</Heading><p>Founded by {brand.founder}, Tea Party is a multi-cuisine vegetarian and non-vegetarian café and restaurant brand.</p></Card>
        <Card><Heading as="h2">Our concept</Heading><p>Modern, premium, affordable and customer-friendly dining experiences.</p></Card>
      </div>
    </PageIntro>
  );
}
