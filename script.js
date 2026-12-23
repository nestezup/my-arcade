const KEY = 'portfolio-guestbook';
const box = document.getElementById('msgs');
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const save = list => localStorage.setItem(KEY, JSON.stringify(list));

function render() {
  const list = load();
  box.innerHTML = '';
  if (!list.length) {
    box.innerHTML = '<div class="empty">아직 글이 없어요. 첫 방명록을 남겨 보세요!</div>';
    return;
  }
  list.slice().reverse().forEach(m => {
    const d = document.createElement('div');
    d.className = 'msg';
    const del = document.createElement('button');
    del.textContent = '✕'; del.title = '삭제';
    del.onclick = () => { save(load().filter(x => x.id !== m.id)); render(); };
    const b = document.createElement('b'); b.textContent = m.nick;
    const s = document.createElement('small'); s.textContent = m.date;
    const p = document.createElement('p'); p.textContent = m.text;
    d.append(del, b, s, p);
    box.appendChild(d);
  });
}

document.getElementById('gbForm').addEventListener('submit', e => {
  e.preventDefault();
  const nick = document.getElementById('nick').value.trim();
  const text = document.getElementById('text').value.trim();
  if (!nick || !text) return;
  const list = load();
  list.push({ id: Date.now(), nick, text, date: new Date().toLocaleDateString('ko-KR') });
  save(list);
  e.target.reset();
  render();
});

render();
