import markup from '../../content/s8.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function Station08() {
  return <SectionMarkup id="s8" className="station" markup={markup} />;
}
