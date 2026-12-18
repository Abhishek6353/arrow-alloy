// The game is the Flutter 1.0.0+2 web export. Don't load its runtime until Play.
const play = document.querySelector('#play');
const launch = document.querySelector('#launch');
const win = document.querySelector('#game-window');
function loadGame() {
  if (win.querySelector('iframe')) return;
  const frame = document.createElement('iframe');
  frame.src = launch.href;
  frame.title = 'Play Arrow Alloy levels 1 to 5';
  frame.className = 'game-frame';
  frame.allow = 'autoplay';
  win.replaceChildren(frame);
  play.scrollIntoView({block:'start'});
}
launch.addEventListener('click', e => { e.preventDefault(); loadGame(); });
document.querySelector('#try').addEventListener('click', e => {
  e.preventDefault();
  history.replaceState(null, '', '#play');
  loadGame();
  play.scrollIntoView({block:'start'});
});
