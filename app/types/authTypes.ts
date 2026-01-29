//this is going to be the type that I use for the hardcoded user values
export type User = {
  username: string;
  active: boolean;
  roleID: number;
  dateCreated: string;
  dateModified: string;
  lateName: string;
  firstName: string;
  displayName: string;
  jiraUsername: string;
  intactUserId: string;
  userId: number;
  emailAddress: string;
  openAtCurWeeksTimesheet: boolean;
  activeInterviewer: boolean;
  createIntacctTimesheet: boolean;
  roleName: string;
};

//type for both access and refresh token
export type AuthToken = {
  tokenValue: string;
  tokenExpiration: number;
};
