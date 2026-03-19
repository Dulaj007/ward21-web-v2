/**
 * Comments, reports and downloads are kept in a Firebase Realtime Database. Its web address
 * accepts plain requests, so the site does not need the large Firebase library.
 *
 * Without an address (for example on your computer) the site works, only the forms are hidden.
 */
const DATABASE = import.meta.env.VITE_FIREBASE_DATABASE_URL ?? "";
const TIMEOUT = 10_000;

export const hasDatabase = Boolean(DATABASE);

export function address(path, query = {}, database = DATABASE) {
  const url = new URL(database);
  url.pathname = `/${path}.json`;
  for (const [name, value] of Object.entries(query)) url.searchParams.set(name, JSON.stringify(value));
  return url.href;
}

/** Adds an entry. Throws if the database does not confirm it. */
export async function send(path, data) {
  const response = await fetch(address(path), {
    method: "POST",
    // The server fills in the time, clocks of visitors are often wrong
    body: JSON.stringify({ ...data, timestamp: { ".sv": "timestamp" } }),
    keepalive: true,
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!response.ok) throw new Error(`The database answered with ${response.status}`);
}

/** The newest comments first. */
export async function readComments(count = 40) {
  const response = await fetch(address("comments", { orderBy: "$key", limitToLast: count }), {
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!response.ok) throw new Error(`The database answered with ${response.status}`);
  return toComments(await response.json());
}

/** Only what is shown: older comments still have the email address of the author next to them. */
export function toComments(data) {
  return Object.entries(data ?? {})
    .filter(([, comment]) => comment?.name?.trim?.() && comment?.content?.trim?.())
    .map(([id, { name, content }]) => ({ id, name: name.trim().slice(0, 40), content: content.trim().slice(0, 300) }))
    .reverse();
}
