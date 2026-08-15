/* EasyOps production bridge: loads shared server data before the legacy UI starts. */
(() => {
  const nativeSet = localStorage.setItem.bind(localStorage);
  const nativeRemove = localStorage.removeItem.bind(localStorage);
  const staffKey = "easyops-staff-v1";
  const cleanupKey = "easyops-cleaned-test-data-20260808";
  const serverUsersKey = "easyops-server-users-hydrated-v1";
  const pending = new Map();
  let syncing = false;

  function request(method, url, body) {
    const xhr = new XMLHttpRequest();
    xhr.open(method, url, false);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(body === undefined ? null : JSON.stringify(body));
    if (xhr.status < 200 || xhr.status >= 300) throw new Error(xhr.responseText || `Request failed (${xhr.status})`);
    return xhr.responseText ? JSON.parse(xhr.responseText) : null;
  }

  function hydrate() {
    try {
      const me = request("GET", "/api/auth/me");
      const users = request("GET", "/api/users");
      const state = request("GET", "/api/state");
      syncing = true;
      Object.entries(state).forEach(([key, entry]) => nativeSet(key, JSON.stringify(entry.value)));
      nativeSet(staffKey, JSON.stringify(users));
      sessionStorage.setItem(serverUsersKey, "1");
      nativeSet(cleanupKey, "done");
      sessionStorage.setItem("showroom-order-desk-session", me.id);
      syncing = false;
      return true;
    } catch (_) {
      syncing = false;
      sessionStorage.removeItem("showroom-order-desk-session");
      nativeRemove(staffKey);
      sessionStorage.removeItem(serverUsersKey);
      return false;
    }
  }

  async function saveState(key, rawValue) {
    try {
      const value = JSON.parse(rawValue);
      if (key === staffKey) {
        const response = await fetch("/api/users/sync", {method: "PUT", headers: {"Content-Type": "application/json"}, body: JSON.stringify({users: value})});
        if (!response.ok) throw new Error((await response.json()).detail || "Unable to save users");
        const safeUsers = await response.json();
        syncing = true; nativeSet(staffKey, JSON.stringify(safeUsers)); syncing = false;
      } else if (key.startsWith("easyops-") || key.startsWith("showroom-")) {
        await fetch(`/api/state/${encodeURIComponent(key)}`, {method: "PUT", headers: {"Content-Type": "application/json"}, body: JSON.stringify({value})});
      }
    } catch (error) {
      console.error("EasyOps server save failed", error);
      window.dispatchEvent(new CustomEvent("easyops-save-error", {detail: error.message}));
    }
  }

  localStorage.setItem = function (key, value) {
    nativeSet(key, value);
    if (syncing || key === cleanupKey || key.startsWith("easyops-browser-") || key.startsWith("easyops-celebrated-")) return;
    clearTimeout(pending.get(key));
    pending.set(key, setTimeout(() => saveState(key, value), 150));
  };

  window.EasyOpsServer = {
    hydrate,
    setStaffCache(users) {
      syncing = true;
      nativeSet(staffKey, JSON.stringify(users));
      sessionStorage.setItem(serverUsersKey, "1");
      syncing = false;
    },
    async saveUsers(users) {
      // Legacy bulk-save kept for backward compatibility. New user management
      // operations use dedicated CRUD methods below, so an existing user
      // without a plaintext password can never block a new-user creation.
      const response = await fetch("/api/users/sync", {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({users})
      });
      if (!response.ok) {
        let message = "Unable to save users";
        try {
          const payload = await response.json();
          message = payload.detail || message;
        } catch (_) {}
        throw new Error(message);
      }
      const safeUsers = await response.json();
      syncing = true;
      nativeSet(staffKey, JSON.stringify(safeUsers));
      syncing = false;
      return safeUsers;
    },
    async createUser(user) {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(user)
      });
      if (!response.ok) {
        let message = "Unable to create user";
        try {
          const payload = await response.json();
          message = payload.detail || message;
        } catch (_) {}
        throw new Error(message);
      }
      return await response.json();
    },
    async updateUser(staffId, patch) {
      const response = await fetch(`/api/users/${encodeURIComponent(staffId)}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(patch)
      });
      if (!response.ok) {
        let message = "Unable to update user";
        try {
          const payload = await response.json();
          message = payload.detail || message;
        } catch (_) {}
        throw new Error(message);
      }
      return await response.json();
    },
    async resetUserPassword(staffId, newPassword) {
      const response = await fetch(`/api/users/${encodeURIComponent(staffId)}/password`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({new_password: newPassword})
      });
      if (!response.ok) {
        let message = "Unable to reset password";
        try {
          const payload = await response.json();
          message = payload.detail || message;
        } catch (_) {}
        throw new Error(message);
      }
      return await response.json();
    },
    async deleteUser(staffId) {
      const response = await fetch(`/api/users/${encodeURIComponent(staffId)}`, {
        method: "DELETE"
      });
      if (!response.ok) {
        let message = "Unable to delete user";
        try {
          const payload = await response.json();
          message = payload.detail || message;
        } catch (_) {}
        throw new Error(message);
      }
      return await response.json();
    },
    hydrate,
    async login(staffId, password) {
      const response = await fetch("/api/auth/login", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({staff_id: staffId, password})});
      if (!response.ok) throw new Error((await response.json()).detail || "Login failed");
      hydrate();
      return (await response.json()).user;
    },
    async logout() { await fetch("/api/auth/logout", {method: "POST"}); },
    async changePassword(currentPassword, newPassword) {
      const response = await fetch("/api/auth/change-password", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({current_password: currentPassword, new_password: newPassword})});
      if (!response.ok) throw new Error((await response.json()).detail || "Password update failed");
    }
  };

  hydrate();
})();

