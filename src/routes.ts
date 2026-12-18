export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/about', label: 'About Us', pageFile: 'AboutPage' },
  { path: '/demo', label: 'Demo', pageFile: 'DemoPage' },
  { path: '/contact', label: 'Contact Us', pageFile: 'ContactPage' },
  { path: '/terms', label: 'Terms & Conditions', pageFile: 'TermsPage' },
];
