import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const OrderConfirmation = () => {
  const { t } = useTranslation();
  const line71 = t("detail.line71");
  const line72 = t("detail.line72");
  const line73 = t("detail.line73");
  const line74 = t("detail.line74");

  return (
    <div className="max-w-screen-2xl mx-auto pt-20">
      <h1 className="text-5xl font-light text-center">{line71}</h1>
      <p className="text-center mt-5 text-lg">{line72}</p>
      <Link
        to="/shop"
        className="text-white bg-secondaryBrown text-center text-xl font-normal tracking-[0.6px] leading-[72px] w-[400px] mx-auto mt-5 h-12 flex items-center justify-center max-md:text-base"
      >
        {line73}
      </Link>
      <Link
        to="/order-history"
        className="text-white bg-secondaryBrown text-center text-xl font-normal tracking-[0.6px] leading-[72px] w-[400px] mx-auto mt-5 h-12 flex items-center justify-center max-md:text-base"
      >
        {line74}
      </Link>
    </div>
  );
};
export default OrderConfirmation;
