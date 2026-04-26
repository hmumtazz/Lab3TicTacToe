const Game = (function () {
  const scores = { X: 0, O: 0 };
  let currentPlayer = 'X';
  let gameOver = false;
  let mode = 'pvp';
  let difficulty = 'easy';
  const AI_PLAYER = 'O';

  function init() {
    UI.init({
      onCellClick: handleCellClick,
      onNewGame: newGame,
      onReset: resetAll,
      onModeChange: m => { mode = m; newGame(); },
      onDifficultyChange: d => { difficulty = d; newGame(); }
    });
    UI.renderScores(scores);
    UI.setTurn(currentPlayer);
  }

  function handleCellClick(index) {
    if (gameOver) return;
    if (Board.isOccupied(index)) return;
    if (mode === 'cpu' && currentPlayer === AI_PLAYER) return;
    playMove(index, currentPlayer);
  }

  function playMove(index, player) {
    Board.recordMove(player, index);
    UI.renderCell(index, player);

    const result = Board.evaluate();
    if (result.winner) {
      scores[result.winner] += 1;
      UI.renderScores(scores);
      UI.setStatus('Player ' + result.winner + ' wins!');
      UI.highlightWin(result.line);
      gameOver = true;
      return;
    }
    if (Board.isFull()) {
      UI.setStatus("It's a tie!");
      gameOver = true;
      return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    UI.setTurn(currentPlayer);

    if (mode === 'cpu' && currentPlayer === AI_PLAYER) {
      setTimeout(cpuMove, 250);
    }
  }

  function cpuMove() {
    if (gameOver) return;
    const idx = AI.chooseMove(Board.snapshot(), difficulty, AI_PLAYER);
    if (idx >= 0) playMove(idx, AI_PLAYER);
  }

  function newGame() {
    Board.reset();
    currentPlayer = 'X';
    gameOver = false;
    UI.clearBoard();
    UI.setTurn(currentPlayer);
  }

  function resetAll() {
    scores.X = 0;
    scores.O = 0;
    UI.renderScores(scores);
    newGame();
  }

  return { init };
})();
