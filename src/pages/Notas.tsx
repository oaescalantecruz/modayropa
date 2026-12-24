{
  /*import { Link } from "react-router-dom";*/
}
import { useTranslation } from "react-i18next";
import { FaClipboardList } from "react-icons/fa";

const Notas = () => {
  const { t } = useTranslation();
  const line19 = t("detail.line19");
  const line118 = t("detail.line118");
  const line119 = t("detail.line119");
  const line120 = t("detail.line120");
  const line121 = t("detail.line121");
  const line122 = t("detail.line122");
  const line123 = t("detail.line123");
  const line124 = t("detail.line124");
  const line125 = t("detail.line125");
  const line126 = t("detail.line126");
  const line127 = t("detail.line127");

  return (
    <div className="max-w-screen-2xl mx-auto pt-20">
      <h1 className="text-5xl font-light text-center">
        <FaClipboardList size={32} color="blue" />
        {line19}
      </h1>

      <p className="text-center mt-5 text-lg">
        # {line118} # {line123}.
      </p>
      <p className="text-center mt-5 text-lg">
        # {line119} # {line124}.
      </p>
      <p className="text-center mt-5 text-lg">
        # {line120} # {line125}.
      </p>

      <p className="text-center mt-5 text-lg">
        # {line121} # {line126}.
      </p>

      <p className="text-center mt-5 text-lg">
        # {line122} # {line127}.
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

export default Notas;
