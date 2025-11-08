import { useState } from 'react';
import AgentWaitlist from './components/AgentWaitlist';
import WaitlistAdmin from './components/WaitlistAdmin';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  // Check URL for admin access (visit /?admin=true)
  if (typeof window !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search);
    const isAdminRoute = urlParams.get('admin') === 'true';
    
    if (isAdminRoute && !showAdmin) {
      setShowAdmin(true);
    }
  }

  return (
    <>
      {showAdmin ? (
        <WaitlistAdmin onBack={() => setShowAdmin(false)} />
      ) : (
        <AgentWaitlist />
      )}
      <Toaster />
    </>
  );
}