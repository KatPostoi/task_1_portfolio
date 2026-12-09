import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { promisify } from 'node:util';
import { expect, test } from '@playwright/test';

const execute = promisify(execFile);

test('healthcheck accepts successful responses and rejects redirects/errors', async () => {
  let status = 200;
  const server = createServer((_request, response) => {
    response.writeHead(status);
    response.end();
  });
  await new Promise<void>((resolve) => server.listen(0, 'localhost', resolve));

  try {
    const address = server.address();
    if (!address || typeof address === 'string') throw new Error('Missing healthcheck test port');
    for (status of [200, 204, 302, 404, 500]) {
      const code = await execute(process.execPath, ['healthcheck.js'], {
        env: { ...process.env, VITE_DEV_SERVER_PORT: String(address.port) },
      }).then(() => 0, (error: { code: number }) => error.code);
      expect(code).toBe(status < 300 ? 0 : 1);
    }
  } finally {
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});
