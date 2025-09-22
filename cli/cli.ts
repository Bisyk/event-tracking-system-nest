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
  .option('-n, --number <number>', 'Number of requests', parseInt)
  .option('-k, --apiKey <apiKey>', 'API Key')
  .action(async (options) => {
    try {
      const url = BASE_URL + options.projectId;
      const reqs: Promise<any>[] = [];

      const start = Date.now();

      for (let i = 0; i < options.number; i++) {
        reqs.push(
          axios.post(url, EVENT, {
            headers: {
              'x-api-key': options.apiKey,
            },
          }),
        );
      }

      const res = await Promise.allSettled(reqs);

      const end = Date.now();

      const fulfilledReqs = res.reduce((acc, i) => {
        return i.status === 'fulfilled' ? acc + 1 : acc;
      }, 0);

      console.log(
        `✅ Sent ${fulfilledReqs}/${options.number} events. It took ${formatDuration(end - start)}`,
      );
    } catch (err: any) {
      console.error(err.response?.data || err.message);
    }
  });

program.parse(process.argv);

function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(2)}s`;
  if (ms < 3600000) return `${(ms / 60000).toFixed(2)}m`;
  return `${(ms / 3600000).toFixed(2)}h`;
}
