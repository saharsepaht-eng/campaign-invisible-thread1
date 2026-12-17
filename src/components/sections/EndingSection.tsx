import markup from '../../content/ending.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function EndingSection() {
  return <SectionMarkup id="ending" className="ending" markup={markup} />;
}
