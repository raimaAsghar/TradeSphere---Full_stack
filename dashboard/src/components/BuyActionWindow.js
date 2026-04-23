import React, { useContext, useState } from "react";

import api from "../api/client";

import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid, mode = "BUY", initialPrice = 0 }) => {
  const generalContext = useContext(GeneralContext);
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(initialPrice || 0);
  const [product, setProduct] = useState("CNC");
  const [statusMessage, setStatusMessage] = useState("");
  const isBuyMode = mode === "BUY";

  const handleBuyClick = async () => {
    try {
      await api.post("/newOrder", {
        name: uid,
        qty: Number(stockQuantity),
        price: Number(stockPrice),
        mode,
        product,
      });
      generalContext.closeBuyWindow();
    } catch (error) {
      setStatusMessage(error?.response?.data?.message || "Order execution failed");
    }
  };

  const handleCancelClick = () => {
    generalContext.closeBuyWindow();
  };

  const estimatedMargin = (Number(stockQuantity) || 0) * (Number(stockPrice) || 0);
  const referencePrice = Number(stockPrice) || Number(initialPrice) || 0;
  const depthRows = Array.from({ length: 5 }).map((_, index) => {
    const offset = (index + 1) * 0.05;
    const buyPrice = Math.max(referencePrice - offset, 0).toFixed(2);
    const sellPrice = (referencePrice + offset).toFixed(2);
    return {
      buyPrice,
      sellPrice,
      buyQty: 50 * (index + 1),
      sellQty: 45 * (index + 1),
    };
  });

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className={`header ${isBuyMode ? "buy-header" : "sell-header"}`}>
        <h3>
          {uid} <span>{isBuyMode ? "BUY" : "SELL"}</span>
        </h3>
        <p className="market-options">NSE | LIMIT | NRML</p>
      </div>
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
          <fieldset>
            <legend>Product</legend>
            <select value={product} onChange={(e) => setProduct(e.target.value)}>
              <option value="CNC">CNC</option>
              <option value="MIS">MIS</option>
            </select>
          </fieldset>
        </div>
        <div className="depth-card">
          <div className="depth-header">
            <p>Market depth</p>
            <p>LTP Rs {referencePrice.toFixed(2)}</p>
          </div>
          <div className="depth-table">
            <div className="depth-row depth-title">
              <span>Bid Qty</span>
              <span>Bid</span>
              <span>Ask</span>
              <span>Ask Qty</span>
            </div>
            {depthRows.map((row) => (
              <div className="depth-row" key={`${row.buyPrice}-${row.sellPrice}`}>
                <span>{row.buyQty}</span>
                <span className="up">{row.buyPrice}</span>
                <span className="down">{row.sellPrice}</span>
                <span>{row.sellQty}</span>
              </div>
            ))}
          </div>
        </div>
        {statusMessage ? <p className="loss">{statusMessage}</p> : null}
      </div>

      <div className="buttons">
        <span>Margin required Rs {estimatedMargin.toFixed(2)}</span>
        <div>
          <button className={`btn ${isBuyMode ? "btn-blue" : "btn-grey"}`} onClick={handleBuyClick}>
            {isBuyMode ? "Buy" : "Sell"}
          </button>
          <button className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;