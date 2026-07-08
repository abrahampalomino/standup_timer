const { app, Notification } = require('electron');
const { Timer } = require('./src/timer');
const { createTray } = require('./src/tray');
const powerEvents = require('./src/powerEvents');
const settings = require('./src/settings');
const sound = require('./src/sound');

app.dock.hide();

let tray; // keep a reference so the Tray isn't garbage-collected

app.whenReady().then(() => {
  const timer = new Timer(settings.getDuration());

  timer.on('alarm', () => {
    sound.playAlarm();
    new Notification({
      title: 'Standup Timer',
      body: 'Time to stand up and take a break!',
      silent: true,
    }).show();
  });

  tray = createTray(timer, settings);
  powerEvents.wire(timer);

  app.setLoginItemSettings({
    openAtLogin: settings.getLaunchAtLogin(),
    openAsHidden: true,
  });
});
