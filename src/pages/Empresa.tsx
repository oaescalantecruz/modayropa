{
  /*import { Link } from "react-router-dom";*/
}
import { FaBuilding } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Empresa = () => {
  const { t } = useTranslation();
  const line113 = t("detail.line113");
  const line11 = t("detail.line11");

  return (
    <div className="max-w-screen-2xl mx-auto pt-20">
      <h1 className="text-5xl font-light text-center">
        <FaBuilding size={32} color="#007bff" /> {line11}
      </h1>

      <p className="text-center mt-5 text-lg"># {line113}. #</p>

      {/*<Link
        to="/order-history"
        className="text-white bg-secondaryBrown text-center text-xl font-normal tracking-[0.6px] leading-[72px] w-[400px] mx-auto mt-5 h-12 flex items-center justify-center max-md:text-base"
      >
        Consulta el historial y el estado de los pedidos
      </Link>*/}
    </div>
  );
};

export default Empresa;
