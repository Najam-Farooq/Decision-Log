import { useState } from 'react';
import Landing from './pages/Landing';
import DemoApp from './components/DemoApp';

export default function App() {
  const [view, setView] = useState<'landing' | 'demo'>('landing');

  if (view === 'demo') {
    return <DemoApp onBack={() => setView('landing')} />;
  }

  return <Landing onTryDemo={() => setView('demo')} />;
}
