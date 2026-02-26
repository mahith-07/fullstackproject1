import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroProps {
  onGetStarted: () => void;
  onLearnMore: () => void;
}

export function Hero({ onGetStarted, onLearnMore }: HeroProps) {
  return (
    <section id="home" className="relative bg-gradient-to-b from-green-50 to-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm">
              Smart Farming Solutions
            </div>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl text-gray-900">
              Empowering Farmers with Digital Innovation
            </h1>
            <p className="text-lg text-gray-600">
              AgriConnect provides real-time insights, market data, and expert support to help you make informed decisions and maximize your farm's potential.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-green-600 hover:bg-green-700 text-lg px-8 py-6" onClick={onGetStarted}>
                Get Started Free
                <ArrowRight className="ml-2 size-5" />
              </Button>
              <Button variant="outline" className="text-lg px-8 py-6" onClick={onLearnMore}>
                Learn More
              </Button>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl text-gray-900">10K+</div>
                <div className="text-sm text-gray-600">Active Farmers</div>
              </div>
              <div>
                <div className="text-3xl text-gray-900">50+</div>
                <div className="text-sm text-gray-600">Crop Types</div>
              </div>
              <div>
                <div className="text-3xl text-gray-900">24/7</div>
                <div className="text-sm text-gray-600">Support</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1768602182173-154eeedeed05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGZhcm1pbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MTk5NTI4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Smart Farming Technology"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}