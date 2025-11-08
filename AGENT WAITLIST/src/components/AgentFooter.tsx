import { Instagram, Linkedin, Facebook, Twitter, Youtube } from 'lucide-react';
import agentLogo from 'figma:asset/3b72dc21b9f4e636d5147c7c189ad81b14061287.png';

export default function AgentFooter() {
  return (
    <footer className="py-12 bg-[#0F1A2F]/80 backdrop-blur-md border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center space-y-6">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src={agentLogo} 
              alt="AGENT" 
              className="w-10 h-10 object-contain"
            />
            <span className="text-xl font-bold text-white">AGENT</span>
          </div>

          {/* Social Media Icons */}
          <div className="flex items-center space-x-6">
            <a 
              href="https://instagram.com/agent" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#00F5FF] transition-colors duration-300 transform hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a 
              href="https://linkedin.com/company/agent" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#00F5FF] transition-colors duration-300 transform hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a 
              href="https://facebook.com/agent" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#00F5FF] transition-colors duration-300 transform hover:scale-110"
              aria-label="Facebook"
            >
              <Facebook className="w-6 h-6" />
            </a>
            <a 
              href="https://x.com/agent" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#00F5FF] transition-colors duration-300 transform hover:scale-110"
              aria-label="X (Twitter)"
            >
              <Twitter className="w-6 h-6" />
            </a>
            <a 
              href="https://youtube.com/@agent" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#00F5FF] transition-colors duration-300 transform hover:scale-110"
              aria-label="YouTube"
            >
              <Youtube className="w-6 h-6" />
            </a>
          </div>

          {/* Copyright and tagline */}
          <div className="text-center space-y-2">
            <p className="text-gray-400 text-sm">
              Find your perfect home. Anywhere.
            </p>
            <p className="text-gray-500 text-xs">
              © {new Date().getFullYear()} AGENT. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
