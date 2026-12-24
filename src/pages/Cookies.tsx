{
  /*import { Link } from "react-router-dom";*/
}
//import { useTranslation } from "react-i18next";
import { useTranslation } from "react-i18next";

const Cookies = () => {
  const { t } = useTranslation();
  const line17 = t("detail.line17");
  const line117 = t("detail.line117");

  //const { t } = useTranslation();
  //const line64 = t("detail.line64");
  return (
    <div className="flex justify-center items-center gap-7 text-base max-sm:text-sm max-[350px]:flex-col max-[350px]:gap-5">
      <h1 className="text-5xl font-light text-center">{line17}</h1>

      <p className="text-center mt-5 text-lg">
        # {line17} # **{line117}.
      </p>

      {/*<Link
        to="/order-history"
        className="text-white bg-secondaryBrown text-center text-xl font-normal tracking-[0.6px] leading-[72px] w-[400px] mx-auto mt-5 h-12 flex items-center justify-center max-md:text-base"
      >
        Consulta el historial y el estado de los pedidos
      </Link>*/}
    </div>
  );
};

export default Cookies;
