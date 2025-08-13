import { type ReactNode } from "react";

const AdminLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
      <header>header</header>
      {/* sidebar in desktop */}
      <aside>sidebar</aside>

      {/* main content */}
      <main>{children}</main>

      {/* footer */}
      <div>footer</div>
    </div>
  );
};

export default AdminLayout;
