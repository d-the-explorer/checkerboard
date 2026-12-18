import { useRef, useState } from 'react';
import Square from './Square';

export default function Board({ xIsNext, squares, onPlay }) {
  const initialSquares = useRef(squares);
  const [selectedPiece, setSelectedPiece] = useState(null);

  function countPieces(board, piece) {
    return board.reduce(
      (count, row) => count + row.filter((value) => value === piece).length,
      0
    );
  }

  const initialPurpleCount = countPieces(initialSquares.current, '🟣');
  const initialYellowCount = countPieces(initialSquares.current, '🟡');
  const scoreC = initialYellowCount - countPieces(squares, '🟡');
  const scoreYellow = initialPurpleCount - countPieces(squares, '🟣');

  console.log(selectedPiece);
  function handleClick(r, c) {
    const clickedValue = squares[r][c];

    if (!selectedPiece) {
      const activePiece = xIsNext ? '🟡' : '🟣';

      if (clickedValue === activePiece) {
        setSelectedPiece({ r, c });
        console.log(selectedPiece);
      } else {
        alert(`Please select a ${activePiece} piece!`);
      }
      return;
    }

    /*if(selectedPiece)*/

    if (selectedPiece.r === r && selectedPiece.c === c) {
      setSelectedPiece(null);
      return;
    }

    let targetR = r;
    let targetC = c;
    const piece = squares[selectedPiece.r][selectedPiece.c];
    const opponent = piece === '🟡' ? '🟣' : '🟡';

    if (clickedValue === opponent) {
      targetR = r + (r - selectedPiece.r);
      targetC = c + (c - selectedPiece.c);
    }

    if (!squares[targetR] || squares[targetR][targetC] !== '') {
      alert('Please choose an empty square one or two spaces diagonally.');
      return;
    }

    const rowDistance = Math.abs(targetR - selectedPiece.r);
    const colDistance = Math.abs(targetC - selectedPiece.c);
    const isDiagonal = rowDistance === colDistance;

    if (!isDiagonal || rowDistance < 1 || rowDistance > 2) {
      alert('Please choose an empty square one or two spaces diagonally.');
      return;
    }

    const nextSquares = squares.map((row) => [...row]);

    if (rowDistance === 2) {
      const jumpedRow = (selectedPiece.r + targetR) / 2;
      const jumpedCol = (selectedPiece.c + targetC) / 2;
      console.log("Checking numbers",selectedPiece.r,targetR,jumpedRow);
      if (nextSquares[jumpedRow][jumpedCol] !== opponent) {
        alert('A two-space move must jump over an opponent.');
        return;
      }

      nextSquares[jumpedRow][jumpedCol] = '';
    }

    nextSquares[selectedPiece.r][selectedPiece.c] = '';
    nextSquares[targetR][targetC] = piece;

    onPlay(nextSquares);
    setSelectedPiece(null);
  }

  const status = selectedPiece
    ? `Piece selected at (${selectedPiece.r}, ${selectedPiece.c}). Choose an empty square to move!`
    : 'Click a piece to move.';

  return (
    <>
      <div className="scoreboard" style={{ padding: '10px', fontSize: '18px', fontWeight: 'bold' }}>
        <span>Player '🟣' Score: {scoreC}</span> | <span>Player '🟡' Score: {scoreYellow}</span>
      </div>

      <div className="status">{status}</div>

      <div className="board-row">
        <Square value={squares[0][0]} onSquareClick={() => handleClick(0, 0)} squaro="square" />
        <Square value={squares[0][1]} onSquareClick={() => handleClick(0, 1)} squaro="squarer" />
        <Square value={squares[0][2]} onSquareClick={() => handleClick(0, 2)} squaro="square" />
        <Square value={squares[0][3]} onSquareClick={() => handleClick(0, 3)} squaro="squarer" />
        <Square value={squares[0][4]} onSquareClick={() => handleClick(0, 4)} squaro="square" />
        <Square value={squares[0][5]} onSquareClick={() => handleClick(0, 5)} squaro="squarer" />
        <Square value={squares[0][6]} onSquareClick={() => handleClick(0, 6)} squaro="square" />
        <Square value={squares[0][7]} onSquareClick={() => handleClick(0, 7)} squaro="squarer" />
      </div>
      <div className="board-row">
        <Square value={squares[1][0]} onSquareClick={() => handleClick(1, 0)} squaro="squarer" />
        <Square value={squares[1][1]} onSquareClick={() => handleClick(1, 1)} squaro="square" />
        <Square value={squares[1][2]} onSquareClick={() => handleClick(1, 2)} squaro="squarer" />
        <Square value={squares[1][3]} onSquareClick={() => handleClick(1, 3)} squaro="square" />
        <Square value={squares[1][4]} onSquareClick={() => handleClick(1, 4)} squaro="squarer" />
        <Square value={squares[1][5]} onSquareClick={() => handleClick(1, 5)} squaro="square" />
        <Square value={squares[1][6]} onSquareClick={() => handleClick(1, 6)} squaro="squarer" />
        <Square value={squares[1][7]} onSquareClick={() => handleClick(1, 7)} squaro="square" />
      </div>
      <div className="board-row">
        <Square value={squares[2][0]} onSquareClick={() => handleClick(2, 0)} squaro="square" />
        <Square value={squares[2][1]} onSquareClick={() => handleClick(2, 1)} squaro="squarer" />
        <Square value={squares[2][2]} onSquareClick={() => handleClick(2, 2)} squaro="square" />
        <Square value={squares[2][3]} onSquareClick={() => handleClick(2, 3)} squaro="squarer" />
        <Square value={squares[2][4]} onSquareClick={() => handleClick(2, 4)} squaro="square" />
        <Square value={squares[2][5]} onSquareClick={() => handleClick(2, 5)} squaro="squarer" />
        <Square value={squares[2][6]} onSquareClick={() => handleClick(2, 6)} squaro="square" />
        <Square value={squares[2][7]} onSquareClick={() => handleClick(2, 7)} squaro="squarer" />
      </div>
      <div className="board-row">
        <Square value={squares[3][0]} onSquareClick={() => handleClick(3, 0)} squaro="squarer" />
        <Square value={squares[3][1]} onSquareClick={() => handleClick(3, 1)} squaro="square" />
        <Square value={squares[3][2]} onSquareClick={() => handleClick(3, 2)} squaro="squarer" />
        <Square value={squares[3][3]} onSquareClick={() => handleClick(3, 3)} squaro="square" />
        <Square value={squares[3][4]} onSquareClick={() => handleClick(3, 4)} squaro="squarer" />
        <Square value={squares[3][5]} onSquareClick={() => handleClick(3, 5)} squaro="square" />
        <Square value={squares[3][6]} onSquareClick={() => handleClick(3, 6)} squaro="squarer" />
        <Square value={squares[3][7]} onSquareClick={() => handleClick(3, 7)} squaro="square" />
      </div>
      <div className="board-row">
        <Square value={squares[4][0]} onSquareClick={() => handleClick(4, 0)} squaro="square" />
        <Square value={squares[4][1]} onSquareClick={() => handleClick(4, 1)} squaro="squarer" />
        <Square value={squares[4][2]} onSquareClick={() => handleClick(4, 2)} squaro="square" />
        <Square value={squares[4][3]} onSquareClick={() => handleClick(4, 3)} squaro="squarer" />
        <Square value={squares[4][4]} onSquareClick={() => handleClick(4, 4)} squaro="square" />
        <Square value={squares[4][5]} onSquareClick={() => handleClick(4, 5)} squaro="squarer" />
        <Square value={squares[4][6]} onSquareClick={() => handleClick(4, 6)} squaro="square" />
        <Square value={squares[4][7]} onSquareClick={() => handleClick(4, 7)} squaro="squarer" />
      </div>
      <div className="board-row">
        <Square value={squares[5][0]} onSquareClick={() => handleClick(5, 0)} squaro="squarer" />
        <Square value={squares[5][1]} onSquareClick={() => handleClick(5, 1)} squaro="square" />
        <Square value={squares[5][2]} onSquareClick={() => handleClick(5, 2)} squaro="squarer" />
        <Square value={squares[5][3]} onSquareClick={() => handleClick(5, 3)} squaro="square" />
        <Square value={squares[5][4]} onSquareClick={() => handleClick(5, 4)} squaro="squarer" />
        <Square value={squares[5][5]} onSquareClick={() => handleClick(5, 5)} squaro="square" />
        <Square value={squares[5][6]} onSquareClick={() => handleClick(5, 6)} squaro="squarer" />
        <Square value={squares[5][7]} onSquareClick={() => handleClick(5, 7)} squaro="square" />
      </div>
      <div className="board-row">
        <Square value={squares[6][0]} onSquareClick={() => handleClick(6, 0)} squaro="square" />
        <Square value={squares[6][1]} onSquareClick={() => handleClick(6, 1)} squaro="squarer" />
        <Square value={squares[6][2]} onSquareClick={() => handleClick(6, 2)} squaro="square" />
        <Square value={squares[6][3]} onSquareClick={() => handleClick(6, 3)} squaro="squarer" />
        <Square value={squares[6][4]} onSquareClick={() => handleClick(6, 4)} squaro="square" />
        <Square value={squares[6][5]} onSquareClick={() => handleClick(6, 5)} squaro="squarer" />
        <Square value={squares[6][6]} onSquareClick={() => handleClick(6, 6)} squaro="square" />
        <Square value={squares[6][7]} onSquareClick={() => handleClick(6, 7)} squaro="squarer" />
      </div>
      <div className="board-row">
        <Square value={squares[7][0]} onSquareClick={() => handleClick(7, 0)} squaro="squarer" />
        <Square value={squares[7][1]} onSquareClick={() => handleClick(7, 1)} squaro="square" />
        <Square value={squares[7][2]} onSquareClick={() => handleClick(7, 2)} squaro="squarer" />
        <Square value={squares[7][3]} onSquareClick={() => handleClick(7, 3)} squaro="square" />
        <Square value={squares[7][4]} onSquareClick={() => handleClick(7, 4)} squaro="squarer" />
        <Square value={squares[7][5]} onSquareClick={() => handleClick(7, 5)} squaro="square" />
        <Square value={squares[7][6]} onSquareClick={() => handleClick(7, 6)} squaro="squarer" />
        <Square value={squares[7][7]} onSquareClick={() => handleClick(7, 7)} squaro="square" />
      </div>
    </>
  );
}