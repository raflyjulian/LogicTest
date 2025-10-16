let input = 6;
function palindromeTerbesar(n) {
  let batasAtas = Math.pow(10, n) - 1;
  let batasBawah = Math.pow(10, n - 1);
  let terbesar = 0;

  for (let i = batasAtas; i >= batasBawah; i--) {
    for (let j = i; j >= batasBawah; j--) {
      let hasil = i * j;
      if (hasil <= terbesar) break;

      let str = hasil.toString();
      if (str === str.split('').reverse().join('')) {
        terbesar = hasil;
      }
    }
  }
  return terbesar;
}

let hasil = palindromeTerbesar(input);
console.log(`Palindrome terbesar dari ${input} digit adalah: ${hasil}`);
