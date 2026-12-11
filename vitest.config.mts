import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    // lambda/build installs the Lambda's dependencies into lambda/node_modules.
    // The tests must use the root copies, or mocks of them don't apply to the
    // Lambda code.
    dedupe: ['aws-cloudformation-custom-resource', 'sshpk'],
  },
  test: {
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      // Count every source file, also the ones no test imports.
      include: ['lib/**/*.ts', 'lambda/**/*.ts'],
      // lib/types.ts is a symlink to lambda/types.ts.
      exclude: ['**/*.d.ts', 'lib/types.ts'],
      reporter: ['text', 'lcov'],
      thresholds: { 100: true },
    },
  },
});
