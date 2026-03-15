import { Outlet } from "react-router";

import formImage from "@assets/authentification/form-image-1.png";
import smoni_logo from "@assets/authentification/smoni-logo.png";

const ResetPasswordPage = () => {
  return (
    <div className="w-full h-screen flex flex-col md:flex-row bg-white p-6 items-start justify-between md:relative">
      <div className="md:sticky top-10 w-full h-full lg:w-1/3  flex justify-center items-center">
        <img
          src={formImage}
          alt="Image"
          className="w-full h-full rounded-[20px] object-cover hidden md:block "
        />

        <img
          src={smoni_logo}
          alt="Smoni Logo"
          className="w-[136px] h-auto object-cover md:absolute top-6 left-6 flex justify-center items-center"
        />
      </div>

      <div className="w-full flex flex-col h-full lg:w-2/3 md:overflow-y-auto p-1">
        <Outlet />
      </div>
    </div>
  );
};

export default ResetPasswordPage;