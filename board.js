const Board = (function () {
  const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  let xMoves = [];
  let oMoves = [];

  function reset() {
    xMoves = [];
    oMoves = [];
  }

  function isOccupied(index) {
    return xMoves.includes(index) || oMoves.includes(index);
  }

  function recordMove(player, index) {
    if (player === 'X') xMoves.push(index);
    else oMoves.push(index);
  }

  function evaluate() {
    for (const line of WIN_LINES) {
      if (line.every(i => xMoves.includes(i))) return { winner: 'X', line };
      if (line.every(i => oMoves.includes(i))) return { winner: 'O', line };
    }
    return { winner: null, line: null };
  }

  function isFull() {
    return xMoves.length + oMoves.length === 9;
  }

  function snapshot() {
    const board = new Array(9).fill(null);
    xMoves.forEach(i => board[i] = 'X');
    oMoves.forEach(i => board[i] = 'O');
    return board;
  }

  return { reset, isOccupied, recordMove, evaluate, isFull, snapshot, WIN_LINES };
})();
