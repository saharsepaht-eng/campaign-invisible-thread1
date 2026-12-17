import { useEffect } from 'react';
import { TopNavigation } from './components/navigation/TopNavigation';
import { StorySpine } from './components/story/StorySpine';
import { HeroSection } from './components/sections/HeroSection';
import { NotificationSection } from './components/sections/NotificationSection';
import { CharactersSection } from './components/sections/CharactersSection';
import { Station01 } from './components/sections/Station01';
import { Station02 } from './components/sections/Station02';
import { Station03 } from './components/sections/Station03';
import { Station04 } from './components/sections/Station04';
import { Station05 } from './components/sections/Station05';
import { Station06 } from './components/sections/Station06';
import { Station07 } from './components/sections/Station07';
import { Station08 } from './components/sections/Station08';
import { Station09 } from './components/sections/Station09';
import { EndingSection } from './components/sections/EndingSection';
import { ReferencesSection } from './components/sections/ReferencesSection';
import { initializeLegacyInteractions } from './legacy/initializeLegacyInteractions';
import footerMarkup from './content/footer.html?raw';

export function App() {
  useEffect(() => {
    initializeLegacyInteractions();
  }, []);

  return (
    <>
      <TopNavigation />
      <main className="story-main">
        <StorySpine />
        <HeroSection />
        <NotificationSection />
        <CharactersSection />
        <Station01 />
        <Station02 />
        <Station03 />
        <Station04 />
        <Station05 />
        <Station06 />
        <Station07 />
        <Station08 />
        <Station09 />
        <EndingSection />
        <ReferencesSection />
      </main>
      <footer className="footer" dangerouslySetInnerHTML={{ __html: footerMarkup }} />
      <div className="toast" id="toast" role="status" aria-live="polite" />
    </>
  );
}
