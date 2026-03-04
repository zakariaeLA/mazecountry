const OPPOSITE = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }
export const DIRS = {
  top: [0, -1],
  bottom: [0, 1],
  left: [-1, 0],
  right: [1, 0]
}

const shuffle = arr => [...arr].sort(() => Math.random() - 0.5)

// Generates a perfect maze + dead-ends using recursive backtracking.
// Returns { grid, deadEnds }
export const generateMaze = (cols, rows) => {
  const grid = Array.from({ length: rows }, (_, y) =>
    Array.from({ length: cols }, (_, x) => ({
      x,
      y,
      walls: { top: true, right: true, bottom: true, left: true },
      visited: false
    }))
  )


  const visit = (x, y) => {
    grid[y][x].visited = true
    for (const dir of shuffle(Object.keys(DIRS))) {
      const [dx, dy] = DIRS[dir]
      const [nx, ny] = [x + dx, y + dy]
      if (
        nx >= 0 &&
        ny >= 0 &&
        nx < cols &&
        ny < rows &&
        !grid[ny][nx].visited
      ) {
        grid[y][x].walls[dir] = false
        grid[ny][nx].walls[OPPOSITE[dir]] = false
        visit(nx, ny)
      }
    }

  }

  visit(0, 0)
  grid.flat().forEach(c => delete c.visited)

  const deadEnds = shuffle(
    grid
      .flat()
      .filter(
        c =>
          Object.values(c.walls).filter(Boolean).length === 3 &&
          !(c.x === 0 && c.y === 0)
      )
  )



  return { grid, deadEnds }
}
