import * as ui from './ui.js';
import * as radio from './radio.js';
import * as history from './song-history.js';
import * as themes from './themes.js';

const namespaces = [ui, radio, history, themes];

for (const namespace of namespaces) {
  for (const [key, value] of Object.entries(namespace)) { 
    window[key] = value;
  }
}
