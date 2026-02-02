export const mockLoginRequest = async (username: string, password: string) => {
    await new Promise(res => setTimeout(res, 800));
  
    if (!username || !password) {
      throw new Error('Invalid credentials');
    }
  
    const setCookieHeaders = [
      'accessToken=abc123; Path=/; HttpOnly; Secure; SameSite=Lax',
      'refreshToken=xyz789; Path=/; HttpOnly; Secure; SameSite=Lax',
    ];
  
    const parseCookie = (cookie: string) =>
      cookie.split(';')[0].split('=');
  
    const cookies = Object.fromEntries(
      setCookieHeaders.map(parseCookie),
    );
  
    return {
      user: {
        username: 'VShah',
        active: true,
        roleId: 20,
        dateCreated: '2018-03-02T00:00:00.000Z',
        dateModified: '2018-03-02T00:00:00.000Z',
        lastName: 'Shah',
        firstName: 'Viraj',
        displayName: 'Viraj Shah',
        jiraUsername: 'viraj.shah',
        intacctUserId: 'EE-00112',
        userId: 41,
        emailAddress: 'vshah@experient.com',
        openAtCurWeeksTimesheet: true,
        activeInterviewer: true,
        createIntacctTimesheet: true,
        roleName: 'Developer',
      },
      accessToken: cookies.accessToken,
      refreshToken: cookies.refreshToken,
    };
  };
  