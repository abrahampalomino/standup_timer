const { powerMonitor } = require('electron');

function wire(timer) {
  powerMonitor.on('unlock-screen', () => timer.start());
  powerMonitor.on('lock-screen', () => timer.pause());
}

module.exports = { wire };
