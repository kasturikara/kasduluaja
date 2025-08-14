import { type ReactNode } from "react";
import { DeckComponent, HeaderComponent } from "../components";
import { useLocation } from "react-router-dom";

const AdminLayout = ({
  children,
  role,
}: {
  children: ReactNode;
  role: string;
}) => {
  const { pathname } = useLocation();

  return (
    <div className="flex flex-col h-screen">
      {/* header */}
      <HeaderComponent />

      {/* main content */}
      <main className="h-full bg-base-300">{children}</main>

      {/* deck */}
      {pathname === "/" && <DeckComponent role={role} />}
    </div>
  );
};

export default AdminLayout;
