import { useState, useRef } from "react";
import Header from "./components/Header";
import Statistik from "./components/Statistik";
import DaftarBarang from "./components/DaftarBarang";
import "./App.css";

function App() {
  // Data dummy inventaris barang (10 item x 2 unit = 20 unit, total Rp 53.030.000)
  const dataBarang = [
    // Komputer (KMP-001 s.d. KMP-004)
    {
      kode: "KMP-001",
      nama: "Laptop Kantor Core i5",
      kategori: "Komputer",
      stok: 2,
      harga: 8500000,
    },
    {
      kode: "KMP-002",
      nama: "Monitor LED 24 Inch",
      kategori: "Komputer",
      stok: 2,
      harga: 2250000,
    },
    {
      kode: "KMP-003",
      nama: "Printer Laserjet",
      kategori: "Komputer",
      stok: 2,
      harga: 3100000,
    },
    {
      kode: "KMP-004",
      nama: "PC Desktop All-in-One",
      kategori: "Komputer",
      stok: 2,
      harga: 7400000,
    },
    // ATK (ATK-001 s.d. ATK-003)
    {
      kode: "ATK-001",
      nama: "Kertas HVS A4 (1 Dus)",
      kategori: "ATK",
      stok: 2,
      harga: 250000,
    },
    {
      kode: "ATK-002",
      nama: "Tinta Printer Original",
      kategori: "ATK",
      stok: 2,
      harga: 320000,
    },
    {
      kode: "ATK-003",
      nama: "Paket Alat Tulis Kantor",
      kategori: "ATK",
      stok: 2,
      harga: 145000,
    },
    // Furnitur (FNT-001 s.d. FNT-003)
    {
      kode: "FNT-001",
      nama: "Meja Kerja Minimalis",
      kategori: "Furnitur",
      stok: 2,
      harga: 1500000,
    },
    {
      kode: "FNT-002",
      nama: "Kursi Kantor Ergonomis",
      kategori: "Furnitur",
      stok: 2,
      harga: 1250000,
    },
    {
      kode: "FNT-003",
      nama: "Lemari Arsip Besi",
      kategori: "Furnitur",
      stok: 2,
      harga: 1800000,
    },
  ];

  const [keyword, setKeyword] = useState("");
  const [kategori, setKategori] = useState("Semua");
  const [tampilkanDetail, setTampilkanDetail] = useState(true);
  const searchRef = useRef(null);

  // Filter berdasarkan kode/nama barang dan kategori
  const barangFiltered = dataBarang.filter((item) => {
    const cocokKode =
      item.kode.toLowerCase().includes(keyword.toLowerCase()) ||
      item.nama.toLowerCase().includes(keyword.toLowerCase());

    const cocokKategori =
      kategori === "Semua" || item.kategori === kategori;

    return cocokKode && cocokKategori;
  });

  // Kalkulasi total unit dan total valuasi aset dengan reduce()
  const totalBarang = dataBarang.reduce(
    (total, item) => total + item.stok,
    0
  );

  const totalNilaiBarang = dataBarang.reduce(
    (total, item) => total + item.stok * item.harga,
    0
  );

  const handleSemuaBarang = () => {
    setKeyword("");
    setKategori("Semua");
    searchRef.current.focus();
  };

  return (
    <div className="container">
      <Header />

      <Statistik
        totalBarang={totalBarang}
        totalKategori={3}
        totalNilai={totalNilaiBarang}
      />

      <div className="content">
        <h2>Daftar Inventaris Barang</h2>

        <div className="filter-container">
          <input
            ref={searchRef}
            type="text"
            placeholder="Cari kode atau nama barang..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />

          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
          >
            <option value="Semua">Semua Kategori</option>
            <option value="Komputer">Komputer</option>
            <option value="ATK">ATK</option>
            <option value="Furnitur">Furnitur</option>
          </select>

          <button onClick={handleSemuaBarang}>
            Semua Barang
          </button>
        </div>

        <button
          className="btn-toggle"
          onClick={() => setTampilkanDetail(!tampilkanDetail)}
        >
          {tampilkanDetail
            ? "Sembunyikan Detail"
            : "Tampilkan Detail"}
        </button>

        <DaftarBarang
          barang={barangFiltered}
          tampilkanDetail={tampilkanDetail}
        />

        <p className="summary">
          Data ditemukan: {barangFiltered.length} jenis barang
        </p>
      </div>
    </div>
  );
}

export default App;
