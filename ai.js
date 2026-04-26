const AI = (function () {
  function chooseMove(board, difficulty, aiPlayer) {
    return difficulty === 'hard'
      ? chooseHard(board, aiPlayer)
      : chooseEasy(board);
  }

  function chooseEasy(board) {
    const open = [];
    for (let i = 0; i < 9; i++) if (!board[i]) open.push(i);
    if (open.length === 0) return -1;
    return open[Math.floor(Math.random() * open.length)];
  }

  function chooseHard(board, aiPlayer) {
    const opponent = aiPlayer === 'O' ? 'X' : 'O';
    const work = board.slice();
    let bestScore = -Infinity;
    let bestIdx = -1;
    for (let i = 0; i < 9; i++) {
      if (work[i]) continue;
      work[i] = aiPlayer;
      const score = minimax(work, 0, false, aiPlayer, opponent);
      work[i] = null;
      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  function minimax(board, depth, isMaximizing, aiPlayer, opponent) {
    const winner = winnerOf(board);
    if (winner === aiPlayer) return 10 - depth;
    if (winner === opponent) return depth - 10;
    if (board.every(Boolean)) return 0;

    if (isMaximizing) {
      let best = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (board[i]) continue;
        board[i] = aiPlayer;
        best = Math.max(best, minimax(board, depth + 1, false, aiPlayer, opponent));
        board[i] = null;
      }
      return best;
    }
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i]) continue;
      board[i] = opponent;
      best = Math.min(best, minimax(board, depth + 1, true, aiPlayer, opponent));
      board[i] = null;
    }
    return best;
  }

  function winnerOf(board) {
    for (const [a, b, c] of Board.WIN_LINES) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
    }
    return null;
  }

  return { chooseMove };
})();
