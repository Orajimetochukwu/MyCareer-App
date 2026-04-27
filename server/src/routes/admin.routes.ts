import { Router, Request, Response } from "express";
import { supabaseAdmin, isSupabaseConfigured } from "../lib/supabase.client";
import { requireAuth, requireRole } from "../middleware/auth.middleware";

const router = Router();

/**
 * GET /api/admin/users
 * List all users (admin only)
 */
router.get("/users", requireAuth, requireRole("admin"), async (req: Request, res: Response) => {
    try {
        if (!isSupabaseConfigured()) {
            // Demo mode: return mock users
            res.json([
                { id: "demo-student-1", email: "student@demo.app", fullName: "Demo Student", role: "student", createdAt: "2024-01-15T00:00:00Z" },
                { id: "demo-staff-1", email: "staff@demo.app", fullName: "Demo Staff", role: "staff", createdAt: "2024-01-10T00:00:00Z" },
                { id: "demo-admin-1", email: "admin@demo.app", fullName: "Demo Admin", role: "admin", createdAt: "2024-01-05T00:00:00Z" },
            ]);
            return;
        }

        const { data, error } = await supabaseAdmin
            .from("users")
            .select("id, email, full_name, role, created_at")
            .order("created_at", { ascending: false });

        if (error) throw error;

        res.json((data || []).map((u: any) => ({
            id: u.id,
            email: u.email,
            fullName: u.full_name,
            role: u.role,
            createdAt: u.created_at,
        })));
    } catch (error) {
        console.error("GET /api/admin/users error:", error);
        res.status(500).json({ error: "Failed to fetch users" });
    }
});

/**
 * PATCH /api/admin/users/:id/role
 * Change a user's role (admin only)
 */
router.patch("/users/:id/role", requireAuth, requireRole("admin"), async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { role } = req.body;

        if (!role || !["student", "staff", "admin"].includes(role)) {
            res.status(400).json({ error: "Role must be 'student', 'staff', or 'admin'" });
            return;
        }

        // Prevent admin from changing their own role
        if (id === req.user!.id) {
            res.status(400).json({ error: "Cannot change your own role" });
            return;
        }

        if (!isSupabaseConfigured()) {
            res.json({ message: `Role changed to ${role} (demo mode)` });
            return;
        }

        const { error } = await supabaseAdmin
            .from("users")
            .update({ role })
            .eq("id", id);

        if (error) throw error;

        res.json({ message: `User role updated to ${role}` });
    } catch (error) {
        console.error("PATCH /api/admin/users/:id/role error:", error);
        res.status(500).json({ error: "Failed to update user role" });
    }
});

/**
 * DELETE /api/admin/users/:id
 * Delete a user account (admin only)
 */
router.delete("/users/:id", requireAuth, requireRole("admin"), async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        // Prevent admin from deleting themselves
        if (id === req.user!.id) {
            res.status(400).json({ error: "Cannot delete your own account" });
            return;
        }

        if (!isSupabaseConfigured()) {
            res.json({ message: "User deleted (demo mode)" });
            return;
        }

        // Delete from auth (cascade will delete from users table)
        const { error } = await supabaseAdmin.auth.admin.deleteUser(id);
        if (error) throw error;

        res.json({ message: "User account deleted" });
    } catch (error) {
        console.error("DELETE /api/admin/users/:id error:", error);
        res.status(500).json({ error: "Failed to delete user" });
    }
});

export default router;
