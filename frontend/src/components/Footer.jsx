import { Award, Mail, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <p className="text-sm text-gray-500">
            © 2025 Canteen. All Rights Reserved.
          </p>
          
          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href="#privacy"
              className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
            >
              Terms of Service
            </a>
          </div>
          
          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="#leaderboard"
              className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-orange-500 flex items-center justify-center transition-colors duration-200 group"
              aria-label="Leaderboard"
            >
              <Award className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
            </a>
            <a
              href="#email"
              className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-orange-500 flex items-center justify-center transition-colors duration-200 group"
              aria-label="Email"
            >
              <Mail className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
            </a>
            <a
              href="#sms"
              className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-orange-500 flex items-center justify-center transition-colors duration-200 group"
              aria-label="Messages"
            >
              <MessageCircle className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;