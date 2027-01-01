import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { useTranslation } from "react-i18next";

{
  /*import { FaTiktok } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaPinterestP } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa6";*/
}

const SocialMediaFooter = () => {
  const { t } = useTranslation();

  const line23 = t("detail.line23");
  return (
    <div className="mx-auto max-w-screen-2xl">
      <div className="bg-secondaryBrown flex justify-center items-center flex-col py-9 gap-3 mt-24 mx-5 max-[400px]:mx-3">
        <p className="text-base text-white font-light">{line23}:</p>
        <div className="flex gap-2 text-white">
          <a
            href="https://www.facebook.com/profile.php?id=61598428618059"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebookF className="w-3" />
          </a>
          <a
            href="https://www.instagram.com/oaescruz/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="w-4" />
          </a>

          {/*<FaTiktok className="w-4" />
          <FaLinkedinIn className="w-4" />
          <FaPinterestP className="w-4" />
          <FaYoutube className="w-4" />*/}
        </div>
      </div>
    </div>
  );
};
export default SocialMediaFooter;
