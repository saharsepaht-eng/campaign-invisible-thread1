import markup from '../../content/s3.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function Station03() {
  return <SectionMarkup id="s3" className="station" markup={markup} />;
}
