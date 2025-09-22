#!/usr/bin/env ts-node

import { Command } from 'commander';
import axios from 'axios';

const EVENT = {
  name: 'click',
  properties: {
    from_cli: true,
  },
};

const program = new Command();
const BASE_URL = 'http://localhost:3000/v1/events?projectId=';

program
  .command('send-event')
  .option('-p, --projectId <projectId>', 'Project ID')
  .option('-n, --number <number>', 'Requests per thread', (v) =>
    parseInt(v, 10),
  )
  .option(
    '-t, --threads <threads>',
    'Number of threads (concurrent workers)',
    (v) => parseInt(v, 10),
    1,
  )
  .option(
    '-d, --delay <delay>',
    'Delay between requests in ms (per thread)',
    (v) => parseInt(v, 10),
    0,
  )
  .option('-k, --apiKey <apiKey>', 'API Key')
  .option('-l, --log', 'Enable detailed request logs', false)
  .action(async (options) => {
    const url = BASE_URL + options.projectId;
    const perThread = options.number;
    const concurrency = options.threads;
    const totalRequests = perThread * concurrency;
    const delay = options.delay;
    const shouldLog = options.log;

    const start = Date.now();
    let completed = 0;
    let fulfilled = 0;

    const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

    async function sendRequest(reqId: number, threadId: number) {
      if (shouldLog)
        console.log(`🧵 Thread ${threadId} → sending request #${reqId + 1}`);
      try {
        await axios.post(url, EVENT, {
          headers: { 'x-api-key': options.apiKey },
        });
        fulfilled++;
        if (shouldLog)
          console.log(
            `✅ Thread ${threadId} → request #${reqId + 1} succeeded`,
          );
      } catch (err: any) {
        if (shouldLog)
          console.log(
            `❌ Thread ${threadId} → request #${reqId + 1} failed: ${err.message}`,
          );
      }
      completed++;
      if (delay > 0) {
        await sleep(delay);
      }
    }

    async function worker(threadId: number) {
      for (let i = 0; i < perThread; i++) {
        await sendRequest(i, threadId);
      }
    }

    await Promise.all(
      Array.from({ length: concurrency }, (_, idx) => worker(idx + 1)),
    );

    const end = Date.now();
    console.log(
      `\n🎯 Finished: ${fulfilled}/${totalRequests} events sent (threads=${concurrency}, per-thread=${perThread}, delay=${delay}ms). Took ${formatDuration(
        end - start,
      )} (${((end - start) / totalRequests).toFixed(2)} ms/req)`,
    );
  });

program.parse(process.argv);

function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(2)}s`;
  if (ms < 3600000) return `${(ms / 60000).toFixed(2)}m`;
  return `${(ms / 3600000).toFixed(2)}h`;
}
