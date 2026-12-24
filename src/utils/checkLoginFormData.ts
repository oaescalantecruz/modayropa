import toast from "react-hot-toast";

export const checkLoginFormData = (data: {
  [k: string]: FormDataEntryValue;
}) => {
  if (data?.email === "" || data?.password === "") {
    toast.error("Por favor, diligenciar todos los campos");
    return false;
  }
  return true;
};
