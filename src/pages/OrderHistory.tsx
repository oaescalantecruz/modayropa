import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import customFetch from "../axios/custom";
import { formatDate } from "../utils/formatDate";
import { useTranslation } from "react-i18next";

export const loader = async () => {
  try {
    const response = await customFetch.get("/orders");

    return response.data;
  } catch (error) {
    console.error("Failed to fetch orders:", error);
    return [];
  }
};

const OrderHistory = () => {
  const [user] = useState(JSON.parse(localStorage.getItem("user") || "{}"));
  const orders = useLoaderData() as Order[];

  const navigate = useNavigate();
  const { t } = useTranslation();
  const line75 = t("detail.line75");
  const line76 = t("detail.line76");
  const line77 = t("detail.line77");
  const line78 = t("detail.line78");
  const line79 = t("detail.line79");
  const line80 = t("detail.line80");
  const line81 = t("detail.line81");

  useEffect(() => {
    if (!user?.id) {
      toast.error(line75);
      navigate("/login");
    }
  }, [user, navigate]);

  return (
    <div className="max-w-screen-2xl mx-auto pt-20 px-5">
      <h1 className="text-3xl font-bold mb-8">{line76}</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200">
          <thead>
            <tr>
              <th className="py-3 px-4 border-b">{line77} ID</th>
              <th className="py-3 px-4 border-b">{line78}</th>
              <th className="py-3 px-4 border-b">Total</th>
              <th className="py-3 px-4 border-b">{line79}</th>
              <th className="py-3 px-4 border-b">{line80}</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(
              (order) =>
                order?.user &&
                order.user.id === user.id && (
                  <tr key={order.id}>
                    <td className="py-3 px-4 border-b text-center">
                      {order.id}
                    </td>
                    <td className="py-3 px-4 border-b text-center">
                      {formatDate(order.orderDate)}
                    </td>
                    <td className="py-3 px-4 border-b text-center">
                      ${order.subtotal}
                    </td>
                    <td className="py-3 px-4 border-b text-center">
                      {order.orderStatus}
                    </td>
                    <td className="py-3 px-4 border-b text-center">
                      <Link
                        to={`/order-history/${order.id}`}
                        className="text-blue-500 hover:underline"
                      >
                        {line81}
                      </Link>
                    </td>
                  </tr>
                ),
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderHistory;
