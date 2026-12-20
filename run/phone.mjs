// Shared by the run scripts: command-line checks, and one phone with a screen reader that can open the fixture pages.
// This is the only file that starts servers. Everything phone-related comes from mweb-talkover.
// Paths and run names live in runs.mjs.
import { ATDriverClient } from 'mweb-talkover/client';
import { startServer, servePages, hostFor, COMPLETE } from 'mweb-talkover/tools';
import { allPages, END_MARKER } from '../catalog/index.mjs';
import { FIXTURES_DIR, READERS, RUN_NAME } from './runs.mjs';

export { COMPLETE };
/** A walk stops at the first announcement that contains the end marker (escaped: it is plain text). */
export const END = new RegExp(END_MARKER.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

export const deviceOptions = {
  serial: { type: 'string' },  // Android emulator, if not emulator-5554
  udid: { type: 'string' },    // iOS Simulator, if more than one is booted
  date: { type: 'string' },    // run folder, YYYY-MM-DD[-label] (default: today)
};

/** Print the usage line and exit 2 (bad command line). */
export function usageError(usage, message) {
  if (message) console.error(message);
  console.error(usage);
  process.exit(2);
}

/** parseArgs that prints the usage line instead of a stack trace on an unknown option. */
export function parseCommandLine(parseArgs, options, usage) {
  try {
    return parseArgs({ allowPositionals: true, options });
  } catch (err) {
    return usageError(usage, err.message);
  }
}

export function checkPlatform(platform, usage) {
  return READERS[platform] ? platform : usageError(usage);
}

/** Check a --date / run argument, so a bad name fails before the phone starts. */
export function checkRun(run, usage) {
  return run === undefined || RUN_NAME.test(run) ? run : usageError(usage, `"${run}" is not a run name (YYYY-MM-DD, optionally -label)`);
}

/** A whole number from 1 to max. */
export function checkCount(value, name, usage, max = 20) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= max ? n : usageError(usage, `--${name} must be a whole number from 1 to ${max}`);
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
  const exitCodes = { SIGINT: 130, SIGTERM: 143 };
  for (const signal of Object.keys(exitCodes)) process.once(signal, async () => { await close(); process.exit(exitCodes[signal]); });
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
    if (process.env.DEBUG) console.error(err.stack);
    process.exitCode = 1;
  } finally {
    await close();
  }
}
