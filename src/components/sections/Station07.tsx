import markup from '../../content/s7.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function Station07() {
  return <SectionMarkup id="s7" className="station" markup={markup} />;
}
