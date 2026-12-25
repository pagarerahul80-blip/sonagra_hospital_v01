import { describe, expect, it } from "vitest";
import {
  createSessionToken,
  hasPermission,
  verifySessionToken,
  type AdminSessionPayload,
} from "../src/lib/auth";
import { THREE_D_ASSET_MANIFEST } from "../src/three/asset-manifest";

describe("Admin Auth & RBAC", () => {
  it("grants all permissions to SUPER_ADMIN", () => {
    const admin: AdminSessionPayload = {
      userId: "u1",
      email: "admin@example.com",
      name: "Admin",
      role: "SUPER_ADMIN",
      permissions: [],
    };
    expect(hasPermission(admin, "appointments:write")).toBe(true);
    expect(hasPermission(admin, "users:manage")).toBe(true);
  });

  it("enforces granular permissions for non-super roles", () => {
    const staff: AdminSessionPayload = {
      userId: "u2",
      email: "reception@example.com",
      name: "Reception",
      role: "RECEPTION_STAFF",
      permissions: ["appointments:read", "appointments:write"],
    };
    expect(hasPermission(staff, "appointments:write")).toBe(true);
    expect(hasPermission(staff, "settings:manage")).toBe(false);
    expect(hasPermission(null, "appointments:read")).toBe(false);
  });

  it("signs and verifies JWT session tokens", async () => {
    const payload: AdminSessionPayload = {
      userId: "u3",
      email: "editor@example.com",
      name: "Editor",
      role: "CONTENT_EDITOR",
      permissions: ["content:write"],
    };
    const token = await createSessionToken(payload);
    const verified = await verifySessionToken(token);
    expect(verified).not.toBeNull();
    expect(verified?.userId).toBe("u3");
    expect(verified?.role).toBe("CONTENT_EDITOR");
    expect(verified?.permissions).toEqual(["content:write"]);
  });
});

describe("3D Asset Manifest Governance", () => {
  it("marks unverified 3D assets as awaiting_asset without unlicensed paths", () => {
    for (const entry of Object.values(THREE_D_ASSET_MANIFEST)) {
      if (!entry.licenseVerified) {
        expect(entry.glbPath).toBeNull();
        expect(entry.status).toBe("awaiting_asset");
      }
    }
  });
});
