import { useEffect, useState } from "react";
import { getTotalCash } from "../libs/supabase";

const DashboardPages = ({ user }: { user: UserProps }) => {
  const isPrivate = ["admin", "bendahara", "sekretaris"].includes(user.role);

  return isPrivate ? (
    <PrivateDashboard />
  ) : (
    <div className="flex">
      <div className="flex-1 p-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p>Welcome, {user.name}!</p>
      </div>
    </div>
  );
};

const PrivateDashboard = () => {
  const [totalCash, setTotalCash] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchTotalCash = async () => {
      setLoading(true);
      const total = await getTotalCash();
      setTotalCash(total ?? 0);
      setLoading(false);
    };

    fetchTotalCash();
  }, []);

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  return (
    <div className="flex flex-col h-full p-4 space-y-4">
      {/* stat */}
      <div className="py-4 shadow stats bg-primary text-primary-content">
        <div className="stat">
          <div className="stat-title text-base-100">Jumlah Kas</div>
          <div className="stat-value">Rp {totalCash}</div>
        </div>
      </div>

      {/* legend */}
      <div className="flex items-center justify-between gap-8 px-8 py-2 rounded-lg shadow bg-base-100">
        <div className="flex items-center justify-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-success size-5"
          >
            <path
              fillRule="evenodd"
              d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-sm font-semibold">Kas Masuk</span>
        </div>

        <div>|</div>

        <div className="flex items-center justify-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-5 text-error"
          >
            <path
              fillRule="evenodd"
              d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3 10.5a.75.75 0 0 0 0-1.5H9a.75.75 0 0 0 0 1.5h6Z"
              clipRule="evenodd"
            />
          </svg>

          <span className="text-sm font-semibold">Kas Keluar</span>
        </div>
      </div>
    </div>
  );
};

export default DashboardPages;
