import { Link } from "react-router-dom";
import { FaRegEnvelope, FaWhatsapp } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Servicio = () => {
  const { t } = useTranslation();
  const line9 = t("detail.line9");
  const line92 = t("detail.line92");
  const line93 = t("detail.line93");
  const line73 = t("detail.line73");
  const line94 = t("detail.line94");
  const line95 = t("detail.line95");
  return (
    <div className="flex justify-center items-center flex-col py-9 gap-3 mt-24 mx-5 max-[400px]:mx-3">
      <h1 className="text-5xl font-light text-center">{line9}</h1>
      <p className="text-center mt-5 text-lg">{line92}</p>
      <p className="text-center mt-5 text-lg">
        # {line94} # {line95}.
      </p>
      <p className="text-center mt-5 text-lg">
        <FaRegEnvelope size={32} color="#007bff" />
        oaescruz@gmail.com
      </p>
      <p className="text-center mt-5 text-lg">
        <FaWhatsapp size={32} color="#007bff" />
        {line93} 3128466754
      </p>
      <Link
        to="/shop"
        className="text-white bg-secondaryBrown text-center text-xl font-normal tracking-[0.6px] leading-[72px] w-[400px] mx-auto mt-5 h-12 flex items-center justify-center max-md:text-base"
      >
        {line73}
      </Link>
      {/*<Link
        to="/order-history"
        className="text-white bg-secondaryBrown text-center text-xl font-normal tracking-[0.6px] leading-[72px] w-[400px] mx-auto mt-5 h-12 flex items-center justify-center max-md:text-base"
      >
        Consulta el historial y el estado de los pedidos
      </Link>*/}
    </div>
  );
};
export default Servicio;
