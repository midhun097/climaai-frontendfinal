import logo from './logo.svg';
import './App.css';
import "leaflet/dist/leaflet.css";
import { Route, Routes } from 'react-router-dom';
import Contact from './pages/Contact';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import NeedHelp from './pages/NeedHelp';
import SignUpPage from './pages/SignUpPage';
import LivePage from './pages/LivePage';
import ImagePage from './pages/ImagePage';
import SunnyPage from './pages/SunnyPage';
import RainyPage from './pages/RainyPage';
import CloudyPage from './pages/CloudyPage';
import FoggyPage from './pages/FoggyPage';
import SnowyPage from './pages/SnowyPage';
import ReportPage from './pages/ReportPage';
import MapPage from './pages/MapPage';
import Test from './pages/Test';

function App() {
  return (
    <Routes>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/about' element={<AboutPage/>}/>
      <Route path='/Login' element={<LoginPage/>}/>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/privacy' element={<PrivacyPolicy/>}/>
      <Route path='/terms' element={<TermsOfUse/>}/>
      <Route path='/need' element={<NeedHelp/>}/>
      <Route path='/signup' element={<SignUpPage/>}/>
      <Route path='/live' element={<LivePage/>}/>
      <Route path='/images' element={<ImagePage/>}/>
      <Route path='/sunny' element={<SunnyPage/>}/>
      <Route path='/rainy' element={<RainyPage/>}/>
      <Route path='/cloudy' element={<CloudyPage/>}/>
      <Route path='/foggy' element={<FoggyPage/>}/>
      <Route path='/snowy' element={<SnowyPage/>}/>
      <Route path='/report' element={<ReportPage/>}/>
      <Route path='/map' element={<MapPage/>}/>
      <Route path="/test" element={<Test />} />

      


    </Routes>
  );
}

export default App;
