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
});
