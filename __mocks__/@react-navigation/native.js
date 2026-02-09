import React from 'react';

export const DarkTheme = {
  dark: true,
  colors: {
    primary: '#0a7ea4',
    background: '#000',
    card: '#1c1c1e',
    text: '#fff',
    border: '#272729',
    notification: '#ff453a',
  },
};

export const DefaultTheme = {
  dark: false,
  colors: {
    primary: '#0a7ea4',
    background: '#fff',
    card: '#fff',
    text: '#000',
    border: '#d8d8d8',
    notification: '#ff3b30',
  },
};

export const ThemeProvider = ({ children }) => children;

export const useNavigation = jest.fn(() => ({
  navigate: jest.fn(),
  goBack: jest.fn(),
  setOptions: jest.fn(),
}));

export const useRoute = jest.fn(() => ({
  params: {},
  name: 'Test',
}));

export const useFocusEffect = jest.fn((callback) => {
  callback();
});

export const NavigationContainer = ({ children }) => children;
