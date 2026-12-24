/* eslint-disable react-hooks/rules-of-hooks */
import toast from "react-hot-toast";
//import { useTranslation } from "react-i18next";

export const checkUserProfileFormData = (data: {
  [k: string]: FormDataEntryValue;
}) => {
  const { name, lastname, email, password } = data;

  if (
    name &&
    lastname &&
    email &&
    password &&
    name === "" &&
    lastname === "" &&
    email === "" &&
    password === ""
  ) {
    //const { t } = useTranslation();
    //const line129 = t("detail.line129");
    toast.error("Por favor, completa todos los campos");

    return false;
  }

  return true;
};
