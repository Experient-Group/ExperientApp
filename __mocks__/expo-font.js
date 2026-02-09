let mockLoaded = true;

export const useFonts = jest.fn(() => [mockLoaded]);

export const loadAsync = jest.fn(() => Promise.resolve());

// Test helpers
export const __setFontsLoaded = (loaded) => {
  mockLoaded = loaded;
};

export const __resetMocks = () => {
  mockLoaded = true;
  useFonts.mockClear();
  loadAsync.mockClear();
};
