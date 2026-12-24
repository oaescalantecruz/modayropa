import { useAppSelector } from "../hooks";
import { useTranslation } from "react-i18next";

const ShopFilterAndSort = ({
  sortCriteria,
  setSortCriteria,
}: {
  sortCriteria: string;
  setSortCriteria: (value: string) => void;
}) => {
  const { showingProducts, totalProducts } = useAppSelector(
    (state) => state.shop,
  );

  const { t } = useTranslation();

  const line24 = t("detail.line24");
  const line25 = t("detail.line25");
  const line26 = t("detail.line26");
  const line27 = t("detail.line27");
  const line28 = t("detail.line28");
  const line29 = t("detail.line29");
  const line30 = t("detail.line30");

  return (
    <div className="flex justify-between items-center px-5 max-sm:flex-col max-sm:gap-5">
      <p className="text-lg">
        {line24} 1–{showingProducts} {line25} {totalProducts} {line26}
      </p>
      <div className="flex gap-3 items-center">
        <p>{line27}:</p>
        <div className="relative">
          <select
            className="border border-[rgba(0,0,0,0.40)] px-2 py-1"
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setSortCriteria(e.target.value)
            }
            value={sortCriteria}
          >
            <option value="default">Default</option>
            <option value="popularity">{line28}</option>
            <option value="price-asc">{line29}</option>
            <option value="price-desc">{line30}</option>
          </select>
        </div>
      </div>
    </div>
  );
};
export default ShopFilterAndSort;
