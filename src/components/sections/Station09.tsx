import markup from '../../content/s9.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function Station09() {
  return <SectionMarkup id="s9" className="station" markup={markup} />;
}
