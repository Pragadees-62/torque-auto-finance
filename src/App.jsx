import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Loader from './components/Loader';
import Showcase from './components/Showcase';
import RevealScene from './components/RevealScene';
import BikeBand from './components/BikeBand';
import CtaPair from './components/CtaPair';
import About from './components/About';
import Vehicles from './components/Vehicles';
import Services from './components/Services';
import EmiCalculator from './components/EmiCalculator';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VehicleModal from './components/VehicleModal';
import ApplyModal from './components/ApplyModal';
import Toast from './components/Toast';
import Icon, { BrandIcon } from './components/Icon';
import useReveal from './hooks/useReveal';
import { COMPANY } from './data/siteData';
import { scrollToId } from './utils';

export default function App() {
  const [details, setDetails] = useState(null);
  const [apply, setApply] = useState({ open: false, vehicle: null, plan: null });
  const [emiPreset, setEmiPreset] = useState(null);
  const [toast, setToast] = useState(null);
  const [heroLoad, setHeroLoad] = useState(0);
  const toastTimer = useRef();

  const [showTop, setShowTop] = useState(false);

  useReveal();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openApply = useCallback((vehicle = null, plan = null) => {
    setDetails(null);
    setApply({ open: true, vehicle, plan });
  }, []);
  const closeApply = useCallback(() => setApply((a) => ({ ...a, open: false })), []);
  const closeDetails = useCallback(() => setDetails(null), []);

  const calculate = useCallback((vehicle) => {
    setDetails(null);
    setEmiPreset({ ...vehicle });
    setTimeout(() => scrollToId('emi'), 60);
  }, []);

  const notify = useCallback((message, type = 'success') => {
    clearTimeout(toastTimer.current);
    setToast({ message, type });
    toastTimer.current = setTimeout(() => setToast(null), 4000);
  }, []);

  return (
    <>
      <Loader progress={heroLoad} />
      <Navbar onApply={openApply} />
      <main>
        <Hero onApply={openApply} onLoadProgress={setHeroLoad} />
        <Showcase onApply={openApply} onDetails={setDetails} />
        <About />
        <Vehicles onDetails={setDetails} onApply={openApply} />
        <BikeBand onApply={openApply} />
        <Services onApply={openApply} />
        <RevealScene />
        <EmiCalculator preset={emiPreset} onApply={openApply} />
        <WhyUs onApply={openApply} />
        <Testimonials />
        <CtaPair onApply={openApply} />
        <Contact notify={notify} />
      </main>
      <Footer onApply={openApply} />

      <VehicleModal vehicle={details} onClose={closeDetails} onApply={openApply} onCalculate={calculate} />
      <ApplyModal open={apply.open} vehicle={apply.vehicle} plan={apply.plan} onClose={closeApply} />
      <Toast toast={toast} />

      <a
        className="wa-float"
        href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent('Hi Torque, I need help with vehicle finance.')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <BrandIcon name="whatsapp" size={26} />
      </a>
      <button type="button" className={`to-top ${showTop ? '' : 'is-hidden'}`} onClick={() => scrollToId('home')} aria-label="Back to top">
        <Icon name="arrow" size={18} className="rot-up" />
      </button>
    </>
  );
}
