import React, { useState } from "react";

import BuyActionWindow from "./BuyActionWindow";

const GeneralContext = React.createContext({
  openTradeWindow: (uid, mode, initialPrice) => {},
  closeBuyWindow: () => {},
});

export const GeneralContextProvider = (props) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");
  const [tradeMode, setTradeMode] = useState("BUY");
  const [selectedStockPrice, setSelectedStockPrice] = useState(0);

  const handleOpenTradeWindow = (uid, mode = "BUY", initialPrice = 0) => {
    setIsBuyWindowOpen(true);
    setSelectedStockUID(uid);
    setTradeMode(mode);
    setSelectedStockPrice(Number(initialPrice) || 0);
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
    setTradeMode("BUY");
    setSelectedStockPrice(0);
  };

  return (
    <GeneralContext.Provider
      value={{
        openTradeWindow: handleOpenTradeWindow,
        closeBuyWindow: handleCloseBuyWindow,
      }}
    >
      {props.children}
      {isBuyWindowOpen && (
        <BuyActionWindow uid={selectedStockUID} mode={tradeMode} initialPrice={selectedStockPrice} />
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;