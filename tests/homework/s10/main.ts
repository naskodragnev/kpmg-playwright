import { readRequests } from './files.ts';
import { validateAll } from './validation.ts';
import { buildReport } from './report.ts';
import { writeSummary } from './files.ts';
export {}

function main(): void {
  const raw = readRequests('tests/homework/s10/data/requests.json'); // Switch to broken-requests.json to see the error handling in action
  const { valid, invalid } = validateAll(raw);
  const report = buildReport(valid);
  console.log(`Report by category: \n${JSON.stringify(report)}`);
  writeSummary('out/summary.json', report);
  process.exitCode = invalid.length > 0 ? 1 : 0;
}

main();
