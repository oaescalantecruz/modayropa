{
  /*import { Link } from "react-router-dom";*/
}
import { useTranslation } from "react-i18next";

const History = () => {
  const { t } = useTranslation();
  const line12 = t("detail.line12");
  const line114 = t("detail.line114");

  return (
    <div className="max-w-screen-2xl mx-auto pt-20">
      <h1 className="text-5xl font-light text-center">{line12}</h1>

      <p className="text-center mt-5 text-lg"># {line114}. #</p>

      {/*<Link
        to="/order-history"
        className="text-white bg-secondaryBrown text-center text-xl font-normal tracking-[0.6px] leading-[72px] w-[400px] mx-auto mt-5 h-12 flex items-center justify-center max-md:text-base"
      >
        Consulta el historial y el estado de los pedidos
      </Link>*/}
    </div>
  );
};

export default History;
