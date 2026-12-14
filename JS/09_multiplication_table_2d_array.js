// Create a 2D array containing multiplication tables from 1 to 10.
function createMultiplicationTable() {
  const table = [];

  for (let i = 1; i <= 10; i++) {
    const row = [];
    for (let j = 1; j <= 10; j++) {
      row.push(i * j);
    }
    table.push(row);
  }

  return table;
}

const table = createMultiplicationTable();

for (let i = 0; i < table.length; i++) {
  console.log(`Table of ${i + 1}:`, table[i].join(" "));
}
