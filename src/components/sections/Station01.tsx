import markup from '../../content/s1.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function Station01() {
  return <SectionMarkup id="s1" className="station" markup={markup} />;
}
