import { defaultRoles, memberAc } from "better-auth/plugins/organization/access";
import { crud } from "~/utils";

/**
 * 👥 Organization Roles
 *
 * Default roles:
 * - `owner`  - full control, created the organization by default
 * - `admin`  - same as owner, except cannot delete the org or change the owner
 * - `member` - read-only, no create/update/delete permissions
 *
 * To override an existing role: `admin: ac.newRole({ ...adminAc.statements })`
 */
export const roles = {
  ...defaultRoles,
  curator: {
    ...memberAc.statements,
    tours: crud(),
  },
} as const;
