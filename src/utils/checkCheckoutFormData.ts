import toast from "react-hot-toast";

export const checkCheckoutFormData = (checkoutData: {
  data: {
    [k: string]: FormDataEntryValue;
  };
  products: ProductInCart[];
  subtotal: number;
}) => {
  if (checkoutData.data?.address === "") {
    toast.error("La dirección es obligatoria");
    return false;
  } else if (checkoutData.data?.apartment === "") {
    toast.error("Se requiere un apartamento");
    return false;
  } else if (checkoutData.data?.cardNumber === "") {
    toast.error("Se requiere el número de tarjeta");
    return false;
  } else if (checkoutData.data?.city === "") {
    toast.error("La ciudad es obligatoria");
    return false;
  } else if (checkoutData.data?.company === "") {
    toast.error("Se requiere la empresa");
    return false;
  } else if (checkoutData.data?.country === "") {
    toast.error("El país es obligatorio");
    return false;
  } else if (checkoutData.data?.cvc === "") {
    toast.error("Se requiere el número CVC");
    return false;
  } else if (checkoutData.data?.emailAddress === "") {
    toast.error("La dirección de correo electrónico es obligatoria");
    return false;
  } else if (checkoutData.data?.expirationDate === "") {
    toast.error("La fecha de vencimiento es obligatoria");
    return false;
  } else if (checkoutData.data?.firstName === "") {
    toast.error("El nombre es obligatorio");
    return false;
  } else if (checkoutData.data?.lastName === "") {
    toast.error("El apellido es obligatorio");
    return false;
  } else if (checkoutData.data?.nameOnCard === "") {
    toast.error("Es obligatorio indicar el nombre que figura en la tarjeta");
    return false;
  } else if (checkoutData.data?.paymentType === "") {
    toast.error("El tipo de pago es obligatorio");
    return false;
  } else if (checkoutData.data?.phone === "") {
    toast.error("Es necesario indicar el número de teléfono");
    return false;
  } else if (checkoutData.data?.postalCode === "") {
    toast.error("El código postal es obligatorio");
    return false;
  } else if (checkoutData.data?.region === "") {
    toast.error("La región es obligatoria");
    return false;
  } else if (checkoutData?.products.length === 0) {
    toast.error("Se requieren productos");
    return false;
  } else if (checkoutData?.subtotal === 0) {
    toast.error("El subtotal es obligatorio");
    return false;
  }

  return true;
};
