import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components";
import { checkLoginFormData } from "../utils/checkLoginFormData";
import customFetch from "../axios/custom";
import toast from "react-hot-toast";
import { useEffect } from "react";
import { setLoginStatus } from "../features/auth/authSlice";
import { store } from "../store";
import { useTranslation } from "react-i18next";

const Login = () => {
  const { t } = useTranslation();
  const line64 = t("detail.line64");
  const line65 = t("detail.line65");
  const line66 = t("detail.line66");
  const line67 = t("detail.line67");
  const line68 = t("detail.line68");
  const line69 = t("detail.line69");
  const line37 = t("detail.line37");
  const line70 = t("detail.line70");

  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Get form data
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    // Check if form data is valid
    if (!checkLoginFormData(data)) return;

    // Check if user with the email and password exists
    const users = await customFetch.get("/users");
    let userId: number = 0; // Initialize userId with a default value
    const userExists = users.data.some(
      (user: { id: number; email: string; password: string }) => {
        if (user.email === data.email) {
          userId = user.id;
        }
        return user.email === data.email && user.password === data.password;
      },
    );

    // if user exists, show success message
    if (userExists) {
      toast.success(line64);
      localStorage.setItem("user", JSON.stringify({ ...data, id: userId }));
      store.dispatch(setLoginStatus(true));
      navigate("/user-profile");
      return;
    } else {
      toast.error(line65);
    }
  };

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      toast.success(line66);
      navigate("/user-profile");
    }
  }, [navigate]);

  return (
    <div className="max-w-screen-2xl mx-auto pt-24 flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="max-w-5xl mx-auto flex flex-col gap-5 max-sm:gap-3 items-center justify-center max-sm:px-5"
      >
        <h2 className="text-5xl text-center mb-5 font-thin max-md:text-4xl max-sm:text-3xl max-[450px]:text-xl max-[450px]:font-normal">
          {line67}:
        </h2>
        <div className="flex flex-col gap-2 w-full">
          <div className="flex flex-col gap-1">
            <label htmlFor="name">Email</label>
            <input
              type="email"
              className="bg-white border border-black text-xl py-2 px-3 w-full outline-none max-[450px]:text-base"
              placeholder={line68}
              name="email"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="name">Password</label>
            <input
              type="password"
              className="bg-white border border-black text-xl py-2 px-3 w-full outline-none max-[450px]:text-base"
              placeholder={line69}
              name="password"
            />
          </div>
        </div>
        <Button type="submit" text="Login" mode="brown" />
        <Link
          to="/register"
          className="text-xl max-md:text-lg max-[450px]:text-sm"
        >
          {line70} <span className="text-secondaryBrown">{line37}</span>
        </Link>
      </form>
    </div>
  );
};
export default Login;
