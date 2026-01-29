/**
 * need to simulate a network call
 * latency, access token(10 minutes), refresh token(10 hours), user data
 */

import type { AuthToken, User } from "../../types/authTypes";

type SimulatedResponse = {
  user: User;
  accessToken: AuthToken;
  refreshToken: AuthToken;
};

const simulateLogin = async (params: {
  username: string;
  password: string;
}): Promise<SimulatedResponse> => {
  //1 second of fake latency
  await new Promise<void>((resolve) => setTimeout(resolve, 1000));

  return {
    user: {
      username: "VShah",
      active: true,
      roleID: 20,
      dateCreated: "2018-03-02T00:00:00.00Z",
      dateModified: "2018-03-02T00:00:00.00Z",
      lateName: "Shah",
      firstName: "Viraj",
      displayName: "Viraj Shah",
      jiraUsername: "viraj.shah",
      intactUserId: "EE-00112",
      userId: 41,
      emailAddress: "vshah@experient.com",
      openAtCurWeeksTimesheet: true,
      activeInterviewer: true,
      createIntacctTimesheet: true,
      roleName: "Developer",
    },
    accessToken: {
      tokenValue: "abc123",
      tokenExpiration: Date.now() + 10 * 60 * 1000,
    },

    refreshToken: {
      tokenValue: "xyz789",
      tokenExpiration: Date.now() + 10 * 60 * 60 * 1000,
    },
  };
};

export default simulateLogin;
