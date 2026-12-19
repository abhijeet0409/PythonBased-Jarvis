'use strict';

const websites = new Map([
  ['github', 'https://github.com/'],
  ['youtube', 'https://www.youtube.com/'],
  ['wikipedia', 'https://www.wikipedia.org/'],
]);
const noteKey = 'jarvis-local-notes-v1';
const log = document.querySelector('#log');
const form = document.querySelector('form');
const input = document.querySelector('#command');

function append(speaker, message, url) {
  const row = document.createElement('p');
  const name = document.createElement('b');
  name.textContent = speaker;
  row.append(name, document.createElement('br'), document.createTextNode(message));
  if (url) {
    const link = document.createElement('a');
    link.href = url;
    link.textContent = ' Open site ↗';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    row.append(link);
  }
  log.append(row);
  while (log.children.length > 61) log.firstElementChild.remove();
  log.scrollTop = log.scrollHeight;
}

function run(raw) {
  const command = raw.trim();
  if (!command) return;
  const lower = command.toLowerCase();
  append('You', command);
  let reply;
  let url;
  if (lower === 'help') {
    reply = 'Try: time • date • note <text> • notes • open github • open youtube • open wikipedia.';
  } else if (lower === 'time' || lower === 'date') {
    const now = new Date();
    reply = lower === 'time' ? now.toLocaleTimeString() : now.toLocaleDateString(undefined, { dateStyle: 'full' });
  } else if (lower.startsWith('note ') || lower === 'notes') {
    try {
      const saved = JSON.parse(localStorage.getItem(noteKey) || '[]');
      const notes = Array.isArray(saved) ? saved.filter(item => typeof item === 'string') : [];
      if (lower === 'notes') {
        reply = notes.length ? notes.map((note, index) => (index + 1) + '. ' + note).join(' · ') : 'No saved notes yet.';
      } else if (notes.length >= 30) {
        reply = 'The local list is full (30 notes).';
      } else {
        notes.push(command.slice(5).trim());
        localStorage.setItem(noteKey, JSON.stringify(notes));
        reply = 'Note saved in this browser.';
      }
    } catch {
      reply = 'Browser storage is unavailable. No note was changed.';
    }
  } else if (lower.startsWith('open ')) {
    url = websites.get(lower.slice(5).trim());
    reply = url ? 'Link ready.' : 'Available sites: GitHub, YouTube, Wikipedia.';
  } else {
    reply = 'Command not recognized. Type help for supported commands.';
  }
  append('Jarvis', reply, url);
}
form.addEventListener('submit', event => {
  event.preventDefault();
  run(input.value);
  input.value = '';
});
document.querySelectorAll('[data-command]').forEach(button => {
  button.addEventListener('click', () => run(button.dataset.command));
});
