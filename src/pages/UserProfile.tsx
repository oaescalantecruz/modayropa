import { useEffect, useState } from "react";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import customFetch from "../axios/custom";
import { checkUserProfileFormData } from "../utils/checkUserProfileFormData";
import { setLoginStatus } from "../features/auth/authSlice";
import { store } from "../store";
import { useTranslation } from "react-i18next";

const UserProfile = () => {
  const { t } = useTranslation();
  const line75 = t("detail.line75");
  const line48 = t("detail.line48");
  const line86 = t("detail.line86");
  const line87 = t("detail.line87");
  const line51 = t("detail.line51");
  const line68 = t("detail.line68");
  const line69 = t("detail.line69");
  const line76 = t("detail.line76");
  const line108 = t("detail.line108");
  const line109 = t("detail.line109");
  const line110 = t("detail.line110");
  const line111 = t("detail.line111");
  const line112 = t("detail.line112");

  const navigate = useNavigate();
  const [user, setUser] = useState<User>();

  const logout = () => {
    toast.error(line108);
    localStorage.removeItem("user");
    store.dispatch(setLoginStatus(false));
    navigate("/login");
  };

  const fetchUser = async (userId: number | string) => {
    const response = await customFetch(`/users/${userId}`);
    setUser(response.data);
  };

  const updateUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Get form data
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    // Check if form data is valid
    if (!checkUserProfileFormData(data)) return;
    const userId = JSON.parse(localStorage.getItem("user") || "{}").id;
    if (userId) {
      try {
        await customFetch.put(`/users/${userId}`, data);
      } catch (e) {
        toast.error(line109);
        return;
      }
      toast.success(line110);
    } else {
      toast.error(line75);
      navigate("/login");
    }
  };

  useEffect(() => {
    const userId = JSON.parse(localStorage.getItem("user") || "{}").id;
    if (!userId) {
      toast.error(line75);
      navigate("/login");
    } else {
      fetchUser(userId);
    }
  }, [navigate]);
  return (
    <div className="max-w-screen-lg mx-auto mt-24 px-5">
      <h1 className="text-3xl font-bold mb-8">{line111}</h1>
      <form className="flex flex-col gap-6" onSubmit={updateUser}>
        <div className="flex flex-col gap-1">
          <label htmlFor="firstname">{line48}</label>
          <input
            type="text"
            className="bg-white border border-black text-xl py-2 px-3 w-full outline-none max-[450px]:text-base"
            placeholder={line86}
            id="firstname"
            name="name"
            defaultValue={user?.name}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="lastname">{line51}</label>
          <input
            type="text"
            className="bg-white border border-black text-xl py-2 px-3 w-full outline-none max-[450px]:text-base"
            placeholder={line87}
            id="lastname"
            name="lastname"
            defaultValue={user?.lastname}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            className="bg-white border border-black text-xl py-2 px-3 w-full outline-none max-[450px]:text-base"
            placeholder={line68}
            id="email"
            name="email"
            defaultValue={user?.email}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            className="bg-white border border-black text-xl py-2 px-3 w-full outline-none max-[450px]:text-base"
            placeholder={line69}
            id="password"
            name="password"
            defaultValue={user?.password}
          />
        </div>
        <Button type="submit" text={line112} mode="brown" />
        <Link
          to="/order-history"
          className="bg-white text-black text-center text-xl border border-blue-400 font-normal tracking-[0.6px] leading-[72px] w-full h-12 flex items-center justify-center max-md:text-base"
        >
          {line76}
        </Link>
        <Button onClick={logout} text="Logout" mode="white" />
      </form>
    </div>
  );
};

export default UserProfile;
