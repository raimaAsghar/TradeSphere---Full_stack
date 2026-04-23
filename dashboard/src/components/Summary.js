import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import api from "../api/client";

const Summary = () => {
  const { user } = useAuth();
  const [holdings, setHoldings] = useState([]);
  const [positions, setPositions] = useState([]);
  const [fundsBalance, setFundsBalance] = useState(0);

  useEffect(() => {
    Promise.all([api.get("/allHoldings"), api.get("/allPositions"), api.get("/funds")])
      .then(([holdingsResponse, positionsResponse, fundsResponse]) => {
        setHoldings(holdingsResponse.data);
        setPositions(positionsResponse.data);
        setFundsBalance(fundsResponse.data.balance || 0);
      })
      .catch(() => {
        setHoldings([]);
        setPositions([]);
        setFundsBalance(0);
      });
  }, []);

  const metrics = useMemo(() => {
    const investment = holdings.reduce((sum, stock) => sum + stock.avg * stock.qty, 0);
    const currentValue = holdings.reduce((sum, stock) => sum + stock.price * stock.qty, 0);
    const pnl = currentValue - investment;
    const pnlPercent = investment > 0 ? (pnl / investment) * 100 : 0;

    return {
      investment,
      currentValue,
      pnl,
      pnlPercent,
      holdingsCount: holdings.length,
    };
  }, [holdings]);

  return (
    <>
      <div className="username">
        <h6>Hi, {user?.username || "Trader"}!</h6>
        <div className="quick-stats-grid">
          <div className="quick-stat">
            <p>Holdings</p>
            <h4>{metrics.holdingsCount}</h4>
          </div>
          <div className="quick-stat">
            <p>Open Positions</p>
            <h4>{positions.length}</h4>
          </div>
          <div className="quick-stat">
            <p>Available Funds</p>
            <h4>Rs {fundsBalance.toFixed(2)}</h4>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{metrics.currentValue.toFixed(2)}</h3>
            <p>Portfolio value</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>0</span>{" "}
            </p>
            <p>
              Wallet balance <span>{fundsBalance.toFixed(2)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Portfolio Snapshot</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={metrics.pnl >= 0 ? "profit" : "loss"}>
              {metrics.pnl.toFixed(2)} <small>{metrics.pnlPercent.toFixed(2)}%</small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{metrics.currentValue.toFixed(2)}</span>{" "}
            </p>
            <p>
              Investment <span>{metrics.investment.toFixed(2)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="row">
        <div className="col">
          <h5>{metrics.currentValue.toFixed(2)}</h5>
          <p>Portfolio value</p>
        </div>
        <div className="col">
          <h5>{metrics.holdingsCount}</h5>
          <p>Total holdings</p>
        </div>
        <div className="col">
          <h5 className={metrics.pnl >= 0 ? "profit" : "loss"}>{metrics.pnl.toFixed(2)}</h5>
          <p>Net P&L</p>
        </div>
      </div>
    </>
  );
};

export default Summary;