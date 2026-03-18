import { test as base, expect } from "@playwright/test";

// Extend the base test with custom fixtures
export const test = base.extend({
  // Add custom fixtures here as needed
});

export { expect };
