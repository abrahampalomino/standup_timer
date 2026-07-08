const path = require('path');
const { execFileSync } = require('child_process');
const { Tray, Menu, app } = require('electron');
const { STATES } = require('./timer');

function formatTime(ms) {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function promptForCustomMinutes() {
  try {
    const script = 'display dialog "Timer duration (minutes):" default answer "25" with title "Standup Timer"';
    const result = execFileSync('osascript', ['-e', script], { encoding: 'utf8' });
    const match = result.match(/text returned:(.*)/);
    if (!match) return null;
    const minutes = parseFloat(match[1].trim());
    if (!Number.isFinite(minutes) || minutes <= 0) return null;
    return minutes;
  } catch (err) {
    return null; // user cancelled the dialog
  }
}

function statusLabel(state, remainingMs) {
  const time = formatTime(remainingMs);
  switch (state) {
    case STATES.RUNNING: return `Running — ${time}`;
    case STATES.PAUSED: return `Paused — ${time}`;
    default: return 'Idle';
  }
}

function createTray(timer, settings) {
  const iconPath = path.join(__dirname, '..', 'assets', 'iconTemplate.png');
  const tray = new Tray(iconPath);
  tray.setToolTip('Standup Timer');

  function rebuildMenu() {
    const duration = settings.getDuration();
    const menu = Menu.buildFromTemplate([
      { label: statusLabel(timer.state, timer.remainingMs), enabled: false },
      { type: 'separator' },
      { label: 'Start', enabled: timer.state !== STATES.RUNNING, click: () => timer.start() },
      { label: 'Pause', enabled: timer.state === STATES.RUNNING, click: () => timer.pause() },
      { label: 'Reset', click: () => timer.reset() },
      { type: 'separator' },
      {
        label: '25 minutes',
        type: 'radio',
        checked: duration === 25,
        click: () => setDuration(25),
      },
      {
        label: '30 minutes',
        type: 'radio',
        checked: duration === 30,
        click: () => setDuration(30),
      },
      {
        label: 'Custom…',
        type: 'radio',
        checked: duration !== 25 && duration !== 30,
        click: () => {
          const minutes = promptForCustomMinutes();
          if (minutes) setDuration(minutes);
          else rebuildMenu();
        },
      },
      { type: 'separator' },
      {
        label: 'Launch at Login',
        type: 'checkbox',
        checked: settings.getLaunchAtLogin(),
        click: (menuItem) => {
          settings.setLaunchAtLogin(menuItem.checked);
          app.setLoginItemSettings({ openAtLogin: menuItem.checked, openAsHidden: true });
        },
      },
      { type: 'separator' },
      { label: 'Quit', click: () => app.quit() },
    ]);
    tray.setContextMenu(menu);
  }

  function setDuration(minutes) {
    settings.setDuration(minutes);
    timer.setDuration(minutes);
    rebuildMenu();
  }

  function updateTitle(remainingMs, state) {
    tray.setTitle(state === STATES.IDLE ? '' : ` ${formatTime(remainingMs)}`);
  }

  timer.on('tick', (remainingMs) => updateTitle(remainingMs, timer.state));
  timer.on('stateChange', () => {
    updateTitle(timer.remainingMs, timer.state);
    rebuildMenu();
  });

  rebuildMenu();
  updateTitle(timer.remainingMs, timer.state);

  return tray;
}

module.exports = { createTray };
