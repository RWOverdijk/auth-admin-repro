import { ac, roles } from "@repo/permissions/user";
import { betterAuth } from "better-auth";
import { admin, openAPI } from "better-auth/plugins";
import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements } from "better-auth/plugins/admin/access";

const acExplicit = createAccessControl({
  ...defaultStatements,
  dashboard: ["view"],
} as const);

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },

  // Mount on /auth to separate from app and cms apis.
  basePath: "/auth",

  plugins: [
    admin({
      ac,
      roles,
      schema: {
        session: {
          fields: {
            impersonatedBy: "impersonated_by",
            banReason: "ban_reason",
            banExpires: "ban_expires",
          },
        },
      },
    }),
    openAPI({
      disableDefaultReference: true,
    }),
  ],
});

export type Auth = typeof auth;
