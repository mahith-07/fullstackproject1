import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Dashboard } from "./components/Dashboard";
import { Resources } from "./components/Resources";
import { Community } from "./components/Community";
import { Footer } from "./components/Footer";
import { AuthDialog } from "./components/AuthDialog";
import { Toaster } from "./components/ui/sonner";
import { useState } from "react";

export default function App() {
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"signin" | "signup">("signin");

  const handleSignIn = () => {
    setAuthTab("signin");
    setAuthDialogOpen(true);
  };

  const handleGetStarted = () => {
    setAuthTab("signup");
    setAuthDialogOpen(true);
  };

  const handleLearnMore = () => {
    const element = document.querySelector('#dashboard');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onSignIn={handleSignIn} onGetStarted={handleGetStarted} />
      <main>
        <Hero onGetStarted={handleGetStarted} onLearnMore={handleLearnMore} />
        <Dashboard />
        <Resources />
        <Community />
      </main>
      <Footer />
      <AuthDialog 
        open={authDialogOpen} 
        onOpenChange={setAuthDialogOpen} 
        defaultTab={authTab}
      />
      <Toaster />
    </div>
  );
}