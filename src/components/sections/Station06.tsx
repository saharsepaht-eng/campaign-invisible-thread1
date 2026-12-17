import markup from '../../content/s6.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function Station06() {
  return <SectionMarkup id="s6" className="station" markup={markup} />;
}
