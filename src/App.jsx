import './App.css';
import FloatingNav from './components/FloatingNav';
import HeroSection from './components/HeroSection';
import InvitationSection from './components/InvitationSection';
import EventSection from './components/EventSection';
import JourneySection from './components/JourneySection';
import GallerySection from './components/GallerySection';
import RSVPSection from './components/RSVPSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <FloatingNav />
      <main>
        <HeroSection />
        <InvitationSection />
        <EventSection />
        <JourneySection />
        <GallerySection />
        <RSVPSection />
      </main>
      <Footer />
    </>
  );
}
