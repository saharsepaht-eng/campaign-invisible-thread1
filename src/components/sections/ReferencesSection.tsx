import markup from '../../content/references.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function ReferencesSection() {
  return <SectionMarkup id="references" className="references" markup={markup} />;
}
