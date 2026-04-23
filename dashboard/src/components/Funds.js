import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";

const Funds = () => {
  const [balance, setBalance] = useState(0);
  const [usedMargin] = useState(3757.3);
  const [fundInput, setFundInput] = useState(500);
  const [fundMessage, setFundMessage] = useState("");

  const fetchFunds = async () => {
    try {
      const response = await api.get("/funds");
      setBalance(response.data.balance || 0);
    } catch (error) {
      setBalance(0);
    }
  };

  useEffect(() => {
    fetchFunds();
  }, []);

  const handleAddFunds = async () => {
    const amount = Number(fundInput);
    if (amount <= 0) return;
    try {
      const response = await api.post("/funds/add", { amount });
      setBalance(response.data.funds.balance || 0);
      setFundMessage(`Added ${amount.toFixed(2)} to wallet`);
    } catch (error) {
      setFundMessage(error?.response?.data?.message || "Unable to add funds");
    }
  };

  const handleWithdraw = async () => {
    const amount = Number(fundInput);
    if (amount <= 0) return;
    try {
      const response = await api.post("/funds/withdraw", { amount });
      setBalance(response.data.funds.balance || 0);
      setFundMessage(`Withdrawn ${amount.toFixed(2)} from wallet`);
    } catch (error) {
      setFundMessage(error?.response?.data?.message || "Unable to withdraw funds");
    }
  };

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI </p>
        <input
          type="number"
          min="1"
          step="1"
          value={fundInput}
          onChange={(e) => setFundInput(e.target.value)}
          style={{ maxWidth: "120px", marginRight: "8px" }}
        />
        <button className="btn btn-green" onClick={handleAddFunds}>
          Add funds
        </button>
        <button className="btn btn-blue" onClick={handleWithdraw}>
          Withdraw
        </button>

      </div>
      {fundMessage ? <p style={{ textAlign: "right" }}>{fundMessage}</p> : null}

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{balance.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{usedMargin.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{balance.toFixed(2)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>{balance.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Utilised amount</p>
              <p>{usedMargin.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Payin</p>
              <p>{Math.max(balance - usedMargin, 0).toFixed(2)}</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <Link className="btn btn-blue">Open Account</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;