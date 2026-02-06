import 'expo-router/entry';

import { createServer, Response } from "miragejs";

const makeServer = () => {
    return createServer({
        routes() {
            this.namespace = "timetracker-api.experient.com"
            console.log('mock route called')
            this.post("/auth/login", () => {
                const response = new Response(
                    200,
                    {
                        "Set-Cookie": [
                            "accessToken=abc123; Path=/; HttpOnly; Secure; SameSite=Lax",
                            "refreshToken=xyz789; Path=/; HttpOnly; Secure; SameSite=Lax"
                        ]
                    },
                    {
                        "user": {
                            "username": "VShah",
                            "active": true,
                            "roleId": 20,
                            "dateCreated": "2018-03-02T00:00:00.000Z",
                            "dateModified": "2018-03-02T00:00:00.000Z",
                            "lastName": "Shah",
                            "firstName": "Viraj",
                            "displayName": "Viraj Shah",
                            "jiraUsername": "viraj.shah",
                            "intacctUserId": "EE-00112",
                            "userId": 41,
                            "emailAddress": "vshah@experient.com",
                            "openAtCurWeeksTimesheet": true,
                            "activeInterviewer": true,
                            "createIntacctTimesheet": true,
                            "roleName": "Developer"
                        }
                    }
                );
                return response;

            })
        },
    });
}

if (process.env.NODE_ENV === "development") {
    if (window.server) {
        window.server.shutdown();
    }
    window.server = makeServer();
}
