import Hero from '@/components/sections/Hero';
import SelectedWork from '@/components/sections/SelectedWork';
import About from '@/components/sections/About';
import Process from '@/components/sections/Process';
import ContactCTA from '@/components/sections/ContactCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <About />
      <Process />
      <ContactCTA />
    </>
  );
}
