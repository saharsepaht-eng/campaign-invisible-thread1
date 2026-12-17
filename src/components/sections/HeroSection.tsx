import markup from '../../content/home.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function HeroSection() {
  return <SectionMarkup id="home" className="hero" markup={markup} />;
}
