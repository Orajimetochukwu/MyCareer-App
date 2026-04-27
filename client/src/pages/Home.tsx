import { Link } from "react-router-dom";
import {
  GraduationCap,
  Users,
  ArrowRight,
  CheckCircle,
  Clock,
  Send,
  BookOpen,
  HelpCircle,
  Sparkles,
  LogIn,
  UserPlus,
  TrendingUp,
  Award,
  Zap,
  MapPin,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import aunLogoFull from "@/assets/images/aun-logo-5-1.jpg";
import aunLogoIcon from "@/assets/images/aun-logo-og.png";
import campusAerial from "@/assets/images/images-3.jpeg";

const AUN_NAVY = "#1B2A6B";
const AUN_GREEN = "#006B3C";

export default function Home() {
  const { user } = useAuth();

  const portals = [
    {
      title: "Student Portal",
      description: "Create, submit, and track your resume drafts. Get feedback from AUN Career Services staff.",
      icon: GraduationCap,
      href: "/student",
      from: AUN_NAVY,
      to: "#2d4fa8",
    },
    {
      title: "Staff Portal",
      description: "Review Stallion resumes, provide annotations and feedback, and approve submissions.",
      icon: Users,
      href: "/staff",
      from: AUN_GREEN,
      to: "#009c57",
    },
  ];

  const features = [
    {
      icon: Send,
      title: "1. Submit Your Resume",
      description: "Upload your resume file and submit it to the AUN Career Services Office for expert review.",
    },
    {
      icon: Clock,
      title: "2. Track Progress",
      description: "Monitor real-time status updates as your resume moves through the review pipeline.",
    },
    {
      icon: CheckCircle,
      title: "3. Get Expert Feedback",
      description: "Receive detailed written feedback from Career Services staff and refine your resume for success.",
    },
  ];

  const stats = [
    { icon: TrendingUp, value: "2–3 days", label: "Average review turnaround" },
    { icon: Zap, value: "100%", label: "Digital — no printing needed" },
    { icon: Award, value: "Stallions", label: "Powered by AUN Career Services" },
  ];

  return (
    <div className="min-h-screen bg-background">

      {/* ── Sidebar ─────────────────────────────────────────────── */}
      <aside
        className="fixed left-0 top-0 h-full w-72 flex flex-col z-40"
        style={{ background: AUN_NAVY }}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-xl p-1.5 shrink-0 shadow-md">
              <img src={aunLogoIcon} alt="AUN" className="w-9 h-9 object-contain" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-white leading-tight">AUN Career</h1>
              <p className="text-xs text-white/55">Services Portal</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          <p className="text-xs font-semibold text-white/40 uppercase tracking-widest px-3 mb-3">
            Navigation
          </p>
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white font-medium"
            style={{ background: "rgba(255,255,255,0.12)" }}
          >
            <Sparkles className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <a
            href="/#features"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/65 hover:text-white transition-colors"
            style={{ transition: "background 0.15s" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <CheckCircle className="w-4 h-4" />
            <span>How It Works</span>
          </a>
          <a
            href="/#portals"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/65 hover:text-white transition-colors"
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <BookOpen className="w-4 h-4" />
            <span>Portals</span>
          </a>
        </nav>

        {/* Portal Quick Links */}
        <div className="px-4 py-4 border-t border-white/10">
          <p className="text-xs font-semibold text-white/40 uppercase tracking-widest px-3 mb-3">
            Access Portals
          </p>
          <div className="space-y-1">
            <Link to="/student">
              <Button
                variant="ghost"
                className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
              >
                <GraduationCap className="w-4 h-4 mr-2" />
                Student Portal
              </Button>
            </Link>
            <Link to="/staff">
              <Button
                variant="ghost"
                className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
              >
                <Users className="w-4 h-4 mr-2" />
                Staff Portal
              </Button>
            </Link>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/8 text-white/55 text-sm">
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>Need help? Contact Career Services</span>
          </div>
        </div>
      </aside>

      {/* ── Main Content ─────────────────────────────────────────── */}
      <main className="ml-72">

        {/* ── Hero: Campus Aerial Background ─────────────────────── */}
        <section className="relative overflow-hidden" style={{ minHeight: "580px" }}>

          {/* Aerial campus photo */}
          <img
            src={campusAerial}
            alt="American University of Nigeria campus aerial view"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Layered overlay — deep navy on left, fades to subtle dark on right */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(108deg, rgba(27,42,107,0.97) 0%, rgba(27,42,107,0.90) 38%, rgba(27,42,107,0.60) 62%, rgba(0,0,0,0.18) 100%)",
            }}
          />

          {/* AUN green top accent bar */}
          <div
            className="absolute top-0 left-0 right-0 h-1.5"
            style={{ background: `linear-gradient(to right, ${AUN_GREEN}, #00c46a)` }}
          />

          {/* Hero content */}
          <div
            className="relative z-10 px-10 max-w-6xl mx-auto flex items-center"
            style={{ minHeight: "580px" }}
          >
            <div className="max-w-2xl py-16">

              {/* Institution badge */}
              <div
                className="inline-flex items-center gap-2.5 rounded-full px-4 py-2 mb-8 text-sm"
                style={{
                  background: "rgba(255,255,255,0.10)",
                  border: "1px solid rgba(255,255,255,0.20)",
                  backdropFilter: "blur(6px)",
                }}
              >
                <img src={aunLogoIcon} alt="AUN" className="h-5 w-5 object-contain" />
                <span className="text-white font-medium tracking-wide">American University of Nigeria</span>
                <span className="text-white/35 mx-0.5">·</span>
                <span className="text-white/70 font-normal">Career Services Office</span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-3 tracking-tight">
                AUN Career<br />
                <span style={{ color: "#34d97b" }}>Services Portal</span>
              </h1>

              {/* Motto */}
              <p
                className="text-sm font-medium tracking-widest uppercase mb-7"
                style={{ color: "rgba(255,255,255,0.50)", letterSpacing: "0.2em" }}
              >
                Quality &nbsp;·&nbsp; Integrity &nbsp;·&nbsp; Style
              </p>

              {/* Description */}
              <p className="text-base leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.78)", maxWidth: "480px" }}>
                The official platform for AUN Stallions to submit resumes and receive
                expert feedback from Career Services staff — faster, paperless, and fully online.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-4">
                {user ? (
                  <Link to={`/${user.role}`}>
                    <Button
                      size="lg"
                      className="text-white font-semibold shadow-xl hover:opacity-90 transition-opacity"
                      style={{ background: AUN_GREEN }}
                    >
                      <ArrowRight className="w-5 h-5 mr-2" />
                      Go to Dashboard
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link to="/login">
                      <Button
                        size="lg"
                        className="font-semibold shadow-xl hover:bg-white/90 transition-colors"
                        style={{ background: "white", color: AUN_NAVY }}
                      >
                        <LogIn className="w-5 h-5 mr-2" />
                        Sign In
                      </Button>
                    </Link>
                    <Link to="/signup">
                      <Button
                        size="lg"
                        variant="outline"
                        className="font-semibold border-white text-white bg-transparent hover:bg-white/12 hover:text-white transition-colors"
                      >
                        <UserPlus className="w-5 h-5 mr-2" />
                        Create Account
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats Bar ───────────────────────────────────────────── */}
        <section className="px-8 py-7 bg-muted/30 border-b border-border">
          <div className="max-w-5xl mx-auto grid grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `linear-gradient(135deg, ${AUN_NAVY}, ${AUN_GREEN})` }}
                >
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── How It Works ────────────────────────────────────────── */}
        <section id="features" className="px-8 py-16">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-3 text-foreground">
              How Resume Review Works
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto text-sm">
              A simple three-step process built for AUN Stallions — submit your resume, receive expert
              feedback from Career Services staff, and get approved.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="text-center border-border/50 hover:shadow-lg transition-shadow relative overflow-hidden group"
                >
                  <div className="absolute -right-4 -top-8 text-[140px] font-black text-muted/10 select-none z-0 group-hover:scale-110 group-hover:text-muted/20 transition-all duration-500">
                    {index + 1}
                  </div>
                  <CardHeader className="relative z-10 pt-8">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md group-hover:-translate-y-1 transition-transform"
                      style={{ background: `linear-gradient(135deg, ${AUN_NAVY}, ${AUN_GREEN})` }}
                    >
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <CardDescription className="text-muted-foreground text-sm">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ── Portals ─────────────────────────────────────────────── */}
        <section id="portals" className="px-8 py-16 bg-muted/50">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-3 text-foreground">
              Access Your Portal
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto text-sm">
              Select your role to access the appropriate dashboard
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {portals.map((portal, index) => (
                <Link key={index} to={portal.href}>
                  <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                    <CardHeader>
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                        style={{ background: `linear-gradient(135deg, ${portal.from}, ${portal.to})` }}
                      >
                        <portal.icon className="w-6 h-6 text-white" />
                      </div>
                      <CardTitle className="flex items-center justify-between text-base">
                        {portal.title}
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm">{portal.description}</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── Footer ──────────────────────────────────────────────── */}
        <footer style={{ background: AUN_NAVY }} className="px-8 py-10">
          <div className="max-w-5xl mx-auto">
            {/* Logo + name row */}
            <div className="flex flex-col items-center gap-3 mb-6">
              <div className="bg-white rounded-xl px-4 py-2 shadow-lg">
                <img src={aunLogoFull} alt="American University of Nigeria" className="h-14 object-contain" />
              </div>
              <p className="text-white font-semibold text-lg tracking-wide">Career Services Portal</p>
              <p className="text-white/50 text-xs italic tracking-widest uppercase">
                Quality · Integrity · Style
              </p>
            </div>

            {/* Divider */}
            <div className="border-t border-white/15 mb-6" />

            {/* Info row */}
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-white/60 mb-6">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                98 Lamido Zubairu Way, Yola, Adamawa State, Nigeria
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                +234 (0) 803 114 8552
              </span>
            </div>

            {/* Copyright */}
            <p className="text-center text-white/40 text-xs">
              © {new Date().getFullYear()} American University of Nigeria. All rights reserved.
            </p>
          </div>
        </footer>

      </main>
    </div>
  );
}
