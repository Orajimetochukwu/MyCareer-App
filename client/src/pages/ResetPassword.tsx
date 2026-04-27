import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Lock, CheckCircle } from "lucide-react";
import aunLogoIcon from "@/assets/images/aun-logo-og.png";
import { toast } from "sonner";

export default function ResetPassword() {
    const [searchParams] = useSearchParams();
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isReset, setIsReset] = useState(false);
    const [accessToken, setAccessToken] = useState<string | null>(null);

    useEffect(() => {
        const hash = window.location.hash;
        if (hash) {
            const params = new URLSearchParams(hash.substring(1));
            const token = params.get("access_token");
            if (token) setAccessToken(token);
        }
        const tokenFromQuery = searchParams.get("access_token");
        if (tokenFromQuery) setAccessToken(tokenFromQuery);
    }, [searchParams]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        if (password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }

        try {
            setIsSubmitting(true);
            const response = await fetch("/api/auth/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ password, accessToken }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error);

            setIsReset(true);
            toast.success("Password reset successfully!");
        } catch (error: any) {
            toast.error(error.message || "Failed to reset password");
        } finally {
            setIsSubmitting(false);
        }
    };

    const Background = ({ children }: { children: React.ReactNode }) => (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-background">
            <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/8 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-primary/8 blur-3xl pointer-events-none" />
            <div className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: "radial-gradient(circle, hsl(var(--primary) / 0.08) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                }}
            />
            <div className="relative z-10 w-full max-w-md">
                {children}
            </div>
        </div>
    );

    if (isReset) {
        return (
            <Background>
                <div className="flex flex-col items-center mb-8">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="bg-white border border-border rounded-xl p-1.5 shadow-md">
                            <img src={aunLogoIcon} alt="AUN" className="w-9 h-9 object-contain" />
                        </div>
                        <div>
                            <p className="font-bold text-lg text-foreground">AUN Career Services</p>
                            <p className="text-xs text-muted-foreground">American University of Nigeria</p>
                        </div>
                    </Link>
                </div>
                <Card className="shadow-xl border-border/50">
                    <CardContent className="py-12 text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto">
                            <CheckCircle className="w-8 h-8 text-green-600" />
                        </div>
                        <h2 className="text-xl font-semibold">Password Reset!</h2>
                        <p className="text-muted-foreground text-sm">
                            Your password has been reset successfully. You can now sign in with your new password.
                        </p>
                        <Link to="/login">
                            <Button className="mt-4 gradient-primary text-white">Go to Login</Button>
                        </Link>
                    </CardContent>
                </Card>
            </Background>
        );
    }

    return (
        <Background>
            {/* Logo */}
            <div className="flex flex-col items-center mb-8">
                <Link to="/" className="flex items-center gap-3">
                    <div className="bg-white border border-border rounded-xl p-1.5 shadow-md">
                        <img src={aunLogoIcon} alt="AUN" className="w-9 h-9 object-contain" />
                    </div>
                    <div>
                        <p className="font-bold text-lg text-foreground">AUN Career Services</p>
                        <p className="text-xs text-muted-foreground">American University of Nigeria</p>
                    </div>
                </Link>
            </div>

            {/* Icon visual */}
            <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-3xl gradient-primary flex items-center justify-center shadow-xl">
                    <Lock className="w-10 h-10 text-white" />
                </div>
            </div>

            <h1 className="text-2xl font-bold text-center mb-1">Set New Password</h1>
            <p className="text-muted-foreground text-center text-sm mb-6">
                Choose a strong password for your AUN Career Services account
            </p>

            <Card className="shadow-xl border-border/50">
                <CardHeader className="pb-4">
                    <CardTitle className="text-lg">Create New Password</CardTitle>
                    <CardDescription>Must be at least 6 characters long</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="password">New Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="At least 6 characters"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="pl-10 h-11"
                                    required
                                    minLength={6}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">Confirm Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    placeholder="Re-enter password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="pl-10 h-11"
                                    required
                                    minLength={6}
                                />
                            </div>
                        </div>
                        <Button type="submit" className="w-full h-11 gradient-primary text-white" disabled={isSubmitting}>
                            {isSubmitting ? (
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Resetting...
                                </div>
                            ) : "Reset Password"}
                        </Button>
                        <div className="text-center">
                            <Link to="/login" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
                                <ArrowLeft className="w-3 h-3" />
                                Back to Login
                            </Link>
                        </div>
                    </form>
                </CardContent>
            </Card>

            <p className="text-center text-xs text-muted-foreground mt-6">
                © {new Date().getFullYear()} American University of Nigeria. All rights reserved.
            </p>
        </Background>
    );
}
