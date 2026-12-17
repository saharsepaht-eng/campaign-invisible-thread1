import markup from '../../content/s4.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function Station04() {
  return <SectionMarkup id="s4" className="station dark" markup={markup} />;
}
