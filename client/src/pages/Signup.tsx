import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserPlus, Eye, EyeOff, GraduationCap, Briefcase, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import aunLogoIcon from "@/assets/images/aun-logo-og.png";
import aunLogoFull from "@/assets/images/aun-logo-5-1.jpg";
import campusAerial from "@/assets/images/images-3.jpeg";

const AUN_NAVY = "#1B2A6B";
const AUN_GREEN = "#006B3C";

const valueProps = [
    "Open to all AUN Stallions and Career Services staff",
    "Upload and manage multiple resume versions",
    "Get expert feedback and approval in 2–3 business days",
];

const AUN_SCHOOLS = [
    "School of Arts & Sciences (SAS)",
    "School of Business & Entrepreneurship (SBE)",
    "School of Law (SOL)",
    "School of Engineering (SOE)",
    "School of Information Technology & Computing (SITC)",
    "School of Medical & Allied Health Sciences",
    "School of Graduate Studies",
];

export default function Signup() {
    const navigate = useNavigate();
    const { signUp } = useAuth();
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [school, setSchool] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState<"student" | "staff" | "">("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!fullName || !email || !password || !role) {
            toast.error("Please fill in all required fields");
            return;
        }

        if (password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }

        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        try {
            setIsLoading(true);
            await signUp(email, password, fullName, role as "student" | "staff");
            toast.success("Account created! You can now sign in.");
            navigate("/login");
        } catch (error: any) {
            toast.error(error.message || "Registration failed");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex">

            {/* ── Left Panel: Campus Aerial Photo ───────────────────── */}
            <div className="hidden lg:flex w-[45%] flex-col relative overflow-hidden">

                {/* Aerial campus photo */}
                <img
                    src={campusAerial}
                    alt="American University of Nigeria campus aerial view"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />

                {/* Deep navy overlay */}
                <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(160deg, rgba(27,42,107,0.96) 0%, rgba(27,42,107,0.85) 55%, rgba(0,0,0,0.50) 100%)" }}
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
                            Join the<br />
                            <span style={{ color: "#34d97b" }}>Stallion</span> community.
                        </h2>
                        <p className="text-white/65 text-sm leading-relaxed mb-10 max-w-xs">
                            Create your account and take the first step toward a career-ready
                            resume reviewed by AUN Career Services professionals.
                        </p>

                        {/* Value props */}
                        <div className="space-y-3">
                            {valueProps.map((text, i) => (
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
            <div className="w-full lg:w-[55%] flex items-center justify-center p-8 bg-background overflow-y-auto min-h-screen">
                <div className="w-full max-w-md py-8">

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
                        <div className="w-1 h-8 rounded-full" style={{ background: AUN_GREEN }} />
                        <div>
                            <p className="font-semibold text-sm" style={{ color: AUN_NAVY }}>AUN Career Services Portal</p>
                            <p className="text-xs text-muted-foreground">American University of Nigeria</p>
                        </div>
                    </div>

                    <h1 className="text-3xl font-bold text-foreground mb-1">Create account</h1>
                    <p className="text-muted-foreground text-sm mb-8">
                        Register with your <span className="font-medium">@aun.edu.ng</span> email to get started
                    </p>

                    <Card className="shadow-lg border-border/60">
                        <CardContent className="pt-6">
                            <form onSubmit={handleSubmit} className="space-y-4">

                                {/* Full Name */}
                                <div className="space-y-1.5">
                                    <Label htmlFor="fullName" className="text-sm font-medium">
                                        Full name
                                    </Label>
                                    <Input
                                        id="fullName"
                                        type="text"
                                        placeholder="e.g. Amara Okafor"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        required
                                        autoComplete="name"
                                        className="h-11"
                                    />
                                </div>

                                {/* Email */}
                                <div className="space-y-1.5">
                                    <Label htmlFor="signup-email" className="text-sm font-medium">
                                        AUN email address
                                    </Label>
                                    <Input
                                        id="signup-email"
                                        type="email"
                                        placeholder="you@aun.edu.ng"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        autoComplete="email"
                                        className="h-11"
                                    />
                                </div>

                                {/* Role + School on same row */}
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1.5">
                                        <Label htmlFor="role" className="text-sm font-medium">
                                            I am a...
                                        </Label>
                                        <Select value={role} onValueChange={(v) => setRole(v as "student" | "staff")}>
                                            <SelectTrigger className="h-11" id="role">
                                                <SelectValue placeholder="Select role" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="student">
                                                    <div className="flex items-center gap-2">
                                                        <GraduationCap className="w-4 h-4" />
                                                        <span>Student</span>
                                                    </div>
                                                </SelectItem>
                                                <SelectItem value="staff">
                                                    <div className="flex items-center gap-2">
                                                        <Briefcase className="w-4 h-4" />
                                                        <span>Staff</span>
                                                    </div>
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label htmlFor="school" className="text-sm font-medium">
                                            School <span className="text-muted-foreground font-normal">(optional)</span>
                                        </Label>
                                        <Select value={school} onValueChange={setSchool}>
                                            <SelectTrigger className="h-11" id="school">
                                                <SelectValue placeholder="Select school" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {AUN_SCHOOLS.map((s) => (
                                                    <SelectItem key={s} value={s}>
                                                        {s}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                {/* Password */}
                                <div className="space-y-1.5">
                                    <Label htmlFor="signup-password" className="text-sm font-medium">
                                        Password
                                    </Label>
                                    <div className="relative">
                                        <Input
                                            id="signup-password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="At least 6 characters"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            autoComplete="new-password"
                                            className="h-11 pr-10"
                                            minLength={6}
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

                                {/* Confirm Password */}
                                <div className="space-y-1.5">
                                    <Label htmlFor="confirmPassword" className="text-sm font-medium">
                                        Confirm password
                                    </Label>
                                    <Input
                                        id="confirmPassword"
                                        type="password"
                                        placeholder="Re-enter your password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                        autoComplete="new-password"
                                        className="h-11"
                                    />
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
                                            Creating account...
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            <UserPlus className="w-4 h-4" />
                                            Create Account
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
                                        Already have an account?
                                    </span>
                                </div>
                            </div>

                            <Link to="/login">
                                <Button
                                    variant="outline"
                                    className="w-full h-11 font-medium border-2 hover:bg-transparent"
                                    style={{ borderColor: AUN_GREEN, color: AUN_GREEN }}
                                >
                                    Sign in instead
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
