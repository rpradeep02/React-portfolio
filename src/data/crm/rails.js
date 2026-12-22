// Calls the crm-agent Rails API. Local development only (see index.js).
const API = "http://localhost:3000";

export const isLive = true;

// An answer Rails gave that was not a success. `status` is the HTTP status, or 0 when
// Rails could not be reached.
export class CrmError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const request = async (path, { method = "GET", body } = {}) => {
  let response;
  try {
    response = await fetch(`${API}${path}`, {
      method,
      // Sends the login cookie. Scripts on this page cannot read it.
      credentials: "include",
      headers: body ? { "Content-Type": "application/json" } : {},
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new CrmError(0, "The CRM backend is not answering. In crm-agent, run: ruby bin/dev");
  }

  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (response.ok) return data;

  const problems = data.errors && Object.values(data.errors).flat().join(". ");
  throw new CrmError(response.status, problems || data.error || "Something went wrong.");
};

export const listDemoUsers = () => request("/demo_users");

export const logIn = (userId) =>
  request("/session", { method: "POST", body: { user_id: userId } });

export const logOut = () => request("/session", { method: "DELETE" });

// The person who is logged in, or null.
export const getCurrentUser = () =>
  request("/session").catch((error) => {
    if (error.status === 401) return null;
    throw error;
  });

export const listDeals = () => request("/deals");

export const getDeal = (id) => request(`/deals/${encodeURIComponent(id)}`);

export const updateDeal = (id, changes) =>
  request(`/deals/${encodeURIComponent(id)}`, { method: "PATCH", body: { deal: changes } });
