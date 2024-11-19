import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const StockDummyDetailPage = () => {
  const { stockTicker } = useParams();
  const [stockDetails, setStockDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStockDetails = async () => {
      try {
        const response = await fetch(
          `https://web-production-d96b.up.railway.app/api/stock-details/${stockTicker}/`
        );
        if (!response.ok) throw new Error("Failed to fetch stock details");
        const data = await response.json();
        setStockDetails(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchStockDetails();
  }, [stockTicker]);

  if (loading) return <div>Loading stock details...</div>;
  if (error) return <div>Error: {error}</div>;

  const { stock_detail, stock_chart } = stockDetails;

  return (
    <div className="p-4 max-w-lg mx-auto bg-gray-800 text-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">{stock_detail.stock_name}</h1>
      <div className="mb-2">
        <strong>Symbol:</strong> {stock_detail.stock_ticker}
      </div>
      <div className="mb-2">
        <strong>Exchange:</strong> {stock_detail.stock_exchange}
      </div>
      <div className="mb-2">
        <strong>Country:</strong> {stock_detail.stock_country}
      </div>
      {stock_chart && (
        <div className="mt-4">
          <h2 className="text-lg font-semibold">Stock Chart</h2>
          <img
            src={stock_chart}
            alt={`${stock_detail.stock_ticker} Chart`}
            className="w-full h-auto mt-2"
          />
        </div>
      )}
    </div>
  );
};

export default StockDummyDetailPage;
