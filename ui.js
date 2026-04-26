const UI = (function () {
  const CELL_CLASSES = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];

  let cellEls = [];
  let turnEl, statusEl, scoreXEl, scoreOEl, modeEl, difficultyEl;

  function init(handlers) {
    cellEls = CELL_CLASSES.map(cls => document.querySelector('.' + cls));
    turnEl = document.querySelector('.display_player');
    statusEl = document.querySelector('.status');
    scoreXEl = document.getElementById('score_x');
    scoreOEl = document.getElementById('score_o');
    modeEl = document.getElementById('mode');
    difficultyEl = document.getElementById('difficulty');

    cellEls.forEach((cell, idx) => {
      cell.addEventListener('click', () => handlers.onCellClick(idx));
    });
    document.querySelector('.new_game').addEventListener('click', handlers.onNewGame);
    document.querySelector('.reset').addEventListener('click', handlers.onReset);
    modeEl.addEventListener('change', e => handlers.onModeChange(e.target.value));
    difficultyEl.addEventListener('change', e => handlers.onDifficultyChange(e.target.value));
  }

  function renderCell(index, player) {
    cellEls[index].querySelector('.xo').textContent = player;
  }

  function clearBoard() {
    cellEls.forEach(cell => {
      cell.querySelector('.xo').textContent = '';
      cell.classList.remove('win');
    });
    statusEl.textContent = '';
  }

  function highlightWin(line) {
    line.forEach(i => cellEls[i].classList.add('win'));
  }

  function setTurn(player) {
    turnEl.textContent = player;
  }

  function setStatus(text) {
    statusEl.textContent = text;
  }

  function renderScores(scores) {
    scoreXEl.textContent = scores.X;
    scoreOEl.textContent = scores.O;
  }

  return { init, renderCell, clearBoard, highlightWin, setTurn, setStatus, renderScores };
})();
