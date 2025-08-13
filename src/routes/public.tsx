import { Route, Routes } from "react-router-dom";
import { NotFoundPages, SignInPages } from "../pages";

const PublicRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<SignInPages />} />

      <Route path="*" element={<NotFoundPages />} />
    </Routes>
  );
};

export default PublicRoutes;
