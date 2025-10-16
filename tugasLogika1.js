let angka = [2, 7, 11, 15]
let target = 19;
let ketemu = false;

for (let i = 0; i < angka.length; i++) {
  for (let j = i + 1; j < angka.length; j++) {
    if (angka[i] + angka[j] === target) {
      console.log([i, j]);
      ketemu = true;
    }
  }
}
if (!ketemu) console.log("Tidak ada");