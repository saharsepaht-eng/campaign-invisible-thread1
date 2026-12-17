import markup from '../../content/notification.html?raw';
import { SectionMarkup } from './SectionMarkup';

export function NotificationSection() {
  return <SectionMarkup id="notification" className="intro" markup={markup} />;
}
