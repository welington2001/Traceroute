import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import About from './components/sections/About';
import SurveyWizard from './components/survey/SurveyWizard';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <SurveyWizard />
      </main>
      <footer style={{
        padding: '2rem',
        textAlign: 'center',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        marginTop: '4rem',
        color: 'var(--color-text-secondary)'
      }}>
        <p>&copy; {new Date().getFullYear()} Traceroute Consultoria. Todos os direitos reservados.</p>
      </footer>
    </>
  );
}

export default App;
