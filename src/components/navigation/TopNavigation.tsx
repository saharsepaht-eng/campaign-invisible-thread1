import { useEffect, useState } from 'react';
import type { StationLink } from '../../types/story';

type NavigationItem = StationLink & { progressLabel: string };

const links: NavigationItem[] = [
  { id: 'home', href: '#home', label: 'آغاز', progressLabel: 'آغاز' },
  { id: 'characters', href: '#characters', label: 'سه زندگی', progressLabel: 'سه زندگی' },
  { id: 's1', href: '#s1', label: 'مسئله', progressLabel: 'ایستگاه ۰۱' },
  { id: 's2', href: '#s2', label: 'مراقبت', progressLabel: 'ایستگاه ۰۲' },
  { id: 's3', href: '#s3', label: 'شیفت دوم', progressLabel: 'ایستگاه ۰۳' },
  { id: 's4', href: '#s4', label: 'بار ذهنی', progressLabel: 'ایستگاه ۰۴' },
  { id: 's5', href: '#s5', label: 'آمار', progressLabel: 'ایستگاه ۰۵' },
  { id: 's6', href: '#s6', label: 'پیامدها', progressLabel: 'ایستگاه ۰۶' },
  { id: 's7', href: '#s7', label: 'مسئولیت عمومی', progressLabel: 'ایستگاه ۰۷' },
  { id: 's8', href: '#s8', label: 'تأمل', progressLabel: 'ایستگاه ۰۸' },
  { id: 's9', href: '#s9', label: 'اقدام', progressLabel: 'ایستگاه ۰۹' },
];

const sectionIds = ['home', 'notification', 'characters', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 'ending', 'references'];
const labels: Record<string, string> = {
  home: 'آغاز', notification: 'اعلان', characters: 'سه زندگی', ending: 'پایان', references: 'منابع',
};

function useStoryProgress() {
  const [activeId, setActiveId] = useState('home');
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.scrollY + window.innerHeight * 0.35;
        let current = 'home';
        for (const id of sectionIds) {
          const element = document.getElementById(id);
          if (element && element.getBoundingClientRect().top + window.scrollY <= marker) current = id;
        }
        setActiveId(current);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setPercent(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return { activeId, percent, label: labels[activeId] ?? `ایستگاه ${String(Math.max(1, sectionIds.indexOf(activeId) - 2)).padStart(2, '۰')}` };
}

export function TopNavigation() {
  const { activeId, percent, label } = useStoryProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const [readingMode, setReadingMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('reading-mode', readingMode);
    return () => document.documentElement.classList.remove('reading-mode');
  }, [readingMode]);

  return (
    <>
      <a className="skip-link" href="#notification">رفتن به محتوای اصلی</a>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#home" aria-label="بازگشت به ابتدای کمپین">
            <span className="brand-mark">ر</span><span>رشته‌ی نامرئی</span>
          </a>
          <nav className={`navlinks${menuOpen ? ' open' : ''}`} id="navlinks" aria-label="پیمایش بخش‌های کمپین">
            {links.map((link) => {
              const targetId = link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={activeId === targetId ? 'active' : ''}
                  aria-current={activeId === targetId ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                >{link.label}</a>
              );
            })}
            <button type="button" className="nav-mode-toggle" aria-pressed={readingMode} onClick={() => setReadingMode((value) => !value)}>{readingMode ? 'بازگشت به حالت پویا' : 'فعال‌کردن حالت مطالعه'}</button>
          </nav>
          <div className="navigation-tools">
            <button
              type="button"
              className="mode-toggle"
              aria-pressed={readingMode}
              onClick={() => setReadingMode((value) => !value)}
              title="تغییر به حالت مطالعه"
            >{readingMode ? 'حالت پویا' : 'حالت مطالعه'}</button>
            <div className="progress-wrap" aria-label={`پیشرفت روایت: ${Math.round(percent)} درصد`}>
              <span className="progress-label">{label} · ۰۹</span>
              <span className="progress-track"><i className="progress-fill" style={{ width: `${percent}%` }} /></span>
            </div>
          </div>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'بستن فهرست' : 'باز کردن فهرست'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >{menuOpen ? '×' : '☰'}</button>
        </div>
      </header>
      <div className="mobile-progress" aria-hidden="true"><span style={{ width: `${percent}%` }} /></div>
    </>
  );
}
