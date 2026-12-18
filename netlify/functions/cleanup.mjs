import { getStore } from "@netlify/blobs";

/*
 * Daily tidy-up: delete any letter whose 30-day window has passed.
 * Reads also check expiry themselves, so this is just housekeeping.
 */

const STORE_NAME = "tuneletter-letters";

export default async () => {
  const store = getStore(STORE_NAME);
  const now = Date.now();
  let scanned = 0;
  let removed = 0;

  for await (const page of store.list({ paginate: true })) {
    for (const blob of page.blobs || []) {
      scanned++;
      try {
        const meta = await store.getMetadata(blob.key);
        const expiresAt = meta && meta.metadata ? Number(meta.metadata.expiresAt) : NaN;
        if (!Number.isFinite(expiresAt) || expiresAt <= now) {
          await store.delete(blob.key);
          removed++;
        }
      } catch (error) {
        console.error(`cleanup: could not inspect ${blob.key}`, error);
      }
    }
  }

  console.log(`cleanup: scanned ${scanned} letters, removed ${removed}`);
  return new Response("ok");
};

export const config = {
  schedule: "0 3 * * *"
};
