import { formatCategoryName } from "../utils/formatCategoryName";
import { useTranslation } from "react-i18next";

const ShopBanner = ({ category }: { category: string }) => {
  const { t } = useTranslation();

  const line22 = t("detail.line22");

  return (
    <div className="bg-secondaryBrown text-white py-10 flex justify-center items-center mx-5 my-10">
      <h1 className="text-3xl max-sm:text-2xl">
        {category ? formatCategoryName(category) : line22}
      </h1>
    </div>
  );
};
export default ShopBanner;
