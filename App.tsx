import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Philosophy from './sections/Philosophy';
import Menu from './sections/Menu';
import PrivateDining from './sections/PrivateDining';
import Footer from './sections/Footer';
import CurtainWipe from './components/CurtainWipe';

export default function App() {
  return (
    <CurtainWipe>
      <div style={{ position: 'relative' }}>
        <Navigation />
        <Hero />
        <Philosophy />
        <Menu />
        <PrivateDining />
        <Footer />
      </div>
    </CurtainWipe>
  );
}
