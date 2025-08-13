import { AdminRoutes, PublicRoutes } from "./routes";

function App() {
  const user = JSON.parse(
    sessionStorage.getItem("user") || localStorage.getItem("user") || "{}"
  );

  if (!user || !user.id) {
    return <PublicRoutes />;
  } else if (user.role === "admin") {
    return <AdminRoutes user={user} />;
  } else {
    return (
      <div>Access denied. You do not have permission to view this page.</div>
    );
  }
}

export default App;
