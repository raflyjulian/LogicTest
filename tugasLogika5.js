let hargaSaham = [5, 6, 15, 3, 10, 22, 15];

function cariProfitTertinggi(harga) {
  if (harga.length < 2) return "Data tidak cukup";

  let hargaBeli = harga[0];
  let profitTertinggi = 0;

  for (let i = 1; i < harga.length; i++) {
    if (harga[i] < hargaBeli) {
      hargaBeli = harga[i];
    } else {
      let profit = harga[i] - hargaBeli;
      if (profit > profitTertinggi) {
        profitTertinggi = profit;
      }
    }
  }

  return profitTertinggi > 0 ? profitTertinggi : "Harga selalu turun";
}

console.log("Profit tertinggi:", cariProfitTertinggi(hargaSaham));
