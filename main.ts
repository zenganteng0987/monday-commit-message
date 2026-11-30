import { mkdirSync, writeFileSync } from 'node:fs';

const message = "fix: the cron job I disabled on Friday ran at 6 AM anyway and deleted the cache before my coffee kicked in";

if (message.length === 0 || message.length > 200) {
  console.error(`Invalid entry: message must be 1-200 characters, got ${message.length}`);
  process.exit(1);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', message);
