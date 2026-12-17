import markup from '../../content/s5.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function Station05() {
  return <SectionMarkup id="s5" className="station dark" markup={markup} />;
}
