// The script that made this run. Kept as used, for the record: it is not supported, and `npm run matrix` cannot do this.
//
// It uses mweb-talkover's own server and walk (commit 6a91475) and only points the iOS part at a wired iPhone.
// Three things differ from the file that ran: private values (folders, the phone's id, the cable address) are now
// read from the settings below, it is laid out for reading, and the runner's log goes to `<output folder>/runner.log`.
// This version has not been run on a phone.
//
//   TALKOVER_DIR   a checkout of mweb-talkover
//   PHONE_UDID     the iPhone (see: xcrun devicectl list devices)
//   CABLE_ADDRESS  this Mac's private IPv6 address on the USB cable, so nothing is served on Wi-Fi
//   RUNNER_DIR     Xcode's build folder of the helper app, built and signed for the phone
//   XCTESTRUN      the .xctestrun file in it
//
//   node phone-walk.mjs <output folder> <repeats> <page>...
//
// It writes `<page>.<n>.json`. For `raw/`, the files were renamed to `<page>.run<n>.json` and given `page`, `run` and
// `started`; the speech was not touched.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const setting = (name) => process.env[name] ?? (() => { throw new Error(`set ${name} (see the top of this file)`); })();
const TALKOVER = path.resolve(setting('TALKOVER_DIR'));
const UDID = setting('PHONE_UDID');
const HOST = setting('CABLE_ADDRESS');
const RUNNER_DIR = path.resolve(setting('RUNNER_DIR'));
const XCTESTRUN = path.resolve(setting('XCTESTRUN'));
const PAGES = fileURLToPath(new URL('../../fixtures', import.meta.url));

const talkover = (file) => import(pathToFileURL(path.join(TALKOVER, 'src', file)).href);
const { IOSBackend } = await talkover('ios/backend.js');
const { Bridge } = await talkover('ios/bridge.js');
const { createServer } = await talkover('server.js');
const { ATDriverClient } = await talkover('client.js');
const { walkPage, stepText } = await talkover('tools/walk.js');

const [outDir, repeats, ...pages] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });

// One web server for the pages and for the bridge to the helper app, on the cable's address only.
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2',
};
let backend;
const web = http.createServer((req, res) => {
  if (backend?.handleHttp(req, res)) return;
  const file = path.join(PAGES, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(PAGES + '/')) return res.writeHead(403).end();
  fs.readFile(file, (err, body) => (err
    ? res.writeHead(404).end()
    : res.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(body)));
});
await new Promise((resolve, reject) => { web.once('error', reject); web.listen(0, HOST, resolve); });
const PORT = web.address().port;

class Phone extends IOSBackend {
  // Filled in by hand; Xcode's test report shows the same.
  async capabilities() {
    return {
      atName: 'VoiceOver', atVersion: '27.2.1', platformName: 'ios', 'talkover:platformVersion': '27.2.1',
      'talkover:browser': 'Safari', 'talkover:device': 'iPhone 16e (real phone)',
    };
  }

  async start() {
    const bridge = this.bridge = new Bridge((speech) => this.say(speech));
    const log = fs.createWriteStream(path.join(outDir, 'runner.log'));
    const runner = this.runner = spawn('xcodebuild', [
      'test-without-building', '-xctestrun', XCTESTRUN, '-destination', `id=${UDID}`, '-derivedDataPath', RUNNER_DIR,
      '-only-testing:TalkoverUITests/TalkoverTests/testBridge',
    ], {
      env: { ...process.env, TEST_RUNNER_TALKOVER_BRIDGE: `http://[${HOST}]:${PORT}${bridge.path}` },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    runner.stdout.pipe(log);
    runner.stderr.pipe(log);
    this.runnerGone = new Promise((resolve) => runner.on('exit', (code) => {
      bridge.close(`runner stopped (exit ${code})`);
      resolve();
    }));
    await bridge.send('hello', {}, 90000);
  }
}

backend = new Phone({ udid: UDID, log: console.log });
const server = await createServer({ backend, port: 0 });
const stop = async () => { await server.shutdown(); web.closeAllConnections(); web.close(); };
process.on('SIGINT', () => stop().then(() => process.exit(130)));
process.on('SIGTERM', () => stop().then(() => process.exit(143)));

const at = await ATDriverClient.connect(`ws://127.0.0.1:${server.address().port}/session`);
try {
  const caps = await at.newSession();
  for (const page of pages) {
    for (let n = 1; n <= +repeats; n++) {
      const walk = await walkPage(at, `http://[${HOST}]:${PORT}/${page}.html`, { end: /Fixture end/i });
      const file = path.join(outDir, `${page.replaceAll('/', '_')}.${n}.json`);
      fs.writeFileSync(file, JSON.stringify({ caps, ...walk, at: new Date().toISOString() }, null, 1));
      console.log(`== ${page} #${n} ${walk.ended}`);
      if (n === 1) walk.steps.forEach((step, i) => console.log(i, stepText(step)));
    }
  }
} catch (err) {
  console.log('ERROR', err.message);
  process.exitCode = 1;
} finally {
  at.close();
  await stop();
}
