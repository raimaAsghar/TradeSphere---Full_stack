import React, { useState, useContext, useMemo, useEffect } from "react";

import GeneralContext from "./GeneralContext";

import { Tooltip, Grow } from "@mui/material";

import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";

const WatchList = () => {
  const generalContext = useContext(GeneralContext);
  const [searchText, setSearchText] = useState("");
  const [activeSymbol, setActiveSymbol] = useState("");
  const filteredWatchlist = watchlist.filter((stock) =>
    stock.name.toLowerCase().includes(searchText.trim().toLowerCase())
  );
  const activeStock = useMemo(() => {
    if (activeSymbol) {
      const selected = filteredWatchlist.find((stock) => stock.name === activeSymbol);
      if (selected) {
        return selected;
      }
    }
    return filteredWatchlist[0];
  }, [activeSymbol, filteredWatchlist]);

  useEffect(() => {
    const handleTradeShortcuts = (event) => {
      const key = event.key.toLowerCase();
      if (!activeStock || (key !== "b" && key !== "s")) {
        return;
      }
      if (
        event.target &&
        (event.target.tagName === "INPUT" ||
          event.target.tagName === "TEXTAREA" ||
          event.target.isContentEditable)
      ) {
        return;
      }

      generalContext.openTradeWindow(activeStock.name, key === "b" ? "BUY" : "SELL", activeStock.price);
    };

    window.addEventListener("keydown", handleTradeShortcuts);
    return () => window.removeEventListener("keydown", handleTradeShortcuts);
  }, [activeStock, generalContext]);

  const gainers = filteredWatchlist.filter((stock) => !stock.isDown).length;
  const losers = filteredWatchlist.length - gainers;

  const data = {
    labels: filteredWatchlist.map((stock) => stock.name),
    datasets: [
      {
        label: "Price",
        data: filteredWatchlist.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  // export const data = {
  //   labels: ["Red", "Blue", "Yellow", "Green", "Purple", "Orange"],
  // datasets: [
  //   {
  //     label: "# of Votes",
  //     data: [12, 19, 3, 5, 2, 3],
  //     backgroundColor: [
  //       "rgba(255, 99, 132, 0.2)",
  //       "rgba(54, 162, 235, 0.2)",
  //       "rgba(255, 206, 86, 0.2)",
  //       "rgba(75, 192, 192, 0.2)",
  //       "rgba(153, 102, 255, 0.2)",
  //       "rgba(255, 159, 64, 0.2)",
  //     ],
  //     borderColor: [
  //       "rgba(255, 99, 132, 1)",
  //       "rgba(54, 162, 235, 1)",
  //       "rgba(255, 206, 86, 1)",
  //       "rgba(75, 192, 192, 1)",
  //       "rgba(153, 102, 255, 1)",
  //       "rgba(255, 159, 64, 1)",
  //     ],
  //     borderWidth: 1,
  //   },
  // ],
  // };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <span className="counts"> {filteredWatchlist.length} / 50</span>
      </div>
      <div className="watchlist-insights">
        <p>
          Gainers <span className="up">{gainers}</span>
        </p>
        <p>
          Losers <span className="down">{losers}</span>
        </p>
        <p className="watchlist-shortcut">Shortcuts: B (Buy), S (Sell)</p>
      </div>

      <ul className="list">
        {filteredWatchlist.map((stock, index) => {
          return (
            <WatchListItem
              stock={stock}
              key={index}
              isActive={activeStock?.name === stock.name}
              onActive={setActiveSymbol}
            />
          );
        })}
      </ul>

      <DoughnutChart data={data} />
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock, isActive, onActive }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handleMouseEnter = (e) => {
    setShowWatchlistActions(true);
    onActive(stock.name);
  };

  const handleMouseLeave = (e) => {
    setShowWatchlistActions(false);
  };

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} className={isActive ? "active-row" : ""}>
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="down" />
          )}
          <span className="price">{stock.price}</span>
        </div>
      </div>
      {showWatchlistActions && <WatchListActions uid={stock.name} stockPrice={stock.price} />}
    </li>
  );
};

const WatchListActions = ({ uid, stockPrice }) => {
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openTradeWindow(uid, "BUY", stockPrice);
  };

  const handleSellClick = () => {
    generalContext.openTradeWindow(uid, "SELL", stockPrice);
  };

  return (
    <span className="actions">
      <span>
        <Tooltip
          title="Buy (B)"
          placement="top"
          arrow
          TransitionComponent={Grow}
          onClick={handleBuyClick}
        >
          <button className="buy">Buy</button>
        </Tooltip>
        <Tooltip
          title="Sell (S)"
          placement="top"
          arrow
          TransitionComponent={Grow}
          onClick={handleSellClick}
        >
          <button className="sell">Sell</button>
        </Tooltip>
        <Tooltip
          title="Analytics (A)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="action">
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
        <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
          <button className="action">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};