import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  LoaderFunctionArgs,
  useLoaderData,
  useNavigate,
} from "react-router-dom";
import customFetch from "../axios/custom";
import { nanoid } from "nanoid";
import { formatDate } from "../utils/formatDate";
import { useTranslation } from "react-i18next";

export const loader = async ({ params }: LoaderFunctionArgs) => {
  const { id } = params;
  const response = await customFetch(`orders/${id}`);
  return response.data;
};

const SingleOrderHistory = () => {
  const [user] = useState(JSON.parse(localStorage.getItem("user") || "{}"));
  const navigate = useNavigate();
  const singleOrder = useLoaderData() as Order;

  useEffect(() => {
    if (!user?.id) {
      toast.error(line75);
      navigate("/login");
    }
  }, [user, navigate]);
  const { t } = useTranslation();
  const line75 = t("detail.line75");
  const line96 = t("detail.line96");
  const line77 = t("detail.line96");
  const line78 = t("detail.line78");
  const line61 = t("detail.line61");
  const line79 = t("detail.line79");
  const line97 = t("detail.line97");
  const line41 = t("detail.line41");
  const line98 = t("detail.line98");

  return (
    <div className="max-w-screen-2xl mx-auto pt-20 px-5">
      <h1 className="text-3xl font-bold mb-8">{line96}</h1>
      <div className="bg-white border border-gray-200 p-5 overflow-x-auto">
        <h2 className="text-2xl font-semibold mb-4">
          {line77} ID: {singleOrder.id}
        </h2>
        <p className="mb-2">
          {line78}: {formatDate(singleOrder.orderDate)}
        </p>
        <p className="mb-2">Subtotal: ${singleOrder.subtotal}</p>
        <p className="mb-2">{line61}: $8000</p>
        {/*<p className="mb-2">Tax: ${singleOrder.subtotal / 5}</p>*/}
        <p className="mb-2">
          Total: ${(singleOrder.subtotal + 8000).toFixed(0)}
        </p>
        <p className="mb-2">
          {line79}: {singleOrder.orderStatus}
        </p>
        <h3 className="text-xl font-semibold mt-6 mb-4">Items</h3>
        <table className="singleOrder-table min-w-full bg-white border border-gray-200">
          <thead>
            <tr>
              <th className="py-3 px-4 border-b">{line97}</th>
              <th className="py-3 px-4 border-b">{line41}</th>
              <th className="py-3 px-4 border-b">{line98}</th>
            </tr>
          </thead>
          <tbody>
            {singleOrder.products.map((product) => (
              <tr key={nanoid()}>
                <td className="py-3 px-4 border-b">{product?.title}</td>
                <td className="py-3 px-4 border-b text-center">
                  {product?.quantity}
                </td>
                <td className="py-3 px-4 border-b text-right">
                  ${product?.price.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SingleOrderHistory;
