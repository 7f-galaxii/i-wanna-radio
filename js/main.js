import * as ui from './ui.js';
import * as radio from './radio.js';
import * as history from './song-history.js';

const namespaces = [ui, radio, history];

for (const namespace of namespaces) {
  for (const [key, value] of Object.entries(namespace)) { 
    window[key] = value;
  }
}

