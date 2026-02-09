const mockRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn(),
  canGoBack: jest.fn(() => false),
  setParams: jest.fn(),
};

let mockSegments = [];

export const useRouter = jest.fn(() => mockRouter);

export const useSegments = jest.fn(() => mockSegments);

export const Slot = ({ children }) => children || null;

export const Link = ({ children }) => children;

export const router = mockRouter;

// Test helpers
export const __setMockSegments = (segments) => {
  mockSegments = segments;
};

export const __resetMocks = () => {
  mockSegments = [];
  mockRouter.push.mockClear();
  mockRouter.replace.mockClear();
  mockRouter.back.mockClear();
  mockRouter.canGoBack.mockClear();
  mockRouter.setParams.mockClear();
};
