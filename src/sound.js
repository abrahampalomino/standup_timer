const { spawn } = require('child_process');

const ALARM_SOUND_PATH = '/System/Library/Sounds/Glass.aiff';

function playAlarm() {
  spawn('afplay', [ALARM_SOUND_PATH]);
}

module.exports = { playAlarm };
