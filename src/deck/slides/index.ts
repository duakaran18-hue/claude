import type { ComponentType } from 'react';
import Slide01 from './Slide01_Title';
import Slide02 from './Slide02_Problem';
import Slide03 from './Slide03_WhyNow';
import Slide04 from './Slide04_Intro';
import Slide05 from './Slide05_AIEngine';
import Slide06 from './Slide06_HowItWorks';
import Slide07 from './Slide07_GTM';
import Slide08 from './Slide08_Layers';
import Slide09 from './Slide09_BusinessModel';
import Slide10 from './Slide10_Traction';
import Slide11 from './Slide11_Market';
import Slide12 from './Slide12_Customers';
import Slide13 from './Slide13_Roadmap';
import Slide14 from './Slide14_UnitEconomics';
import Slide15 from './Slide15_Capital';
import Slide16 from './Slide16_Moat';
import Slide17 from './Slide17_Vision';
import Slide18 from './Slide18_Finale';

export type SlideProps = { number: number; total: number };

export const slides: { id: string; title: string; component: ComponentType<SlideProps> }[] = [
  { id: 's01', title: 'Urban Global', component: Slide01 },
  { id: 's02', title: 'The Problem', component: Slide02 },
  { id: 's03', title: 'Why Now', component: Slide03 },
  { id: 's04', title: 'Introducing', component: Slide04 },
  { id: 's05', title: 'AI & Tech', component: Slide05 },
  { id: 's06', title: 'How It Works', component: Slide06 },
  { id: 's07', title: 'Phygital GTM', component: Slide07 },
  { id: 's08', title: 'Four Layers', component: Slide08 },
  { id: 's09', title: 'Business Model', component: Slide09 },
  { id: 's10', title: 'Traction', component: Slide10 },
  { id: 's11', title: 'Market', component: Slide11 },
  { id: 's12', title: 'Customers', component: Slide12 },
  { id: 's13', title: 'Roadmap', component: Slide13 },
  { id: 's14', title: 'Unit Economics', component: Slide14 },
  { id: 's15', title: 'Capital Deployment', component: Slide15 },
  { id: 's16', title: 'Moat', component: Slide16 },
  { id: 's17', title: 'The Vision', component: Slide17 },
  { id: 's18', title: 'Urban Global', component: Slide18 },
];
