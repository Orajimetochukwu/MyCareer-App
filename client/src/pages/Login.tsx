import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogIn, Eye, EyeOff, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import aunLogoIcon from "@/assets/images/aun-logo-og.png";
import aunLogoFull from "@/assets/images/aun-logo-5-1.jpg";
import campusEntrance from "@/assets/images/images.jpeg";

const AUN_NAVY = "#1B2A6B";
const AUN_GREEN = "#006B3C";

const valuePropss = [
    "Submit resumes digitally — no printing required",
    "Receive expert feedback from Career Services staff",
    "Track your resume from draft to final approval",
];

export default function Login() {
    const navigate = useNavigate();
    const { signIn } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error("Please fill in all fields");
            return;
        }
        try {
            setIsLoading(true);
            await signIn(email, password);
            const storedUser = localStorage.getItem("mycareer_user");
            if (storedUser) {
                const user = JSON.parse(storedUser);
                const roleRoutes: Record<string, string> = {
                    student: "/student",
                    staff: "/staff",
                    admin: "/admin",
                };
                navigate(roleRoutes[user.role] || "/");
                toast.success(`Welcome back, ${user.fullName}!`);
            }
        } catch (error: any) {
            toast.error(error.message || "Login failed");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex">

            {/* ── Left Panel: Campus Photo ───────────────────────────── */}
            <div className="hidden lg:flex w-[45%] flex-col relative overflow-hidden">

                {/* Campus entrance photo */}
                <img
                    src={campusEntrance}
                    alt="American University of Nigeria campus entrance"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />

                {/* Deep navy overlay */}
                <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(160deg, rgba(27,42,107,0.96) 0%, rgba(27,42,107,0.88) 50%, rgba(0,0,0,0.55) 100%)" }}
                />

                {/* Green top accent */}
                <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: AUN_GREEN }} />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full px-10 py-10">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 mb-auto">
                        <div className="bg-white rounded-xl p-1.5 shadow-md shrink-0">
                            <img src={aunLogoIcon} alt="AUN" className="w-9 h-9 object-contain" />
                        </div>
                        <div>
                            <p className="font-bold text-white text-base leading-tight">AUN Career Services</p>
                            <p className="text-white/55 text-xs">Resume Review Portal</p>
                        </div>
                    </Link>

                    {/* Main copy */}
                    <div className="my-auto">
                        <h2 className="text-3xl font-extrabold text-white leading-tight mb-3">
                            Your career<br />
                            starts <span style={{ color: "#34d97b" }}>here.</span>
                        </h2>
                        <p className="text-white/65 text-sm leading-relaxed mb-10 max-w-xs">
                            The official AUN platform for Stallions to get their resumes
                            reviewed and approved by Career Services professionals.
                        </p>

                        {/* Value props */}
                        <div className="space-y-3">
                            {valuePropss.map((text, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <CheckCircle
                                        className="w-4 h-4 mt-0.5 shrink-0"
                                        style={{ color: "#34d97b" }}
                                    />
                                    <span className="text-white/80 text-sm">{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom: full logo + motto */}
                    <div className="mt-auto pt-8 border-t border-white/15">
                        <div className="bg-white rounded-lg px-3 py-2 inline-block mb-3 shadow">
                            <img src={aunLogoFull} alt="American University of Nigeria" className="h-8 object-contain" />
                        </div>
                        <p className="text-white/35 text-xs tracking-widest uppercase">
                            Quality &nbsp;·&nbsp; Integrity &nbsp;·&nbsp; Style
                        </p>
                    </div>
                </div>
            </div>

            {/* ── Right Panel: Form ──────────────────────────────────── */}
            <div className="w-full lg:w-[55%] flex items-center justify-center p-8 bg-background min-h-screen">
                <div className="w-full max-w-md">

                    {/* Mobile logo */}
                    <div className="flex lg:hidden items-center gap-3 mb-8">
                        <div className="bg-white border border-border rounded-xl p-1.5 shadow-sm">
                            <img src={aunLogoIcon} alt="AUN" className="w-8 h-8 object-contain" />
                        </div>
                        <div>
                            <p className="font-semibold text-sm" style={{ color: AUN_NAVY }}>AUN Career Services Portal</p>
                            <p className="text-xs text-muted-foreground">aun.edu.ng</p>
                        </div>
                    </div>

                    {/* Portal badge (desktop) */}
                    <div className="hidden lg:flex items-center gap-2.5 mb-8">
                        <div
                            className="w-1 h-8 rounded-full"
                            style={{ background: AUN_GREEN }}
                        />
                        <div>
                            <p className="font-semibold text-sm" style={{ color: AUN_NAVY }}>AUN Career Services Portal</p>
                            <p className="text-xs text-muted-foreground">American University of Nigeria</p>
                        </div>
                    </div>

                    <h1 className="text-3xl font-bold text-foreground mb-1">Welcome back</h1>
                    <p className="text-muted-foreground text-sm mb-8">
                        Sign in with your <span className="font-medium">@aun.edu.ng</span> account
                    </p>

                    <Card className="shadow-lg border-border/60">
                        <CardContent className="pt-6">
                            <form onSubmit={handleSubmit} className="space-y-5">

                                <div className="space-y-1.5">
                                    <Label htmlFor="email" className="text-sm font-medium">
                                        Email address
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="you@aun.edu.ng"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        autoComplete="email"
                                        className="h-11"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="password" className="text-sm font-medium">
                                            Password
                                        </Label>
                                        <Link
                                            to="/forgot-password"
                                            className="text-xs font-medium hover:underline"
                                            style={{ color: AUN_NAVY }}
                                        >
                                            Forgot password?
                                        </Link>
                                    </div>
                                    <div className="relative">
                                        <Input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            autoComplete="current-password"
                                            className="h-11 pr-10"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                            tabIndex={-1}
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-11 text-white font-semibold hover:opacity-90 transition-opacity mt-1"
                                    style={{ background: AUN_NAVY }}
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <span className="flex items-center gap-2">
                                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Signing in...
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            <LogIn className="w-4 h-4" />
                                            Sign In
                                        </span>
                                    )}
                                </Button>
                            </form>

                            {/* Divider */}
                            <div className="relative my-5">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-border" />
                                </div>
                                <div className="relative flex justify-center text-xs">
                                    <span className="bg-card px-3 text-muted-foreground">
                                        New to the platform?
                                    </span>
                                </div>
                            </div>

                            <Link to="/signup">
                                <Button
                                    variant="outline"
                                    className="w-full h-11 font-medium border-2 hover:bg-transparent"
                                    style={{ borderColor: AUN_GREEN, color: AUN_GREEN }}
                                >
                                    Create an account
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>

                    <p className="text-center text-xs text-muted-foreground mt-6">
                        © {new Date().getFullYear()} American University of Nigeria. All rights reserved.
                    </p>
                </div>
            </div>

        </div>
    );
}
