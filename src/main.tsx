import {useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {Navigation} from './components/Navigation';
import {Footer} from './components/Footer';
import {Home} from './pages/Home';
import {CaseStudy} from './pages/CaseStudy';
import {AirSculpt} from './pages/AirSculpt';
import {ToastConductor} from './pages/ToastConductor';
import Preloader from './components/Preloader';
import {setupInteractions} from './interactions';
import './styles.css';
import {sitePath} from './paths';
function App() {
 const path = window.location.pathname.replace(/\/$/, '');
 const airSculpt = path === sitePath('projects/airsculpt');
 const harmony = path === sitePath('projects/four-part-harmony');
 const toastConductor = path === sitePath('projects/toast-conductor');
 const caseStudy = airSculpt || harmony || toastConductor;
 useEffect(() => {
   document.title = toastConductor ? 'Toast Conductor | Happy Prajapati' : airSculpt ? 'AirSculpt | Happy Prajapati' : harmony ? 'Four-Part Harmony | Happy Prajapati' : 'Happy Prajapati | CPSC 581 HCI Portfolio';
   setupInteractions();
 }, [airSculpt, harmony, toastConductor]);
 return <>{!caseStudy && <Preloader/>}<a className="skip" href="#main">Skip to content</a><Navigation caseStudy={caseStudy}/><main id="main">{toastConductor ? <ToastConductor/> : airSculpt ? <AirSculpt/> : harmony ? <CaseStudy/> : <Home/>}</main><Footer showAcknowledgement={!caseStudy}/></>;
}
createRoot(document.getElementById('root')!).render(<App/>);
