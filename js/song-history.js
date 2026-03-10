import { songData } from "./ui.js";

// const history = document.querySelector('.box.history');
// const songList = history.querySelector('.song-list');

// function createElement(parent, type, className, text) {
//   const el = document.createElement(type);
//   el.classList.add(className);
//   el.innerText = text;
//   parent.appendChild(el);

//   return el;
// }

// function createSongElement(song) {
//   const el = document.createElement('li');
//   el.classList.add('song', 'no-button');

//   const icon = createElement(el, 'img', 'icon');
//   icon.src = song.song.art;
//   createElement(el, 'div', 'title', song.song.title);
//   const artist = createElement(el, 'div', 'artist', song.song.artist + ' (' + song.song.custom_fields.uploader + ')');

//   songList.appendChild(el);

//   return el;
// }

// function clearSongList() {
//   songList.innerHTML = '';
// }



// export function updateHistory() {
//   clearSongList();
//   for (const song of songData.history) {
//     createSongElement(song);
//   }
// }

