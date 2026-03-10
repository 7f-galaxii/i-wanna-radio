import { updateDisplay, songData } from "./ui.js";

let socket;

const player = document.getElementById('player');
const nextUpElement = document.querySelector('.next-up');
const timeContainerElement = document.querySelector('.time-container');

let isPlaying = true;
let reconnecting = false;

togglePlaying();

function openSocket() {
  socket = new WebSocket("wss://radio.foxgirl.top/api/live/nowplaying/websocket");

  socket.addEventListener('open', e => {
    sendMessage({
      subs: {
        'station:fangame_radio': {
          recover: true
        }
      }
    });
  })

  socket.addEventListener('message', e => {
    const data = JSON.parse(e.data);
    // console.log('HELP', data);

    if (data.connect) {
      handleSocketConnect(data.connect);
    }

    if (data.pub) {
      handleSocketConnect(data.pub);
    }
  });

  socket.addEventListener('close', e => {
    console.warn('Socket closed.', e);

    console.log('Reconnecting...');

    setTimeout(openSocket, 5000);
  })

  socket.addEventListener('error', e => {
    console.error('Socket error', e);
  })
}

openSocket();


function setPlayButton(pauseButton = false) {
  const button = document.getElementById('play-button');
  const icon = button.children[0];
  icon.classList.remove(pauseButton ? 'fa-play' : 'fa-pause');
  icon.classList.add(pauseButton ? 'fa-pause' : 'fa-play');
}

player.addEventListener('play', () => {
  isPlaying = true;

  setPlayButton(true);
});

let reconnectTimeout = null;

function reconnect() {
  if (reconnecting) return;
  if (reconnectTimeout) return;

  reconnecting = true;
  stopPlaying();
  reconnectTimeout = setTimeout(() => {
    startPlaying();
    reconnecting = false;
    reconnectTimeout = null;
  }, 1000);
}

function handlePlayerClose(type) {
  return (e) => {
    console.log('Audio stopped due to', type, e);
    // if (isPlaying) {
    //   reconnect();
    // }
  }
}

// player.addEventListener('suspend', handlePlayerClose('suspend'));
player.addEventListener('error', handlePlayerClose('error'));
player.addEventListener('ended', handlePlayerClose('ended'));
// player.addEventListener('abort', handlePlayerClose('abort'));

export function stopPlaying() {
  player.pause();
  isPlaying = false;
  setPlayButton(false);
}

export function startPlaying() {
  // if (player.buffered.length != 0) {
  //   if (player.played.length != 0
  //     && player.buffered.end(player.buffered.length - 1)
  //     > player.played.end(player.played.length - 1) + 5) { // 5 seconds of delay before rebuffering
  //     player.currentTime = player.buffered.end(player.buffered.length - 1);
  //   } else {
      player.load();
    // }
  // }

  player.volume = volumeSlider.value;
  player.play();
}

export function togglePlaying() {
  if (isPlaying) {
    stopPlaying();
  } else {
    startPlaying();
  }
}

function sendMessage(message) {
  socket.send(JSON.stringify(message));
}



updateDisplay();

function handleSocketConnect(data) {
  if (data.data) {
    handleSocketPub(data);
  } else {
    if (data.subs) {
      for (const [_, sub] of Object.entries(data.subs)) {
        if (sub.publications?.length > 0) {
          sub.publications.forEach(row => handleSocketPub(row, false));
        }
      }
    }
  }
}

function handleSocketPub(connectData, useTime = true) {
  const data = connectData.data;
  console.debug(data);

  // timeOffset = Date.now() - data.current_time * 1000;

  const nowPlaying = data.np.now_playing;

  songData.songName = nowPlaying.song.title;
  songData.artistName = nowPlaying.song.artist;
  
  songData.gameList = nowPlaying.song.custom_fields.c_games;

  document.title = `${nowPlaying.song.title} by ${nowPlaying.song.artist} - Fish Radio`;

  songStarted = nowPlaying.played_at;
  songLength = nowPlaying.duration;

  songData.listeners = data.np.listeners.current;

  if (nowPlaying.duration === 0) {
    timeContainerElement.style.visibility = 'hidden';
  } else {
    timeContainerElement.style.visibility = 'initial';
  }

  songData.songLength =
    `${Math.floor(songLength / 60).toString().padStart(2, '0')}:${(songLength % 60).toString().padStart(2, '0')}`

  songData.history = data.np.song_history;

  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: nowPlaying.song.title,
      artist: nowPlaying.song.artist
    });
  }
  
  updateDisplay();
}

let timeOffset = 0;
let songStarted = 0;
let songLength = 1;
const songTimeElement = document.getElementById('songTime');
const timeBarElement = document.getElementById('time-bar');

function updateSongTime() {
  let elapsed = Math.max(0, 
    (Date.now() / 1000) - songStarted
  );
  let elapsedFloored = Math.floor(elapsed);

  const position =
    `${Math.floor(elapsedFloored / 60).toString().padStart(2, '0')}:${(elapsedFloored % 60).toString().padStart(2, '0')}`;
  
  songTimeElement.innerText = position;

  timeBarElement.value = (elapsed / songLength);
}

setInterval(updateSongTime, 200);

const volumeSlider = document.getElementById('volume');
volumeSlider.value = localStorage.getItem('volume') ?? '0.2';
volumeSlider.addEventListener('input', () => {
  localStorage.setItem('volume', volumeSlider.value);
  player.volume = volumeSlider.value;
})


if ('mediaSession' in navigator) {
  navigator.mediaSession.setActionHandler('play', () => startPlaying());
  navigator.mediaSession.setActionHandler('pause', () => stopPlaying());
  navigator.mediaSession.setActionHandler('stop', () => stopPlaying());
}

setInterval(() => {
  if (isPlaying && player.paused) {
    console.log('Reconnecting...');
    reconnect();
  }
}, 1000);