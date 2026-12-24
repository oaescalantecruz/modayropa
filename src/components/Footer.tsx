import { Link } from "react-router-dom";
import SocialMediaFooter from "./SocialMediaFooter";
import LanguageSelector from "./LanguageSelector";
import { HiChevronDown } from "react-icons/hi2";
import { useTranslation } from "react-i18next";

{
  /*import { useLingoContext } from "@lingo.dev/compiler/react";*/
}
//import { LanguageSwitcher } from "./LanguageSwitcher";

const Footer = () => {
  const { t } = useTranslation();

  const Specialedition = t("Specialedition");
  const line1 = t("detail.line1");
  const line8 = t("detail.line8");
  const line9 = t("detail.line9");
  const line10 = t("detail.line10");
  const line11 = t("detail.line11");
  const line12 = t("detail.line12");
  const line13 = t("detail.line13");
  const line14 = t("detail.line14");
  const line15 = t("detail.line15");
  const line16 = t("detail.line16");
  const line17 = t("detail.line17");
  const line18 = t("detail.line18");
  const line19 = t("detail.line19");
  return (
    <>
      <SocialMediaFooter />
      <footer className="max-w-screen-2xl mx-auto border-b-8 border-secondaryBrown px-5 max-[400px]:px-3">
        <div className="flex justify-center gap-24 text-center mt-12 max-[800px]:flex-col max-[800px]:gap-10">
          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-bold max-sm:text-xl">{line8}</h3>
            <Link to={`/servicio/`} className="text-lg max-sm:text-base">
              {line9}
            </Link>
            {/*<p className="text-lg max-sm:text-base">Free Insurance</p>*/}
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-bold max-sm:text-xl">{line10}</h3>
            <Link to={`/empresa/`} className="text-lg max-sm:text-base">
              {line11}
            </Link>
            {/*<p className="text-lg max-sm:text-base">The Excellence</p>
            <p className="text-lg max-sm:text-base">International Awards</p>*/}
            <Link to={`/history/`} className="text-lg max-sm:text-base">
              {line12}
            </Link>
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-bold max-sm:text-xl">{line13}</h3>
            <Link
              to={`/shop/special-edition/`}
              className="text-lg max-sm:text-base"
            >
              {Specialedition}
            </Link>
            <Link
              to={`/shop/summer-edition/`}
              className="text-lg max-sm:text-base"
            >
              {line14}
            </Link>
            <Link
              to={`/shop/unique-collection/`}
              className="text-lg max-sm:text-base"
            >
              {line15}
            </Link>
          </div>
        </div>
        <div className="text-2xl flex flex-col text-center gap-8 my-20">
          <p className="flex justify-center items-center text-2xl gap-2 max-sm:text-xl">
            Worldwide / <HiChevronDown />
            <LanguageSelector />
          </p>
          {/*<LanguageSwitcher />*/}
          <Link
            to="/"
            className="text-6xl font-light text-center max-sm:text-5xl"
          >
            {line1}
          </Link>
          <p className="text-base text-center max-sm:text-sm">{line16} ©2026</p>
          <ul className="flex justify-center items-center gap-7 text-base max-sm:text-sm max-[350px]:flex-col max-[350px]:gap-5">
            <Link to={`/cookies/`} className="text-lg max-sm:text-base">
              <li>{line17}</li>
            </Link>
            <Link to={`/politicas/`} className="text-lg max-sm:text-base">
              <li>{line18}</li>
            </Link>

            <Link to={`/notas/`} className="text-lg max-sm:text-base">
              <li>{line19}</li>
            </Link>
          </ul>
        </div>
      </footer>
    </>
  );
};
export default Footer;
