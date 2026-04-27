import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import aunLogoIcon from "@/assets/images/aun-logo-og.png";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-background">
      {/* Background blobs */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-primary/8 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/8 blur-3xl pointer-events-none" />
      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, hsl(var(--primary) / 0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 text-center max-w-md">
        {/* Logo */}
        <Link to="/" className="inline-flex items-center gap-3 mb-12">
          <div className="bg-white border border-border rounded-xl p-1.5 shadow-md">
            <img src={aunLogoIcon} alt="AUN" className="w-9 h-9 object-contain" />
          </div>
          <div className="text-left">
            <p className="font-bold text-lg text-foreground">AUN Career Services</p>
            <p className="text-xs text-muted-foreground">American University of Nigeria</p>
          </div>
        </Link>

        {/* 404 illustration */}
        <div className="mb-8 flex justify-center">
          <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-72">
            <defs>
              <filter id="nf-shadow">
                <feDropShadow dx="0" dy="4" stdDeviation="10" floodColor="#000" floodOpacity="0.1"/>
              </filter>
            </defs>
            {/* Torn / empty document */}
            <rect x="60" y="20" width="160" height="140" rx="10" fill="hsl(var(--muted))" filter="url(#nf-shadow)"/>
            {/* Torn top edge */}
            <path d="M60,44 Q80,36 100,44 Q120,52 140,44 Q160,36 180,44 Q200,52 220,44 L220,20 Q200,20 180,20 Q160,20 140,20 Q120,20 100,20 Q80,20 60,20 Z"
              fill="hsl(var(--muted-foreground) / 0.15)"/>
            {/* Empty lines */}
            <rect x="80" y="60" width="120" height="6" rx="3" fill="hsl(var(--muted-foreground) / 0.15)"/>
            <rect x="80" y="74" width="100" height="6" rx="3" fill="hsl(var(--muted-foreground) / 0.12)"/>
            <rect x="80" y="88" width="112" height="6" rx="3" fill="hsl(var(--muted-foreground) / 0.1)"/>
            <rect x="80" y="102" width="88" height="6" rx="3" fill="hsl(var(--muted-foreground) / 0.08)"/>
            {/* Magnifying glass */}
            <circle cx="170" cy="120" r="24" fill="hsl(var(--background))" stroke="hsl(var(--primary))" strokeWidth="4"/>
            <line x1="188" y1="138" x2="204" y2="154" stroke="hsl(var(--primary))" strokeWidth="5" strokeLinecap="round"/>
            {/* Question mark inside glass */}
            <text x="170" y="128" textAnchor="middle" fill="hsl(var(--primary))" fontSize="20" fontFamily="system-ui,sans-serif" fontWeight="700">?</text>
          </svg>
        </div>

        <h1 className="text-7xl font-black text-primary mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-foreground mb-3">Page Not Found</h2>
        <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
          This page doesn't exist or may have been moved.<br />
          Let's get you back to the AUN Career Services Portal.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/">
            <Button className="gradient-primary text-white w-full sm:w-auto">
              <Home className="w-4 h-4 mr-2" />
              Go to Home
            </Button>
          </Link>
          <Button variant="outline" onClick={() => window.history.back()} className="w-full sm:w-auto">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mt-10">
          © {new Date().getFullYear()} American University of Nigeria. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default NotFound;
