const DashboardPages = ({ user }: { user: UserProps }) => {
  return (
    <div>
      <h1>Hello {user.name}</h1>
      <button
        onClick={() => {
          sessionStorage.removeItem("user");
          localStorage.removeItem("user");
          window.location.href = "/";
        }}
        className="btn"
      >
        Logout
      </button>
    </div>
  );
};

export default DashboardPages;
