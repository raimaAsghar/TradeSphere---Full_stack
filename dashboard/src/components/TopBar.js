import React from "react";
import { watchlist } from "../data/data";

import Menu from "./Menu";

const TopBar = () => {
  const gainers = watchlist.filter((item) => !item.isDown).length;
  const losers = watchlist.length - gainers;
  const niftyMove = ((gainers - losers) / Math.max(watchlist.length, 1)) * 100;
  const sensexMove = niftyMove * 0.82;

  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="nifty">
          <p className="index">NIFTY 50</p>
          <p className={`index-points ${niftyMove >= 0 ? "up" : "down"}`}>{(24750 + niftyMove * 12).toFixed(2)}</p>
          <p className={niftyMove >= 0 ? "up" : "down"}>
            {niftyMove >= 0 ? "+" : ""}
            {niftyMove.toFixed(2)}%
          </p>
        </div>
        <div className="sensex">
          <p className="index">SENSEX</p>
          <p className={`index-points ${sensexMove >= 0 ? "up" : "down"}`}>{(81890 + sensexMove * 30).toFixed(2)}</p>
          <p className={sensexMove >= 0 ? "up" : "down"}>
            {sensexMove >= 0 ? "+" : ""}
            {sensexMove.toFixed(2)}%
          </p>
        </div>
      </div>

      <Menu />
    </div>
  );
};

export default TopBar;