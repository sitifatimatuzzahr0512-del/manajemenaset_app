import { formatRupiah } from "../utils/formatRupiah";

function Statistik({ totalBarang, totalKategori, totalNilai }) {
  return (
    <div className="statistik">
      <div className="card">
        <h3>Total Barang</h3>
        <h1>{totalBarang} Unit</h1>
      </div>

      <div className="card">
        <h3>Kategori Aset</h3>
        <h1>{totalKategori}</h1>
      </div>

      <div className="card">
        <h3>Nilai Barang</h3>
        <h1>{formatRupiah(totalNilai)}</h1>
      </div>
    </div>
  );
}

export default Statistik;
