import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter';

export default class RetriesReporter implements Reporter {
  onTestEnd(test: TestCase, result: TestResult) {
    console.log(`${test.title}: result.retry=${result.retry} status=${result.status} test.retries=${test.retries}`);
  }
}
