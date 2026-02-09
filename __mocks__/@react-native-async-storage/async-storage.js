const mockStorage = {};

const AsyncStorage = {
  setItem: jest.fn((key, value) => {
    mockStorage[key] = value;
    return Promise.resolve();
  }),
  getItem: jest.fn((key) => {
    return Promise.resolve(mockStorage[key] || null);
  }),
  removeItem: jest.fn((key) => {
    delete mockStorage[key];
    return Promise.resolve();
  }),
  multiGet: jest.fn((keys) => {
    const result = keys.map((key) => [key, mockStorage[key] || null]);
    return Promise.resolve(result);
  }),
  multiSet: jest.fn((keyValuePairs) => {
    keyValuePairs.forEach(([key, value]) => {
      mockStorage[key] = value;
    });
    return Promise.resolve();
  }),
  multiRemove: jest.fn((keys) => {
    keys.forEach((key) => {
      delete mockStorage[key];
    });
    return Promise.resolve();
  }),
  clear: jest.fn(() => {
    Object.keys(mockStorage).forEach((key) => {
      delete mockStorage[key];
    });
    return Promise.resolve();
  }),
  getAllKeys: jest.fn(() => {
    return Promise.resolve(Object.keys(mockStorage));
  }),
  __resetMockStorage: () => {
    Object.keys(mockStorage).forEach((key) => {
      delete mockStorage[key];
    });
    AsyncStorage.setItem.mockClear();
    AsyncStorage.getItem.mockClear();
    AsyncStorage.removeItem.mockClear();
    AsyncStorage.multiGet.mockClear();
    AsyncStorage.multiSet.mockClear();
    AsyncStorage.multiRemove.mockClear();
    AsyncStorage.clear.mockClear();
    AsyncStorage.getAllKeys.mockClear();
  },
  __getMockStorage: () => ({ ...mockStorage }),
  __setMockStorage: (data) => {
    Object.keys(mockStorage).forEach((key) => {
      delete mockStorage[key];
    });
    Object.assign(mockStorage, data);
  },
};

export default AsyncStorage;
