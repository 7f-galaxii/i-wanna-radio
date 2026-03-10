
const pageBlock = document.getElementById('page-block');

export const songData = {
  songName: 'Song Name',
  artistName: 'Artist Name',
  gameList: 'Game List',
  nextSong: 'Next Song',
  nextArtist: 'Next Artist',
  albumArt: 'placeholder.png',
  songLength: '0:00',
  history: [],
  listeners: 0,
};

export function changeBox(boxClass) {
  const boxes = document.querySelectorAll('.box')
  for (const box of boxes) {
    if (box.classList.contains(boxClass)) {
      box.classList.add('visible')
    } else {
      box.classList.remove('visible');
    }
  }
}

export function updateDisplay() {
  for (const [key, value] of Object.entries(songData)) {
    if (key === 'history') {
      if (window.updateHistory) window.updateHistory();
      continue;
    }
    const element = document.getElementById(key);
    if (!element) {
      continue;
    }
    if (key === 'albumArt') {
      element.src = value;
    } else {
      element.innerText = value;
    }
  }
}

export function showPage() {
  pageBlock.classList.add("hidden");
  togglePlaying();
}
