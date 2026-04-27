import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Mail, CheckCircle } from "lucide-react";
import aunLogoIcon from "@/assets/images/aun-logo-og.png";
import { toast } from "sonner";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) {
            toast.error("Please enter your email address");
            return;
        }

        try {
            setIsSubmitting(true);
            const response = await fetch("/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error);

            setIsSubmitted(true);
        } catch (error: any) {
            toast.error(error.message || "Failed to send reset email");
        } finally {
            setIsSubmitting(false);
        }
    };

    const Background = ({ children }: { children: React.ReactNode }) => (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-background">
            {/* Gradient blobs */}
            <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-primary/8 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/8 blur-3xl pointer-events-none" />
            {/* Dot grid pattern */}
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

    if (isSubmitted) {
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
                <Card className="shadow-xl border-border/50">
                    <CardContent className="py-12 text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto">
                            <CheckCircle className="w-8 h-8 text-green-600" />
                        </div>
                        <h2 className="text-xl font-semibold">Check Your Email</h2>
                        <p className="text-muted-foreground text-sm">
                            If an account with <strong>{email}</strong> exists, we've sent a password reset link. Check your inbox and spam folder.
                        </p>
                        <Link to="/login">
                            <Button variant="outline" className="mt-4">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back to Login
                            </Button>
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
                    <Mail className="w-10 h-10 text-white" />
                </div>
            </div>

            <h1 className="text-2xl font-bold text-center mb-1">Forgot Password?</h1>
            <p className="text-muted-foreground text-center text-sm mb-6">
                Enter your <strong>@aun.edu.ng</strong> email and we'll send you a secure reset link
            </p>

            <Card className="shadow-xl border-border/50">
                <CardHeader className="pb-4">
                    <CardTitle className="text-lg">Reset Your Password</CardTitle>
                    <CardDescription>We'll email you a secure link to create a new password</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="you@aun.edu.ng"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="pl-10 h-11"
                                    required
                                />
                            </div>
                        </div>
                        <Button type="submit" className="w-full h-11 gradient-primary text-white" disabled={isSubmitting}>
                            {isSubmitting ? (
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Sending...
                                </div>
                            ) : "Send Reset Link"}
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
