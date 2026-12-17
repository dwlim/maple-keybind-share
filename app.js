const STORAGE_KEY = 'keybinds-layout-v1';

const rows = [
  [
    ['ESC', 'Menu', 'special', 1], ['F1', 'Help', '', 1], ['F2', 'Character', '', 1], ['F3', 'Stats', '', 1], ['F4', 'Skills', '', 1], ['F5', 'Inventory', '', 1], ['F6', 'Quest', '', 1], ['F7', 'Map', '', 1], ['F8', 'Cash shop', '', 1], ['F9', 'Shout', '', 1], ['F10', 'Tube mode', '', 1], ['F11', '', '', 1], ['F12', '', '', 1],
  ],
  [['`', '', 'special', 1], ['1', '', '', 1], ['2', '', '', 1], ['3', '', '', 1], ['4', '', '', 1], ['5', '', '', 1], ['6', '', '', 1], ['7', '', '', 1], ['8', 'Buddy', '', 1], ['9', 'Party', '', 1], ['0', 'To all', '', 1], ['-', '', '', 1], ['=', '', '', 1], ['Backspace', '', 'special wide-2', 2]],
  [['Tab', '', 'special wide-2', 2], ['Q', 'Move left', '', 1], ['W', 'Move up', '', 1], ['E', '', '', 1], ['R', '', '', 1], ['T', '', '', 1], ['Y', 'Abilities', '', 1], ['U', 'Equip item', '', 1], ['I', 'Item', '', 1], ['O', 'Buddy', '', 1], ['P', 'Party', '', 1], ['[', 'Map', '', 1], [']', 'Quick slot', '', 1], ['\\', 'Set', '', 1]],
  [['Caps', '', 'special wide-2', 2], ['A', 'Move left', '', 1], ['S', 'Move down', '', 1], ['D', 'Move right', '', 1], ['F', 'NPC', '', 1], ['G', '', '', 1], ['H', 'Whispers', '', 1], ['J', 'Quest', '', 1], ['K', 'Buddy', '', 1], ['L', 'Crafting', '', 1], [';', 'Mail', '', 1], ["'", 'Chat+', '', 1], ['Enter', '', 'special wide-2', 2]],
  [['Shift', '', 'special wide-3', 3], ['Z', 'Pick up', '', 1], ['X', 'Sit', '', 1], ['C', '', '', 1], ['V', '', '', 1], ['B', '', '', 1], ['N', 'World map', '', 1], ['M', 'World map', '', 1], [',', '', '', 1], ['.', '', '', 1], ['/', '', '', 1], ['Shift', '', 'special wide-3', 3]],
  [['Ctrl', 'Attack', 'special wide-2', 2], ['Win', '', 'special', 1], ['Alt', '', 'special wide-2', 2], ['Space', 'Jump', 'special wide-5', 5], ['Alt', '', 'special wide-2', 2], ['Ctrl', 'Attack', 'special wide-2', 2]],
];

const keyboard = document.querySelector('#keyboard');
const status = document.querySelector('#layout-status');
const preview = document.querySelector('#share-preview');
const toast = document.querySelector('#toast');
const slotGrid = document.querySelector('.slot-grid');
for (let i = 0; i < 48; i += 1) {
  const slot = document.createElement('button');
  slot.type = 'button';
  slot.className = 'slot';
  slot.textContent = i === 27 ? 'GUILD' : i === 31 ? 'MUTE' : '';
  slotGrid.append(slot);
}
const defaultBindings = rows.flat().map(([key, label]) => ({ key, label }));
let bindings = loadLayout();

