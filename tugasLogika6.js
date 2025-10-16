let input = 9831;

function kaprekar(angka) {
  let langkah = 0;
  let hasil = angka;

  while (hasil !== 6174) {
    let str = String(hasil).padStart(4, '0');
    let naik = str.split('').sort().join('');
    let turun = str.split('').sort().reverse().join('');
    hasil = turun - naik;
    langkah++;
  }

  return langkah;
}

let hasilAkhir = kaprekar(input);
console.log(`Konstanta Kaprekar dari ${input} adalah: ${hasilAkhir}`);
