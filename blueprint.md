
# Study Timer with Shared Presence

## Overview

A Pomodoro-style study timer application with a to-do list, a real-time "studying now" counter, and an inspirational quote generator. The application will have a cozy and productive aesthetic with a day/night mode toggle.

## Features

*   **Pomodoro Timer:** A countdown timer to help users focus in intervals.
*   **To-Do List:** A simple list where users can add and remove tasks.
*   **Shared Presence:** A counter that shows how many users are currently using the timer.
*   **Inspirational Quotes:** A section that displays random inspirational quotes.
*   **Day/Night Mode:** A toggle to switch between light and dark themes.

## Design

*   **Core Vibe:** Productive + Cozy
*   **Layout:** A clean, centered layout with the timer as the main focus. The to-do list and quote generator will be placed on either side.
*   **Colors:**
    *   **Day Mode:** Light, warm colors.
    *   **Night Mode:** Dark, cool colors with soft glows.
*   **Typography:** A clean, readable font.
*   **Iconography:** Minimalist icons for play, pause, and other controls.

## Implementation Plan

1.  **HTML Structure (`index.html`):**
    *   Create the basic HTML structure with containers for the timer, to-do list, presence counter, quote generator, and theme toggle.

2.  **Styling (`style.css`):**
    *   Implement the day and night mode themes using CSS variables.
    *   Style the timer, to-do list, and other components.
    *   Add a subtle background texture.

3.  **JavaScript Logic (`main.js`):**
    *   **Timer:** Implement the countdown logic for the Pomodoro timer.
    *   **To-Do List:** Create functions to add and remove items from the to-do list.
    *   **Quote Generator:** Fetch and display random quotes.
    *   **Theme Toggle:** Implement the logic to switch between day and night modes.
    *   **Firebase Integration:**
        *   Initialize Firebase and Firestore.
        *   Use Firestore's real-time capabilities to manage the "studying now" counter.
        *   When a user starts the timer, increment a counter in Firestore.
        *   When a user stops the timer or closes the page, decrement the counter.

4.  **Firebase Setup:**
    *   Create a `firebase.json` and `.firebaserc` file.
    *   Set up Firebase Hosting and Firestore.

5.  **Deployment:**
    *   Deploy the application to Firebase Hosting.
