import { Link } from "react-router-dom";

const NotFoundPages = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen space-y-4 bg-base-200">
      <h1 className="text-2xl font-bold text-center sm:text-4xl">
        404 - Halaman Tidak Ditemukan
      </h1>
      <p className="text-sm text-center">
        Maaf, halaman yang Anda cari tidak ada.
      </p>
      <div className="text-center ">
        <Link to="/" className="btn btn-primary">
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPages;
