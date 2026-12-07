// Record the screen while the screen reader walks a page, and save what it said with timings.
// Start a talkover server first. Then:
// usage: node scripts/record-clip.mjs <android|ios> <url> <out-base> "<title>" [ios-udid]
// Writes <out-base>.raw.mp4 and <out-base>.captions.json (for caption-video.swift).
import { spawn, execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs/promises';
import { ATDriverClient } from 'mweb-talkover/client';

const run = promisify(execFile);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const END = /\b(Fixture|Pilot) end\b|^No next focusable item$/m;
const MAX_STEPS = 25;
const MIN_STEP_MS = 1600;

const [platform, url, outBase, title, udid] = process.argv.slice(2);
if (!['android', 'ios'].includes(platform) || !url || !outBase || !title || (platform === 'ios' && !udid)) {
  console.error('usage: node scripts/record-clip.mjs <android|ios> <url> <out-base> "<title>" [ios-udid]');
  process.exit(2);
}

// Each recorder starts, and later stops and leaves the video at <out-base>.raw.mp4.
const recorders = {
  async android(file) {
    const device = '/sdcard/talkover-clip.mp4';
    const proc = spawn('adb', ['shell', 'screenrecord', '--bit-rate', '2000000', '--size', '720x1600', device], { stdio: 'ignore' });
    await sleep(800); // screenrecord needs a moment before the first frame
    return async () => {
      await run('adb', ['shell', 'pkill', '-INT', 'screenrecord']);
      await new Promise((r) => proc.once('exit', r));
      await sleep(500);
      await run('adb', ['pull', device, file]);
      await run('adb', ['shell', 'rm', device]);
    };
  },
  async ios(file) {
    const proc = spawn('xcrun', ['simctl', 'io', udid, 'recordVideo', '--codec=h264', '--force', file], { stdio: ['ignore', 'ignore', 'pipe'] });
    await new Promise((resolve, reject) => {
      proc.stderr.on('data', (d) => /Recording started/i.test(d) && resolve());
      proc.once('exit', (code) => reject(new Error(`recordVideo exited (${code})`)));
    });
    return async () => {
      proc.kill('SIGINT');
      await new Promise((r) => proc.once('exit', r));
    };
  },
};

const at = await ATDriverClient.connect();
let heard = [];
at.on('output', ({ data, hint }) => heard.push(hint ? `(hint) ${data}` : data));
try {
  await at.newSession();
  await at.navigate(url.replace(/[^/]*$/, `index.html?warmup=${Date.now()}`)); // absorbs leftover notifications
  await at.navigate(`${url}${url.includes('?') ? '&' : '?'}clip=${Date.now()}`); // fresh copy, not cached
  await sleep(1000);
  heard = [];

  const stop = await recorders[platform](`${outBase}.raw.mp4`);
  const t0 = Date.now();
  await sleep(1200); // show the page before the first move
  const captions = [];
  for (let i = 1; i <= MAX_STEPS; i++) {
    const start = (Date.now() - t0) / 1000;
    await at.next();
    const text = heard.join(' · ') || '(nothing)';
    heard = [];
    captions.push({ start, text });
    console.log(`next ${String(i).padStart(2)} ${text}`);
    if (END.test(text.replaceAll(' · ', '\n'))) break;
    // Hold each step long enough to read (VoiceOver moves in ~0.5 s, TalkBack in ~1.6 s).
    const held = Date.now() - t0 - start * 1000;
    if (held < MIN_STEP_MS) await sleep(MIN_STEP_MS - held);
  }
  await sleep(1500);
  const end = (Date.now() - t0) / 1000;
  captions.forEach((c, i) => (c.end = captions[i + 1]?.start ?? end));
  await stop();
  await fs.writeFile(`${outBase}.captions.json`, JSON.stringify({ title, captions }, null, 2));
} finally {
  at.close();
}
