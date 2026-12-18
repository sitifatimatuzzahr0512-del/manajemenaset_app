/**
 * Memformat angka menjadi string mata uang Rupiah (contoh: Rp 53.030.000).
 */
export function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}
