// The only place the CRM page gets its data from.
//
//   npm run dev     ->  rails.js, the crm-agent API on this machine
//   npm run build   ->  recordings.js, which never calls a backend
//
// Vite replaces import.meta.env.DEV while building and drops the branch that cannot run,
// so the built site does not contain rails.js or its address at all.
export const loadCrmData = () =>
  import.meta.env.DEV ? import("./rails") : import("./recordings");
