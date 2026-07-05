import { About } from './components/About';
import { Cases } from './components/Cases';
import { Contacts } from './components/Contacts';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Partners } from './components/Partners';
import { Services } from './components/Services';
import { WhoWeHelp } from './components/WhoWeHelp';

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhoWeHelp />
        <Services />
        <Cases />
        <Partners />
        <About />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