function loadLayout() {
  try {
    const encoded = new URLSearchParams(location.search).get('layout');
    if (encoded) return JSON.parse(decodeURIComponent(atob(encoded)));
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch { /* Fall back to defaults when a link or saved value is invalid. */ }
  return defaultBindings.map(item => ({ ...item }));
}

function render() {
  keyboard.replaceChildren();
  let bindingIndex = 0;
  // Pixel geometry follows assets/keyboard-reference.png instead of equal CSS columns.
  const keyGeometry = [
    { y: 1, h: 47, x: [2, 99, 148, 197, 247, 307, 356, 405, 455, 515, 564, 613, 663], widths: [51, 52, 52, 52, 52, 52, 52, 52, 52, 52, 52, 52, 52] },
    { y: 57, h: 48, x: [2, 50, 99, 148, 197, 246, 295, 344, 393, 442, 491, 540, 589, 638], widths: [51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 77] },
    { y: 104, h: 49, x: [2, 74, 123, 172, 222, 271, 320, 369, 418, 467, 516, 565, 614, 663], widths: [74, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 52] },
    { y: 151, h: 49, x: [2, 98, 147, 196, 245, 294, 343, 392, 441, 490, 539, 588, 637], widths: [100, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 79] },
    { y: 200, h: 49, x: [2, 121, 170, 219, 268, 317, 366, 415, 464, 513, 562, 611, 660], widths: [121, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 54] },
    { y: 247, h: 48, x: [2, 72, 144, 225, 469, 547], widths: [70, 72, 81, 244, 81, 82] },
  ];
  rows.forEach((row, rowIndex) => row.forEach(([key, originalLabel, classes, span], itemIndex) => {
    const binding = bindings[bindingIndex++] || { key, label: originalLabel };
    const button = document.createElement('button');
    button.type = 'button';
    const index = bindingIndex - 1;
    button.className = `key ${classes}`;
    button.title = binding.label ? `${key}: ${binding.label}` : key;
    button.setAttribute('aria-label', binding.label ? `${key}: ${binding.label}` : key);
    const geometry = keyGeometry[rowIndex];
    const left = geometry.x[itemIndex];
    const width = geometry.widths[itemIndex];
    button.style.left = `${left}px`;
    button.style.top = `${geometry.y}px`;
    button.style.width = `${width}px`;
    button.style.height = `${geometry.h}px`;
    button.dataset.index = index;
    button.draggable = true;
    button.innerHTML = `<span class="key-name">${escapeHtml(key)}</span><span class="key-label">${escapeHtml(binding.label || '')}</span>`;
    if (binding.label) button.classList.add('has-binding', 'assigned');
    button.addEventListener('click', () => {
      if (button.dataset.wasDragged === 'true') {
        button.dataset.wasDragged = 'false';
        return;
      }
      editBinding(index);
    });
    button.addEventListener('dragstart', event => {
      button.dataset.wasDragged = 'true';
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', String(index));
      button.classList.add('dragging');
    });
    button.addEventListener('dragend', () => button.classList.remove('dragging'));
    button.addEventListener('dragover', event => {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      button.classList.add('drag-target');
    });
    button.addEventListener('dragleave', () => button.classList.remove('drag-target'));
    button.addEventListener('drop', event => {
      event.preventDefault();
      button.classList.remove('drag-target');
      const sourceIndex = Number(event.dataTransfer.getData('text/plain'));
      if (!Number.isInteger(sourceIndex) || sourceIndex === index) return;
      [bindings[sourceIndex].label, bindings[index].label] = [bindings[index].label, bindings[sourceIndex].label];
      preview.textContent = 'Binding moved. Your layout is saved automatically.';
      render();
    });
    keyboard.append(button);
  }));
  [
    ['Ins', 725, 1], ['Hm', 772, 1], ['Pup', 820, 1],
    ['Del', 725, 104], ['End', 772, 104], ['Pdn', 820, 104],
    ['↑', 772, 200], ['←', 725, 247], ['↓', 772, 247], ['→', 820, 247],
  ].forEach(([label, left, top]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'key special navigation-key';
    button.style.left = `${left}px`;
    button.style.top = `${top}px`;
    button.innerHTML = `<span class="key-name">${label}</span>`;
    keyboard.append(button);
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bindings));
  status.textContent = new URLSearchParams(location.search).has('layout') ? 'Shared layout' : 'Default layout';
}

function editBinding(index) {
  const current = bindings[index]?.label || '';
  const next = window.prompt(`Label for ${bindings[index].key} (leave blank to clear)`, current);
  if (next === null) return;
  bindings[index].label = next.trim().slice(0, 28);
  render();
  preview.textContent = 'Unsaved changes are stored in this browser.';
}

function share() {
  const encoded = btoa(encodeURIComponent(JSON.stringify(bindings)));
  const url = `${location.origin}${location.pathname}?layout=${encoded}`;
  const copy = navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject(new Error('Clipboard unavailable'));
  copy.then(() => showToast('Share link copied')).catch(() => {
    window.prompt('Copy your share link:', url);
  });
  preview.textContent = 'Share link copied to your clipboard.';
}

function reset() {
  bindings = defaultBindings.map(item => ({ ...item }));
  history.replaceState(null, '', location.pathname);
  render();
  preview.textContent = 'Back to the default layout.';
  showToast('Defaults restored');
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}
function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]); }

document.querySelector('#share-button').addEventListener('click', share);
document.querySelector('#reset-button').addEventListener('click', reset);
render();
