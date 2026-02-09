import '@testing-library/jest-native/extend-expect';

// Mock react-native-reanimated
jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

// Silence console.log in tests (keep warnings and errors)
jest.spyOn(console, 'log').mockImplementation(() => {});

// Mock timers for faster tests
jest.useFakeTimers();
