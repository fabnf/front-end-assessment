# My Test Completed!
Hi, Thank you so much for giving me the opportunity of an interview.

Here I have written an app that lists playlists as required.

The routes:

/login
/playlists

there is a guard to protect `/playlists` the guard checks if the user is in the state, if not the user is redirected to `/login` where he is presented with a form and up on submitting, the post request is intercepted (using angular in memory web api) and if the user exists in the mocked collection (username + password) then it allows the user in and updates the store, after which the user is redirected to the playlists route

In the playlist routes, before it gets to the route there is a resolver to fetch the data, this resolver is waiting to receive some data to allow the route (there wasn't a requirement to wait for data or not so I decided to do it like that), once the data is in the state, it is displayed using ag-grid but there's also another option to display using material cards.


My thoughts:
- although a small app, one could spend loads of time here, for example, adding a captcha, making provisions for the button to be disable and the form not to be submitable again if the user already submtted the form or other security measures like throttle time etc, well tbh on a real world example that login would probably authenticate with a service provider and obtain an access token instead

- I haven't treat error msgs in the login form  - didn't seem necessary for the purposed of this test.
- eslint as been implemented
- prettier has been added
- usually I mock with wiremock but I do like the in-memory-web-api for sinmple things 
- everything has a unit testing
- I sort of use the latest guidelines for naming components and folder structure, unfortunately I noticed the angular cli hasn't been upgraded yet (at least not on version 20.2.1) and so it doesn't generate anything using the new angular guidelines which is why I only used to create the app in the first place.
- I decided to display in 2 modes because I really like ag-grid as you get sorting and filtering out of the box but I also wanted to show I can implement with angular material - which I also used in the login form.
- Lastly I probably could have enhanced a little more but I didn't want to spend more time on it, hope you enjoy it!

Thank You!

# Playlist

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
