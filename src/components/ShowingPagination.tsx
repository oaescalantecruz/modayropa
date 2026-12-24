import { HiChevronUp } from "react-icons/hi2";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../hooks";
import { useTranslation } from "react-i18next";

const ShowingPagination = ({
  page,
  category,
  setCurrentPage,
}: {
  page: number;
  category: string;
  setCurrentPage: (page: number) => void;
}) => {
  const { totalProducts, showingProducts } = useAppSelector(
    (state) => state.shop,
  );
  const navigate = useNavigate();
  const { t } = useTranslation();
  const line20 = t("detail.line20");
  const line24 = t("detail.line24");
  const line25 = t("detail.line25");
  const line31 = t("detail.line31");

  return (
    <div className="px-5 max-[400px]:px-3 mt-12 mb-24">
      <div className="flex flex-col gap-6 justify-center items-center w-1/2 mx-auto max-sm:w-3/4 max-sm:gap-5">
        <p className="text-xl max-sm:text-lg">
          {line24} {showingProducts} {line25} {totalProducts}
        </p>
        <Button
          text={line20}
          mode="white"
          onClick={() => {
            setCurrentPage(page + 1);
            navigate(`/shop${category ? `/${category}` : ""}?page=${page + 1}`);
          }}
        />
        <a
          href="#gridTop"
          className="flex justify-center items-center text-xl gap-2 max-sm:text-lg"
        >
          {line31} <HiChevronUp />
        </a>
      </div>
    </div>
  );
};
export default ShowingPagination;
