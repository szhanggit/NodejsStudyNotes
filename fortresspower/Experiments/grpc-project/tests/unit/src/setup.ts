// Jest setup file
// This file runs before each test suite

// Set up console for tests
global.console = console;

// Configure global test timeout (30 seconds)
jest.setTimeout(30000);

// Optionally set environment variables for testing
if (!process.env.GRPC_SERVER_ADDRESS) {
  process.env.GRPC_SERVER_ADDRESS = 'localhost:50058';
}

// Global test hooks
beforeAll(() => {
  console.log('Running all tests...');
});

afterAll(() => {
  console.log('All tests completed');
});