import { useState } from "react";
import Header from "../componenets/header";

type UserRole = "Admin" | "Cashier";

interface StaffUser {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  active: boolean;
}

const INITIAL_USERS: StaffUser[] = [
  {
    id: "u1",
    name: "Ibrahim Rehman",
    username: "ibrahim.admin",
    role: "Admin",
    active: true,
  },
  {
    id: "u2",
    name: "Zoya Khan",
    username: "zoya.cashier",
    role: "Cashier",
    active: true,
  },
  {
    id: "u3",
    name: "Bilal Ansari",
    username: "bilal.cashier",
    role: "Cashier",
    active: false,
  },
];

 const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<StaffUser[]>(INITIAL_USERS);
  const [isAddOpen, setIsAddOpen] = useState<boolean>(false);
  const [editingUser, setEditingUser] = useState<StaffUser | null>(null);

  // Add User Modal state
  const [newName, setNewName] = useState<string>("");
  const [newUsername, setNewUsername] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [newRole, setNewRole] = useState<UserRole>("Cashier");

  // Confirmation Modal state for Deactivate / Reset Password
  const [confirmAction, setConfirmAction] = useState<{
    type: "deactivate" | "reset";
    user: StaffUser;
  } | null>(null);

  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout((window as unknown as { __userToast?: number }).__userToast);
    (window as unknown as { __userToast?: number }).__userToast = window.setTimeout(
      () => setToast(null),
      2600
    );
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newUsername.trim() || !newPassword.trim()) return;
    const created: StaffUser = {
      id: `u-${Date.now()}`,
      name: newName.trim(),
      username: newUsername.trim(),
      role: newRole,
      active: true,
    };
    setUsers((prev) => [...prev, created]);
    setNewName("");
    setNewUsername("");
    setNewPassword("");
    setShowPassword(false);
    setNewRole("Cashier");
    setIsAddOpen(false);
    showToast("User added.");
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === editingUser.id ? editingUser : u))
    );
    setEditingUser(null);
    showToast("User updated.");
  };

  const handleConfirmAction = () => {
    if (!confirmAction) return;
    if (confirmAction.type === "deactivate") {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === confirmAction.user.id ? { ...u, active: !u.active } : u
        )
      );
      showToast(
        confirmAction.user.active ? "User deactivated." : "User activated."
      );
    } else {
      showToast(`Password reset for ${confirmAction.user.username}.`);
    }
    setConfirmAction(null);
  };

  return (
    <div
      className="min-h-screen bg-[#F7F1E1] text-[#17201B] p-4 sm:p-6 lg:p-8"
      style={{ fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif", fontSize: "14px" }}
    >

        {/* Header section for al componenets  */}
        <Header/>
        {/* ========== */}
      <div className="max-w-7xl mx-auto my-20 space-y-6">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1
            className="text-2xl sm:text-[28px] font-normal text-[#17201B]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Users
          </h1>
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="min-h-[44px] px-5 py-2.5 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold transition-colors cursor-pointer"
          >
            Add User
          </button>
        </div>

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="bg-[#0F3D2E] text-[#F7F1E1] px-4 py-3 rounded-[10px] text-[13px] font-medium"
          >
            {toast}
          </div>
        )}

        {/* Permission Note Card (4% Brass Tint) */}
        <div className="bg-[#C8932F]/[0.04] border border-[#E3DCC6] rounded-[10px] px-5 py-4 text-[13px] text-[#17201B]">
          Cashiers can only bill and view sales history.
        </div>

        {/* Users Table Card */}
        <section
          aria-label="Staff users"
          className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-5 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
        >
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[#0F3D2E] text-[#F7F1E1] text-left">
                  <th className="py-3 px-4 font-semibold rounded-tl-[8px]">Name</th>
                  <th className="py-3 px-4 font-semibold">Username</th>
                  <th className="py-3 px-4 font-semibold">Role</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right rounded-tr-[8px]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-[#E3DCC6] hover:bg-[#C8932F]/[0.05]"
                  >
                    <td className="py-3.5 px-4 font-medium text-[#17201B]">
                      {user.name}
                    </td>
                    <td className="py-3.5 px-4 text-[#17201B]/80">{user.username}</td>
                    <td className="py-3.5 px-4">
                      {user.role === "Admin" ? (
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-[#0F3D2E] text-[#F7F1E1]">
                          Admin
                        </span>
                      ) : (
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-[#FFFFFF] text-[#17201B] border border-[#E3DCC6]">
                          Cashier
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      {user.active ? (
                        <span className="inline-flex items-center gap-1.5 text-[13px] text-[#17201B]">
                          <span className="w-2 h-2 rounded-full bg-[#17543F]" />
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[13px] text-[#17201B]/60">
                          <span className="w-2 h-2 rounded-full bg-[#E3DCC6]" />
                          Deactivated
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingUser({ ...user })}
                          aria-label={`Edit ${user.name}`}
                          title="Edit user"
                          className="min-h-[36px] px-2.5 py-1 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] hover:bg-[#F7F1E1] text-[#17201B] inline-flex items-center gap-1 text-[12px] cursor-pointer"
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                          >
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                          </svg>
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setConfirmAction({ type: "reset", user })
                          }
                          aria-label={`Reset password for ${user.name}`}
                          title="Reset password"
                          className="min-h-[36px] px-2.5 py-1 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] hover:bg-[#F7F1E1] text-[#17201B] inline-flex items-center gap-1 text-[12px] cursor-pointer"
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                          >
                            <circle cx="7.5" cy="15.5" r="5.5" />
                            <path d="m21 2-9.6 9.6" />
                            <path d="m15.5 7.5 3 3L22 7l-3-3" />
                          </svg>
                          <span>Reset</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setConfirmAction({ type: "deactivate", user })
                          }
                          aria-label={
                            user.active
                              ? `Deactivate ${user.name}`
                              : `Activate ${user.name}`
                          }
                          title={user.active ? "Deactivate user" : "Activate user"}
                          className="min-h-[36px] px-2.5 py-1 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] hover:bg-[#F7F1E1] text-[#17201B] inline-flex items-center gap-1 text-[12px] cursor-pointer"
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                          >
                            <rect x="2" y="6" width="20" height="12" rx="6" />
                            <circle
                              cx={user.active ? "16" : "8"}
                              cy="12"
                              r="3.5"
                            />
                          </svg>
                          <span>{user.active ? "Deactivate" : "Activate"}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Add User Modal */}
      {isAddOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Add User"
          className="fixed inset-0 z-50 bg-[#17201B]/45 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-lg">
            <h2
              className="text-xl text-[#17201B] mb-5"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Add User
            </h2>

            <form onSubmit={handleCreateUser} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Full name"
                  className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="e.g. farah.cashier"
                  className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Set initial password"
                    className="w-full min-h-[44px] px-3 py-2 pr-11 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#17201B]/65 hover:text-[#17201B] cursor-pointer"
                  >
                    {showPassword ? (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-2">
                  Role
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(
                    [
                      { role: "Admin", subtitle: "Admin — full access" },
                      { role: "Cashier", subtitle: "Cashier — billing only" },
                    ] as const
                  ).map((opt) => {
                    const selected = newRole === opt.role;
                    return (
                      <button
                        key={opt.role}
                        type="button"
                        onClick={() => setNewRole(opt.role)}
                        className={`p-3 rounded-[8px] text-left border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          selected
                            ? "border-[#0F3D2E] bg-[#F7F1E1]/60"
                            : "border-[#E3DCC6] bg-[#FFFFFF]"
                        }`}
                      >
                        <span className="text-[13px] font-medium text-[#17201B]">
                          {opt.subtitle}
                        </span>
                        {selected && (
                          <span className="w-5 h-5 rounded-full bg-[#C8932F] text-[#FFFFFF] text-[11px] font-bold inline-flex items-center justify-center shrink-0">
                            ✓
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="min-h-[44px] px-4 py-2 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] text-[#17201B] text-[14px] font-medium hover:bg-[#F7F1E1] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold cursor-pointer"
                >
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editingUser && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit User"
          className="fixed inset-0 z-50 bg-[#17201B]/45 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-lg">
            <h2
              className="text-xl text-[#17201B] mb-5"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Edit User
            </h2>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={editingUser.name}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, name: e.target.value })
                  }
                  className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
                  Role
                </label>
                <select
                  value={editingUser.role}
                  onChange={(e) =>
                    setEditingUser({
                      ...editingUser,
                      role: e.target.value as UserRole,
                    })
                  }
                  className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
                >
                  <option value="Admin">Admin</option>
                  <option value="Cashier">Cashier</option>
                </select>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="min-h-[44px] px-4 py-2 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] text-[#17201B] text-[14px] font-medium hover:bg-[#F7F1E1] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Sand-Bordered Confirmation Modal */}
      {confirmAction && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#17201B]/45 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-lg">
            <h2
              className="text-lg text-[#17201B] mb-2"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {confirmAction.type === "deactivate"
                ? confirmAction.user.active
                  ? "Deactivate this user?"
                  : "Activate this user?"
                : "Reset user password?"}
            </h2>
            <p className="text-[13px] text-[#17201B]/75 mb-6">
              {confirmAction.type === "deactivate"
                ? `${confirmAction.user.name} (${confirmAction.user.username}) status will be updated.`
                : `Send a password reset to ${confirmAction.user.name} (${confirmAction.user.username}).`}
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="min-h-[44px] px-4 py-2 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] text-[#17201B] text-[14px] font-medium hover:bg-[#F7F1E1] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAction}
                className={`min-h-[44px] px-5 py-2 rounded-[8px] text-[#F7F1E1] text-[14px] font-bold cursor-pointer ${
                  confirmAction.type === "deactivate" && confirmAction.user.active
                    ? "bg-[#A4442E]"
                    : "bg-[#0F3D2E] hover:bg-[#17543F]"
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersPage;