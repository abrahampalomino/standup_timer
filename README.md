# Standup Timer

A lightweight macOS menu bar app that reminds you to stand up and take a break on a repeating timer.

## Features

- Lives quietly in the menu bar (no Dock icon) with a live countdown
- Start, pause, and reset the timer from the tray menu
- Choose 25 or 30 minute intervals, or set a custom duration
- Plays a sound and shows a system notification when time's up, then automatically resets
- Pauses when your screen locks and resumes when you unlock it
- Optional launch at login
- Remembers your preferences between launches

## Requirements

- macOS
- [Node.js](https://nodejs.org/)

## Getting Started

Install dependencies:

```bash
npm install
```

Run the app:

```bash
npm start
```

## Building

Package the app as a standalone macOS `.app`:

```bash
npm run pack
```

The build output is written to `dist/`.

## Usage

Click the timer icon in the menu bar to:

- **Start / Pause / Reset** the countdown
- Pick a duration (**25 minutes**, **30 minutes**, or **Custom…**)
- Toggle **Launch at Login**
- **Quit** the app

## Project Structure

```
index.js            App entry point
src/
  timer.js          Countdown timer state machine
  tray.js            Menu bar UI and menu
  powerEvents.js     Pause/resume on screen lock/unlock
  settings.js        Persisted user preferences
  sound.js           Alarm sound playback
assets/              Menu bar icons
```

## License

ISC
