import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react-native';
import { AuthProvider } from '@/context/AuthContext';
import { User } from '@/types/auth';

interface WrapperProps {
  children: React.ReactNode;
}

function AllProviders({ children }: WrapperProps) {
  return <AuthProvider>{children}</AuthProvider>;
}

function customRender(
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  return render(ui, { wrapper: AllProviders, ...options });
}

export function createMockUser(overrides: Partial<User> = {}): User {
  return {
    username: 'testuser',
    active: true,
    roleId: 20,
    dateCreated: '2024-01-01T00:00:00.000Z',
    dateModified: '2024-01-01T00:00:00.000Z',
    lastName: 'User',
    firstName: 'Test',
    displayName: 'Test User',
    jiraUsername: 'test.user',
    intacctUserId: 'EE-00001',
    userId: 1,
    emailAddress: 'testuser@example.com',
    openAtCurWeeksTimesheet: true,
    activeInterviewer: false,
    createIntacctTimesheet: true,
    roleName: 'Developer',
    ...overrides,
  };
}

export * from '@testing-library/react-native';
export { customRender as render };

// Placeholder test to satisfy Jest
describe('test-utils', () => {
  it('exports render function', () => {
    expect(customRender).toBeDefined();
  });

  it('createMockUser creates valid user', () => {
    const user = createMockUser();
    expect(user.username).toBe('testuser');
    expect(user.displayName).toBe('Test User');
  });
});
