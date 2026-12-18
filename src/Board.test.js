import { act } from 'react';
import { createRoot } from 'react-dom/client';
import Board from './Board';

describe('Board piece selection', () => {
  let container;
  let root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    jest.restoreAllMocks();
  });

  function renderBoard(xIsNext) {
    const squares = [
      ['🟣', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['🟡', '', '', '', '', '', '', ''],
    ];

    act(() => {
      root.render(<Board xIsNext={xIsNext} squares={squares} onPlay={jest.fn()} />);
    });
  }

  function clickSquare(index) {
    act(() => {
      container.querySelectorAll('button')[index].dispatchEvent(
        new MouseEvent('click', { bubbles: true })
      );
    });
  }

  it('only selects yellow checkers when xIsNext is true', () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
    renderBoard(true);

    clickSquare(0);
    expect(alertSpy).toHaveBeenCalledWith('Please select a 🟡 piece!');
    expect(container.querySelector('.status').textContent).toBe('Click a piece to move.');

    clickSquare(56);
    expect(container.querySelector('.status').textContent).toContain('Piece selected');
  });

  it('only selects purple checkers when xIsNext is false', () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
    renderBoard(false);

    clickSquare(56);
    expect(alertSpy).toHaveBeenCalledWith('Please select a 🟣 piece!');
    expect(container.querySelector('.status').textContent).toBe('Click a piece to move.');

    clickSquare(0);
    expect(container.querySelector('.status').textContent).toContain('Piece selected');
  });

  it('captures an opponent by jumping two spaces diagonally', () => {
    const onPlay = jest.fn();
    const squares = [
      ['', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['🟣', '', '', '', '', '', '', ''],
      ['', '🟡', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
    ];

    act(() => {
      root.render(<Board xIsNext={false} squares={squares} onPlay={onPlay} />);
    });

    clickSquare(2 * 8);
    clickSquare(3 * 8 + 1);

    expect(onPlay).toHaveBeenCalledTimes(1);
    const nextSquares = onPlay.mock.calls[0][0];
    expect(nextSquares[2][0]).toBe('');
    expect(nextSquares[3][1]).toBe('');
    expect(nextSquares[4][2]).toBe('🟣');
  });
});
