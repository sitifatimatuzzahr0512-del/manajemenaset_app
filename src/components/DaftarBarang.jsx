import { formatRupiah } from "../utils/formatRupiah";

function DaftarBarang({ barang, tampilkanDetail }) {
  return (
    <table>
      <thead>
        <tr>
          <th>No</th>
          <th>Kode Barang</th>
          <th>Nama Barang</th>

          {tampilkanDetail && (
            <>
              <th>Kategori</th>
              <th>Stok</th>
              <th>Harga Satuan</th>
              <th>Total Nilai</th>
            </>
          )}
        </tr>
      </thead>

      <tbody>
        {barang.length === 0 ? (
          <tr>
            <td
              colSpan={tampilkanDetail ? 7 : 3}
              className="empty"
            >
              Data barang tidak ditemukan
            </td>
          </tr>
        ) : (
          barang.map((item, index) => (
            <tr key={item.kode}>
              <td>{index + 1}</td>
              <td>{item.kode}</td>
              <td>{item.nama}</td>

              {tampilkanDetail && (
                <>
                  <td>{item.kategori}</td>
                  <td>{item.stok} Unit</td>
                  <td>{formatRupiah(item.harga)}</td>
                  <td>{formatRupiah(item.stok * item.harga)}</td>
                </>
              )}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default DaftarBarang;
