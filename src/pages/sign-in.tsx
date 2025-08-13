import { useEffect, useState } from "react";
import { getAuth } from "../libs/supabase";

const SignInPages = () => {
  const [splashScreenActive, setSplashScreenActive] = useState<boolean>(true);
  const [fadeOut, setFadeOut] = useState<boolean>(false);

  // credentials
  const [credentials, setCredentials] = useState<{
    username: string;
    password: string;
  }>({
    username: "",
    password: "",
  });
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fadeInTimer = setTimeout(() => {
      setFadeOut(true);

      const fadeOutTimer = setTimeout(() => {
        setSplashScreenActive(false);
      }, 1000);
      return () => clearTimeout(fadeOutTimer);
    }, 2000);

    return () => clearTimeout(fadeInTimer);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setCredentials((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      const res = await getAuth({ credentials, rememberMe });
      if (!res) throw new Error("Authentication failed");

      setTimeout(() => {
        window.location.href = "/";
      }, 700);
    } catch (error) {
      console.error("Authentication error:", error);
      setError("Invalid username or password. Please try again.");
    } finally {
      setLoading(false);
      setCredentials({ username: "", password: "" });
      setRememberMe(false);
      setTimeout(() => {
        setError(null);
      }, 5000);
    }
  };

  if (splashScreenActive) {
    return <SplashScreen fadeOut={fadeOut} />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-primary">
      {/* title */}
      <h1 className="px-4 py-12 text-3xl font-bold text-center text-primary-content">
        KasDuluAja
      </h1>

      {/* sign in form */}
      <div className="flex flex-col flex-grow rounded-t-3xl bg-base-200">
        <div className="flex flex-col flex-grow w-full max-w-md px-6 py-8 mx-auto space-y-8">
          <div className="">
            <h2 className="text-2xl font-bold text-center text-primary">
              Selamat Datang
            </h2>
            <p className="mt-2 text-sm text-center text-gray-600">
              Masukkan detail akun anda
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col flex-grow space-y-6"
          >
            <label className="input">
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
                  d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                />
              </svg>

              <input
                type="text"
                id="username"
                className="grow"
                placeholder="username"
                value={credentials.username}
                onChange={handleInputChange}
                required
              />
            </label>

            <label className="input">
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
                  d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
                />
              </svg>
              <input
                type="password"
                id="password"
                className="grow"
                placeholder="password"
                value={credentials.password}
                onChange={handleInputChange}
                required
              />
            </label>

            <label className="px-2 label">
              <input
                type="checkbox"
                id="remember-me"
                className="checkbox checkbox-primary checkbox-sm"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                aria-label="Remember me"
              />
              <span className="label-text">Ingat saya</span>
            </label>

            <button
              type="submit"
              className="tracking-wider btn btn-primary"
              disabled={loading}
            >
              Masuk
            </button>
          </form>
        </div>
      </div>

      {/* toast */}
      {error && (
        <div className="toast toast-top toast-end">
          <div className="alert alert-error">
            <span>{error}</span>
          </div>
        </div>
      )}
    </div>
  );
};

const SplashScreen = ({ fadeOut }: { fadeOut: boolean }) => {
  return (
    <div
      className={`bg-neutral flex items-center justify-center h-screen transition-opacity duration-1000 ease-in-out ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="space-y-2 text-center sm:space-y-4">
        <h1 className="text-2xl font-bold sm:text-6xl text-primary-content">
          Welcome to KasDuluAja
        </h1>
        <p className="text-neutral-content sm:text-3xl">
          Your journey starts here.
        </p>
      </div>
    </div>
  );
};

export default SignInPages;
