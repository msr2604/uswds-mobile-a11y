// Shared by the run scripts: paths, and one phone with a screen reader that can open the fixture pages.
// This is the only file that starts servers. Everything phone-related comes from mweb-talkover.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ATDriverClient } from 'mweb-talkover/client';
import { startServer, servePages, hostFor } from 'mweb-talkover/tools';
import { allPages, END_MARKER } from '../catalog/index.mjs';

export const FIXTURES_DIR = fileURLToPath(new URL('../fixtures/', import.meta.url));
export const RESULTS_DIR = fileURLToPath(new URL('../results/', import.meta.url));
export const READERS = { android: 'talkback', ios: 'voiceover' };
export const END = new RegExp(END_MARKER);

export const deviceOptions = {
  serial: { type: 'string' },  // Android emulator, if not emulator-5554
  udid: { type: 'string' },    // iOS Simulator, if more than one is booted
  date: { type: 'string' },    // results folder (default: today)
};

export const today = () => new Date().toLocaleDateString('sv'); // YYYY-MM-DD, local time

/** The results folder for a run: results/<date>/. */
export const runDir = (date = today()) => path.join(RESULTS_DIR, date);

/** The newest results/<date>/ folder that exists. */
export async function latestRun() {
  const dates = (await fs.readdir(RESULTS_DIR)).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
  if (!dates.length) throw new Error('no results yet: run "npm run matrix -- android" first');
  return dates.at(-1);
}

export function checkPlatform(platform, usage) {
  if (READERS[platform]) return platform;
  console.error(usage);
  process.exit(2);
}

/** Check page names against the catalog, so a typo fails before the phone starts. */
export function checkPages(names) {
  const known = allPages();
  const unknown = names.filter((n) => !known.includes(n));
  if (unknown.length) {
    console.error(`unknown page(s): ${unknown.join(', ')}\nknown pages: ${known.join(', ')}`);
    process.exit(2);
  }
  return names;
}

/**
 * Serve fixtures/, start the screen reader's server, run `fn`, and always clean up (also on Ctrl-C).
 * @param {'android' | 'ios'} platform
 * @param {{ serial?: string, udid?: string }} device
 * @param {(phone: { connect: () => Promise<ATDriverClient>, url: (page: string) => string }) => Promise<void>} fn
 */
export async function withPhone(platform, device, fn) {
  const log = (msg) => console.error(`[talkover] ${msg}`);
  const cleanup = [];
  const close = async () => { for (const stop of cleanup.splice(0).reverse()) await stop(); };
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, async () => { await close(); process.exit(130); });
  try {
    const pages = await servePages(FIXTURES_DIR);
    cleanup.push(pages.close);
    const server = await startServer({ platform, serial: device.serial, udid: device.udid, log });
    cleanup.push(server.stop);
    await fn({
      connect: () => ATDriverClient.connect(server.endpoint),
      url: (page) => `http://${hostFor(platform)}:${pages.port}/${page}.html`,
    });
  } catch (err) {
    console.error(`failed: ${err.message}`);
    process.exitCode = 1;
  } finally {
    await close();
  }
}
