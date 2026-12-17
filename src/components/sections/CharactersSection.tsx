import markup from '../../content/characters.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function CharactersSection() {
  return <SectionMarkup id="characters" className="characters" markup={markup} />;
}
