import CategoryItem from "./CategoryItem";
import { useTranslation } from "react-i18next";

const CategoriesSection = () => {
  const { t } = useTranslation();

  const line7 = t("detail.line7");
  const Specialedition = t("Specialedition");
  const line14 = t("detail.line14");
  const line15 = t("detail.line15");

  return (
    <div className="max-w-screen-2xl px-5 mx-auto mt-24">
      <h2 className="text-black text-5xl font-normal tracking-[1.56px] max-sm:text-4xl mb-12">
        {line7}
      </h2>
      <div className="flex justify-between flex-wrap gap-y-10">
        <CategoryItem
          categoryTitle={Specialedition}
          image="camiseta.jpg"
          link="special-edition"
        />
        <CategoryItem
          categoryTitle="Jeans"
          image="jeans.png"
          link="luxury-collection"
        />
        <CategoryItem
          categoryTitle={line14}
          image="ropanegra.jpg"
          link="summer-edition"
        />
        <CategoryItem
          categoryTitle={line15}
          image="buso.jpeg"
          link="unique-collection"
        />
      </div>
    </div>
  );
};
export default CategoriesSection;
