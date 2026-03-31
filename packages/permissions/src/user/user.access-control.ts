import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements } from "better-auth/plugins/admin/access";

/**
 * 🔒 User Access Control
 *
 * Access control is created using statements. It provides a way to create roles and authorize requests based on the defined statements.
 *
 * This is what gives us types.
 */
// export const ac = createAccessControl({
//   ...defaultStatements,
//   dashboard: ["view"],
// } as const);
export const ac = createAccessControl(defaultStatements);
