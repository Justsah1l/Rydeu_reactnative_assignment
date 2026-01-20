# Rydeu Application

## Overview
This repository contains the source code for the Rydeu mobile application, developed using React Native. The application features a robust login system with authentication state management and a home screen designed for booking selection.

## Tech Stack
*   **Framework**: React Native (CLI)
*   **Language**: TypeScript
*   **State Management**: Redux Toolkit (React - Redux)
*   **Navigation**: React Navigation (Native Stack)
*   **Networking**: Axios
*   **Date Handling**: Moment.js
*   **Storage**: Async Storage

## Features
*   **Authentication**:
    *   Secure login with API integration.
    *   Error handling with user-friendly hints (e.g., credential prompts).
    *   Persistent session management using Async Storage.
*   **Home Dashboard**:
    *   User greeting with persistent identity.
    *   Interactive Calendar for date selection.
    *   Time Picker for scheduling.
*   **Theming**:
    *   Consistent branding using a centralized theme utility.
    *   Custom color palette integration (Primary Red: `#FF4D4D`).

## Installation & Running
To run the application locally:

1.  **Clone the repository** and navigate to the project directory.
2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```
3.  **Start Metro Bundler**:
    ```bash
    npm start
    ```
4.  **Run on Android**:
    ```bash
    npx react-native run-android
    ```
    *Ensure an Android emulator is running or a physical device is connected via ADB.*

## Screenshots

<div style="display: flex; flex-direction: row; gap: 10px;">
    <img src="screenshots/example1.jpeg" alt="Login Screen" width="300" />
    <img src="screenshots/example2.jpeg" alt="Home Screen" width="300" />
</div>

## Project Structure
*   `src/api`: API service configurations.
*   `src/assets`: Static assets including images.
*   `src/components`: Reusable UI components (Calendar, TimePicker, etc.).
*   `src/navigation`: Navigation setup (Stack Navigators).
*   `src/screens`: Main application screens (Login, Home).
*   `src/store`: Redux configuration and slices.
*   `src/utils`: Helper functions and theme definitions.
