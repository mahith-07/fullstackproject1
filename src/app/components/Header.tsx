import { Sprout, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

interface HeaderProps {
  onSignIn: () => void;
  onGetStarted: () => void;
}

export function Header({ onSignIn, onGetStarted }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('#home')}>
            <Sprout className="size-8 text-green-600" />
            <span className="text-xl font-semibold text-gray-900">AgriConnect</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection('#home')} className="text-gray-700 hover:text-green-600 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('#dashboard')} className="text-gray-700 hover:text-green-600 transition-colors">
              Dashboard
            </button>
            <button onClick={() => scrollToSection('#market')} className="text-gray-700 hover:text-green-600 transition-colors">
              Market
            </button>
            <button onClick={() => scrollToSection('#resources')} className="text-gray-700 hover:text-green-600 transition-colors">
              Resources
            </button>
            <button onClick={() => scrollToSection('#community')} className="text-gray-700 hover:text-green-600 transition-colors">
              Community
            </button>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" onClick={onSignIn}>Sign In</Button>
            <Button className="bg-green-600 hover:bg-green-700" onClick={onGetStarted}>Get Started</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('#home')} className="text-left text-gray-700 hover:text-green-600 transition-colors">
                Home
              </button>
              <button onClick={() => scrollToSection('#dashboard')} className="text-left text-gray-700 hover:text-green-600 transition-colors">
                Dashboard
              </button>
              <button onClick={() => scrollToSection('#market')} className="text-left text-gray-700 hover:text-green-600 transition-colors">
                Market
              </button>
              <button onClick={() => scrollToSection('#resources')} className="text-left text-gray-700 hover:text-green-600 transition-colors">
                Resources
              </button>
              <button onClick={() => scrollToSection('#community')} className="text-left text-gray-700 hover:text-green-600 transition-colors">
                Community
              </button>
              <div className="flex flex-col gap-2 pt-2">
                <Button variant="outline" onClick={onSignIn}>Sign In</Button>
                <Button className="bg-green-600 hover:bg-green-700" onClick={onGetStarted}>Get Started</Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}