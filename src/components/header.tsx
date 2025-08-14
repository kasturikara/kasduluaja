import { useLocation } from "react-router-dom";

const HeaderComponent = () => {
  const { pathname } = useLocation();

  return (
    <div
      className={`w-full grid bg-base-100 p-2 ${
        pathname === "/" ? "grid-cols-1" : "grid-cols-3"
      }`}
    >
      {/* left */}
      {pathname !== "/" && (
        <div className="flex items-center justify-start">
          <button
            onClick={() => window.history.back()}
            className="btn btn-xs btn-ghost"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
              />
            </svg>
          </button>
        </div>
      )}

      {/* center */}
      <div className="font-bold text-center">KasDuluAja</div>

      {/* right */}
      {pathname !== "/" && <div className=""> </div>}
    </div>
  );
};

export default HeaderComponent;
