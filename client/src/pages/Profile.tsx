import { useState } from "react";
import { PortalLayout } from "@/components/layout/PortalLayout";
import { PortalSidebar } from "@/components/layout/PortalSidebar";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Shield, Lock, Save, GraduationCap, Users } from "lucide-react";
import { toast } from "sonner";

export default function Profile() {
    const { user } = useAuth();
    const [fullName, setFullName] = useState(user?.fullName || "");
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isSavingName, setIsSavingName] = useState(false);
    const [isSavingPassword, setIsSavingPassword] = useState(false);

    const handleUpdateName = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!fullName.trim()) {
            toast.error("Name cannot be empty");
            return;
        }

        try {
            setIsSavingName(true);
            const token = localStorage.getItem("mycareer_token");
            const response = await fetch("/api/auth/profile", {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
                body: JSON.stringify({ fullName: fullName.trim() }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error);

            toast.success("Name updated successfully!");
        } catch (error: any) {
            toast.error(error.message || "Failed to update name");
        } finally {
            setIsSavingName(false);
        }
    };

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();

        if (newPassword.length < 6) {
            toast.error("New password must be at least 6 characters");
            return;
        }
        if (newPassword !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        try {
            setIsSavingPassword(true);
            const token = localStorage.getItem("mycareer_token");
            const response = await fetch("/api/auth/profile", {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
                body: JSON.stringify({ password: newPassword }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error);

            toast.success("Password changed successfully!");
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
        } catch (error: any) {
            toast.error(error.message || "Failed to change password");
        } finally {
            setIsSavingPassword(false);
        }
    };

    const portalType = (user?.role || "student") as "student" | "staff" | "admin";

    return (
        <PortalLayout
            sidebar={<PortalSidebar portalType={portalType} />}
            headerTitle="Profile Settings"
            headerSubtitle="Manage your account details"
        >
            <div className="max-w-2xl space-y-6">

                {/* Profile Header Banner */}
                <div className="rounded-2xl p-6 flex items-center gap-5 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1B2A6B 0%, #006B3C 100%)" }}>
                    <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/5" />
                    <div className="absolute -bottom-6 -left-6 w-28 h-28 rounded-full bg-white/5" />
                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-white text-2xl font-bold shrink-0 relative z-10">
                        {user?.fullName?.charAt(0).toUpperCase() || "?"}
                    </div>
                    <div className="relative z-10 min-w-0">
                        <p className="text-white font-bold text-xl truncate">{user?.fullName}</p>
                        <p className="text-white/75 text-sm truncate">{user?.email}</p>
                        <div className="flex items-center gap-1.5 mt-2">
                            {user?.role === "student" && <GraduationCap className="w-3.5 h-3.5 text-white/80" />}
                            {user?.role === "staff" && <Users className="w-3.5 h-3.5 text-white/80" />}
                            {user?.role === "admin" && <Shield className="w-3.5 h-3.5 text-white/80" />}
                            <span className="text-white/80 text-xs capitalize font-medium">
                                {user?.role === "student" ? "Student" : user?.role === "staff" ? "Career Center Staff" : "Administrator"}
                                {" · AUN Career Services"}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Account Info (read-only) */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <User className="w-5 h-5" />
                            Account Information
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <Label className="text-xs text-muted-foreground">Email</Label>
                                <div className="flex items-center gap-2 mt-1">
                                    <Mail className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm">{user?.email}</span>
                                </div>
                            </div>
                            <div>
                                <Label className="text-xs text-muted-foreground">Role</Label>
                                <div className="flex items-center gap-2 mt-1">
                                    <Shield className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm capitalize">{user?.role}</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Update Name */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Display Name</CardTitle>
                        <CardDescription>Change how your name appears across the platform</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleUpdateName} className="flex gap-3">
                            <Input
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="Your full name"
                                className="flex-1"
                            />
                            <Button type="submit" disabled={isSavingName} className="text-white hover:opacity-90" style={{ background: "#1B2A6B" }}>
                                <Save className="w-4 h-4 mr-2" />
                                {isSavingName ? "Saving..." : "Save"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Change Password */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Lock className="w-5 h-5" />
                            Change Password
                        </CardTitle>
                        <CardDescription>Update your account password</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleChangePassword} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="newPassword">New Password</Label>
                                <Input
                                    id="newPassword"
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    placeholder="At least 6 characters"
                                    minLength={6}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
                                <Input
                                    id="confirmNewPassword"
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Re-enter password"
                                    required
                                />
                            </div>
                            <Button type="submit" disabled={isSavingPassword}>
                                {isSavingPassword ? "Changing..." : "Change Password"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </PortalLayout>
    );
}
