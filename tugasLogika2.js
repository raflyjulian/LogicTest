let dictionary = ["hot", "dot", "dog", "lot", "log"];

let start = "hit";
let end = "dig";

function bedaSatuHuruf(kata1, kata2) {
  if (kata1.length !== kata2.length) return false;
  let beda = 0;
  for (let i = 0; i < kata1.length; i++) {
    if (kata1[i] !== kata2[i]) beda++;
  }
  return beda === 1;
}

function cariJalur(start, end, dictionary) {
  let queue = [[start]]; 
  let visited = new Set(); 

  while (queue.length > 0) {
    let path = queue.shift();
    let lastWord = path[path.length - 1];

    if (lastWord === end) {
      return path.join(" ");
    }

    for (let word of dictionary) {
      if (!visited.has(word) && bedaSatuHuruf(lastWord, word)) {
        visited.add(word);
        queue.push([...path, word]);
      }
    }
  }

  return "<no way>";
}

console.log(cariJalur(start, end, dictionary));
