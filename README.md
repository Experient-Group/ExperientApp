# Welcome to the Experient app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Start Contributing

Please checkout the Contrbiuting Section for more information

## Changes Made to base structure

I started by running reset-project to clean up the repo, then I did an install.
There were a few vulnerabilities, 13 vulnerabilities (5 low, 3 moderate, 5 high),
so I ran a audit fix next. After running with npx expo start, I noticed we're using an older version of expo, fine for now. Also installed a recommended Expo Go version for expo 53, bit insane that 55 is already in beta, looks like making widgets is going to become a lot easier.

## Alternative approaches I would have liked to take, given more time.

1. Make a dev build to branch off expo go for making future Expo modules.
2. I would have made an axios interceptor for authorization for all subsequent API requests, creating a Http client inside of the utils subfolder, within api. Using it to attach an Authorization header on each future request and checking its date inside the interceptor, I would then define it inside the root, the \_layout.tsx file in this case.
3. Incorporate testing, unit testing for the token storage, making sure to test the persistence and expiration. I would also test the isAuthenticated state, mocking a login.
4. I would also do some integration testing with the React Native Testing Library, to make sure error messages are field specific.
5. End to End testing as well as a storyBook Implementation.
