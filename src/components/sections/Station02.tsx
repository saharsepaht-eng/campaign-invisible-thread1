import markup from '../../content/s2.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function Station02() {
  return <SectionMarkup id="s2" className="station dark" markup={markup} />;
}
