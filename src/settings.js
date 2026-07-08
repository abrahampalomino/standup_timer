const Store = require('electron-store');

const store = new Store({
  defaults: { durationMinutes: 25, launchAtLogin: true },
});

module.exports = {
  getDuration: () => store.get('durationMinutes'),
  setDuration: (minutes) => store.set('durationMinutes', minutes),
  getLaunchAtLogin: () => store.get('launchAtLogin'),
  setLaunchAtLogin: (value) => store.set('launchAtLogin', value),
};
