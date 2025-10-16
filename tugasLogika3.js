let kamus = ['pro', 'gram', 'merit', 'program', 'it', 'programmer'];
let kataInput = 'programmerit';

function cariSemuaPecahan(kata, kamus) {
  let hasil = [];

  function pecah(sisa, bagian) {
    if (sisa.length === 0) {
      hasil.push(bagian.join(', '));
      return;
    }

    for (let i = 1; i <= sisa.length; i++) {
      let potong = sisa.slice(0, i);
      if (kamus.includes(potong)) {
        pecah(sisa.slice(i), [...bagian, potong]);
      }
    }
  }

  pecah(kata, []);

  return hasil.length > 0 ? hasil : ['<no way>'];
}

console.log(cariSemuaPecahan(kataInput, kamus));
