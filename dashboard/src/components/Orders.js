import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [symbol, setSymbol] = useState("TRDSPH");
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(100);
  const [mode, setMode] = useState("BUY");
  const [product, setProduct] = useState("CNC");
  const [message, setMessage] = useState("");

  const fetchOrders = async () => {
    try {
      const response = await api.get("/allOrders");
      setOrders(response.data);
    } catch (error) {
      setOrders([]);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handlePlaceMockOrder = async (e) => {
    e.preventDefault();
    try {
      await api.post("/newOrder", {
        name: symbol.toUpperCase(),
        qty: Number(qty),
        price: Number(price),
        mode,
        product,
      });
      setMessage(`${mode} ${product} order placed for ${symbol.toUpperCase()}`);
      fetchOrders();
    } catch (error) {
      setMessage(error?.response?.data?.message || "Unable to place order");
    }
  };

  const filteredOrders = orders.filter((order) =>
    activeFilter === "ALL" ? true : order.status === activeFilter
  );

  if (orders.length === 0) {
    return (
      <div>
        <h3 className="title">Orders</h3>
        <form className="order-table" style={{ padding: "1rem" }} onSubmit={handlePlaceMockOrder}>
          <h4>Place Mock Order</h4>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <input value={symbol} onChange={(e) => setSymbol(e.target.value)} placeholder="Symbol" />
            <input
              type="number"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              placeholder="Qty"
              min="1"
            />
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Price"
              min="0"
              step="0.05"
            />
            <select value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="BUY">BUY</option>
              <option value="SELL">SELL</option>
            </select>
            <select value={product} onChange={(e) => setProduct(e.target.value)}>
              <option value="CNC">CNC (Holdings)</option>
              <option value="MIS">MIS (Intraday)</option>
            </select>
            <button className="btn btn-blue" type="submit">
              Place Order
            </button>
          </div>
          {message ? <p style={{ marginTop: "0.75rem" }}>{message}</p> : null}
        </form>
        <div className="orders">
          <div className="no-orders">
            <p>You haven't placed any orders today</p>
            <Link to={"/"} className="btn">
              Get started
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="title">Orders ({orders.length})</h3>
      <div className="orders-filter-tabs">
        {["ALL", "EXECUTED", "REJECTED"].map((filterKey) => (
          <button
            key={filterKey}
            type="button"
            className={`orders-tab ${activeFilter === filterKey ? "active" : ""}`}
            onClick={() => setActiveFilter(filterKey)}
          >
            {filterKey}
          </button>
        ))}
      </div>
      <form className="order-table" style={{ padding: "1rem", marginBottom: "1rem" }} onSubmit={handlePlaceMockOrder}>
        <h4>Place Mock Order</h4>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <input value={symbol} onChange={(e) => setSymbol(e.target.value)} placeholder="Symbol" />
          <input type="number" value={qty} onChange={(e) => setQty(e.target.value)} placeholder="Qty" min="1" />
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price"
            min="0"
            step="0.05"
          />
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="BUY">BUY</option>
            <option value="SELL">SELL</option>
          </select>
          <select value={product} onChange={(e) => setProduct(e.target.value)}>
            <option value="CNC">CNC (Holdings)</option>
            <option value="MIS">MIS (Intraday)</option>
          </select>
          <button className="btn btn-blue" type="submit">
            Place Order
          </button>
        </div>
        {message ? <p style={{ marginTop: "0.75rem" }}>{message}</p> : null}
      </form>
      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Type</th>
              <th>Product</th>
              <th>Status</th>
              <th>Qty.</th>
              <th>Price</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order._id}>
                <td>{order.name}</td>
                <td className={order.mode === "BUY" ? "profit" : "loss"}>{order.mode}</td>
                <td>{order.product || "CNC"}</td>
                <td>
                  <span className={`order-status ${order.status === "EXECUTED" ? "ok" : "error"}`}>
                    {order.status}
                  </span>
                </td>
                <td>{order.qty}</td>
                <td>{Number(order.price || 0).toFixed(2)}</td>
                <td>{order.reason || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;