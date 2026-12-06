import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { join } from 'node:path';

const SOURCE_URL = new URL('./index.html', import.meta.url);
const HOST = '127.0.0.1';

function sendJson(res: ServerResponse, status: number, payload: Record<string, unknown>): void {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
}

async function main(): Promise<void> {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  const html = await readFile(SOURCE_URL);

  if (outputDir) {
    await mkdir(outputDir, { recursive: true });
    const destination = join(outputDir, 'index.html');
    await writeFile(destination, html);
    await chmod(destination, 0o644);
    console.log('wrote index.html');
    process.exit(0);
  }

  const port = Number(process.env.PORT || 3000);

  const server = createServer((req: IncomingMessage, res: ServerResponse) => {
    const requestUrl = new URL(req.url ?? '/', `http://${HOST}:${port}`);

    if (requestUrl.pathname === '/') {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Length': html.byteLength
      });
      res.end(html);
      return;
    }

    if (requestUrl.pathname === '/healthz') {
      sendJson(res, 200, { ok: true });
      return;
    }

    sendJson(res, 404, { error: 'Not Found' });
  });

  server.listen(port, HOST, () => {
    console.log(`Listening on http://${HOST}:${port}`);
  });
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
