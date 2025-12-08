process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  console.log(computeCephalopodMath(chunk));
});

function computeCephalopodMath(input) {
  // Split input into lines
  const lines = input
    .trim()
    .split("\r\n")
    .map((line) => line.split(""));

  const numRows = lines.length;
  const numCols = lines[0].length;

  const blocks = [];
  let inBlock = false;
  let blockStart = 0;

  for (let col = 0; col <= numCols; col++) {
    const isEmpty = col === numCols || lines.some((row) => row[col] !== " ");
    if (col === numCols || lines.every((row) => row[col] === " ")) {
      if (inBlock) {
        blocks.push([blockStart, col - 1]);
        inBlock = false;
      }
    } else {
      if (!inBlock) {
        blockStart = col;
        inBlock = true;
      }
    }
  }

  let grandTotal = 0;

  for (const [startCol, endCol] of blocks) {
    const columns = [];
    for (let col = endCol; col >= startCol; col--) {
      let numStr = "";
      for (let row = 0; row < numRows - 1; row++) {
        if (lines[row][col] && lines[row][col] !== " ")
          numStr += lines[row][col];
      }
      if (numStr) columns.push(parseInt(numStr, 10));
    }

    let operator = null;
    for (let col = startCol; col <= endCol; col++) {
      const char = lines[numRows - 1][col];
      if (char !== " ") {
        operator = char;
        break;
      }
    }

    let blockResult = columns[0];
    if (operator === "+") {
      for (let i = 1; i < columns.length; i++) blockResult += columns[i];
    } else if (operator === "*") {
      for (let i = 1; i < columns.length; i++) blockResult *= columns[i];
    }

    grandTotal += blockResult;
  }

  return grandTotal;
}
