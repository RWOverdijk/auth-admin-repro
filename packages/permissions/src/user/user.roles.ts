import { defaultRoles, userAc } from "better-auth/plugins/admin/access";
import { ac } from "./user.access-control";

/**
 * 👥 User Roles
 *
 * Default roles:
 * - `admin`  - Users with the admin role have full control over other users.
 * - `cms`    - Same as user but with access to the cms.
 * - `user`   - Users with the user role have no control over other users.
 *
 * To override an existing role: `admin: ac.newRole({ ...adminAc.statements })`
 */
export const roles = {
  ...defaultRoles,
  cms: ac.newRole({
    ...userAc.statements,
    // dashboard: ["view"],
  }),
} as const;
