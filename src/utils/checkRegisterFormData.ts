/* eslint-disable react-hooks/rules-of-hooks */
import toast from "react-hot-toast";
//import { useTranslation } from "react-i18next";

export const checkRegisterFormData = (data: {
  [k: string]: FormDataEntryValue;
}): boolean => {
  if (data?.name === "") {
    toast.error("Por favor, introduzca su nombre");
    return false;
  } else if (data?.lastname === "") {
    toast.error("Por favor, introduzca su apellido");
    return false;
  } else if (data?.email === "") {
    toast.error("Por favor, ingresar email");
    return false;
  } else if (data?.password === "") {
    toast.error("Por favor, ingresar password");
    return false;
  } else if (data?.password !== data?.confirmPassword) {
    toast.error("Contraseñas no coinciden");
    return false;
  }
  return true;
};
