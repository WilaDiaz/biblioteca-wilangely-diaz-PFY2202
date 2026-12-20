module.exports = {
  testEnvironment: "jsdom",
  testEnvironmentOptions: { customExportConditions: ["node", "node-addons"] },
  setupFiles: ["<rootDir>/tests/env.cjs"],
  testMatch: ["**/tests/*.test.jsx"],
  transformIgnorePatterns: [
    "node_modules/(?!(until-async|@bundled-es-modules)/)",
  ],
  collectCoverageFrom: ["src/*.{js,jsx}", "!src/main.jsx"],
  coverageThreshold: { global: { statements: 90, functions: 90, lines: 90 } },
};
