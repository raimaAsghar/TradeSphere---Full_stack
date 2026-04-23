require("dotenv").config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");
const { requireAuth } = require("./middleware/auth");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { FundsModel } = require("./model/FundsModel");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const User = require("./model/User");
const authRoutes = require("./routes/auth");

app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  })
);
app.use(bodyParser.json());

// SESSION setup (IMPORTANT)
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);

// passport setup
app.use(passport.initialize());
app.use(passport.session());

// strategy
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// routes
app.use("/auth", authRoutes);

// app.get("/addHoldings", async (req, res) => {
//   let tempHoldings = [
//     {
//       name: "BHARTIARTL",
//       qty: 2,
//       avg: 538.05,
//       price: 541.15,
//       net: "+0.58%",
//       day: "+2.99%",
//     },
//     {
//       name: "HDFCBANK",
//       qty: 2,
//       avg: 1383.4,
//       price: 1522.35,
//       net: "+10.04%",
//       day: "+0.11%",
//     },
//     {
//       name: "HINDUNILVR",
//       qty: 1,
//       avg: 2335.85,
//       price: 2417.4,
//       net: "+3.49%",
//       day: "+0.21%",
//     },
//     {
//       name: "INFY",
//       qty: 1,
//       avg: 1350.5,
//       price: 1555.45,
//       net: "+15.18%",
//       day: "-1.60%",
//       isLoss: true,
//     },
//     {
//       name: "ITC",
//       qty: 5,
//       avg: 202.0,
//       price: 207.9,
//       net: "+2.92%",
//       day: "+0.80%",
//     },
//     {
//       name: "KPITTECH",
//       qty: 5,
//       avg: 250.3,
//       price: 266.45,
//       net: "+6.45%",
//       day: "+3.54%",
//     },
//     {
//       name: "M&M",
//       qty: 2,
//       avg: 809.9,
//       price: 779.8,
//       net: "-3.72%",
//       day: "-0.01%",
//       isLoss: true,
//     },
//     {
//       name: "RELIANCE",
//       qty: 1,
//       avg: 2193.7,
//       price: 2112.4,
//       net: "-3.71%",
//       day: "+1.44%",
//     },
//     {
//       name: "SBIN",
//       qty: 4,
//       avg: 324.35,
//       price: 430.2,
//       net: "+32.63%",
//       day: "-0.34%",
//       isLoss: true,
//     },
//     {
//       name: "SGBMAY29",
//       qty: 2,
//       avg: 4727.0,
//       price: 4719.0,
//       net: "-0.17%",
//       day: "+0.15%",
//     },
//     {
//       name: "TATAPOWER",
//       qty: 5,
//       avg: 104.2,
//       price: 124.15,
//       net: "+19.15%",
//       day: "-0.24%",
//       isLoss: true,
//     },
//     {
//       name: "TCS",
//       qty: 1,
//       avg: 3041.7,
//       price: 3194.8,
//       net: "+5.03%",
//       day: "-0.25%",
//       isLoss: true,
//     },
//     {
//       name: "WIPRO",
//       qty: 4,
//       avg: 489.3,
//       price: 577.75,
//       net: "+18.08%",
//       day: "+0.32%",
//     },
//   ];

//   tempHoldings.forEach((item) => {
//     let newHolding = new HoldingsModel({
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.day,
//       day: item.day,
//     });

//     newHolding.save();
//   });
//   res.send("Done!");
// });

// app.get("/addPositions", async (req, res) => {
//   let tempPositions = [
//     {
//       product: "CNC",
//       name: "EVEREADY",
//       qty: 2,
//       avg: 316.27,
//       price: 312.35,
//       net: "+0.58%",
//       day: "-1.24%",
//       isLoss: true,
//     },
//     {
//       product: "CNC",
//       name: "JUBLFOOD",
//       qty: 1,
//       avg: 3124.75,
//       price: 3082.65,
//       net: "+10.04%",
//       day: "-1.35%",
//       isLoss: true,
//     },
//   ];

//   tempPositions.forEach((item) => {
//     let newPosition = new PositionsModel({
//       product: item.product,
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.net,
//       day: item.day,
//       isLoss: item.isLoss,
//     });

//     newPosition.save();
//   });
//   res.send("Done!");
// });

app.get("/allHoldings", requireAuth, async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allPositions", requireAuth, async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

app.post("/newOrder", requireAuth, async (req, res) => {
  const mode = (req.body.mode || "").toUpperCase();
  const product = (req.body.product || "CNC").toUpperCase();
  const name = (req.body.name || "").toUpperCase().trim();
  const qty = Number(req.body.qty);
  const price = Number(req.body.price);
  const orderValue = qty * price;

  if (!["BUY", "SELL"].includes(mode)) {
    return res.status(400).json({ message: "Invalid order mode" });
  }
  if (!["CNC", "MIS"].includes(product)) {
    return res.status(400).json({ message: "Invalid product type" });
  }
  if (!name || qty <= 0 || price <= 0 || Number.isNaN(orderValue)) {
    return res.status(400).json({ message: "Invalid order payload" });
  }

  const funds = await getOrCreateFunds();

  const rejectOrder = async (reason) => {
    const rejected = new OrdersModel({
      name,
      qty,
      price,
      mode,
      product,
      status: "REJECTED",
      reason,
    });
    await rejected.save();
    return res.status(400).json({ message: reason, order: rejected });
  };

  if (mode === "BUY") {
    if (funds.balance < orderValue) {
      return rejectOrder("Insufficient wallet balance");
    }

    funds.balance -= orderValue;
    await funds.save();

    if (product === "CNC") {
      const holding = await HoldingsModel.findOne({ name });
      if (!holding) {
        await HoldingsModel.create({
          name,
          qty,
          avg: price,
          price,
          net: "0.00%",
          day: "0.00%",
        });
      } else {
        const totalQty = holding.qty + qty;
        const weightedAvg = (holding.avg * holding.qty + price * qty) / totalQty;
        holding.qty = totalQty;
        holding.avg = weightedAvg;
        holding.price = price;
        const netPct = ((holding.price - holding.avg) / holding.avg) * 100;
        holding.net = `${netPct >= 0 ? "+" : ""}${netPct.toFixed(2)}%`;
        holding.day = holding.net;
        await holding.save();
      }
    } else {
      const position = await PositionsModel.findOne({ name, product: "MIS" });
      if (!position) {
        await PositionsModel.create({
          product: "MIS",
          name,
          qty,
          avg: price,
          price,
          net: "0.00%",
          day: "0.00%",
          isLoss: false,
        });
      } else {
        const totalQty = position.qty + qty;
        const weightedAvg = (position.avg * position.qty + price * qty) / totalQty;
        position.qty = totalQty;
        position.avg = weightedAvg;
        position.price = price;
        const netPct = ((position.price - position.avg) / position.avg) * 100;
        position.net = `${netPct >= 0 ? "+" : ""}${netPct.toFixed(2)}%`;
        position.day = position.net;
        position.isLoss = netPct < 0;
        await position.save();
      }
    }
  } else {
    let inventory = null;
    let inventoryType = product;

    if (product === "CNC") {
      inventory = await HoldingsModel.findOne({ name });
    } else {
      inventory = await PositionsModel.findOne({ name, product: "MIS" });
    }

    // If requested product inventory is absent, fallback to alternate module.
    if (!inventory) {
      const holdingFallback = await HoldingsModel.findOne({ name });
      const positionFallback = await PositionsModel.findOne({ name, product: "MIS" });
      if (holdingFallback) {
        inventory = holdingFallback;
        inventoryType = "CNC";
      } else if (positionFallback) {
        inventory = positionFallback;
        inventoryType = "MIS";
      }
    }

    if (!inventory) {
      return rejectOrder("SELL not allowed: stock not found in holdings/positions");
    }

    if (inventory.qty < qty) {
      return rejectOrder("SELL quantity exceeds available quantity");
    }

    inventory.qty -= qty;
    if (inventory.qty === 0) {
      await inventory.deleteOne();
    } else {
      inventory.price = price;
      if (inventoryType === "CNC") {
        const netPct = ((inventory.price - inventory.avg) / inventory.avg) * 100;
        inventory.net = `${netPct >= 0 ? "+" : ""}${netPct.toFixed(2)}%`;
        inventory.day = inventory.net;
      } else {
        const netPct = ((inventory.price - inventory.avg) / inventory.avg) * 100;
        inventory.net = `${netPct >= 0 ? "+" : ""}${netPct.toFixed(2)}%`;
        inventory.day = inventory.net;
        inventory.isLoss = netPct < 0;
      }
      await inventory.save();
    }

    funds.balance += orderValue;
    await funds.save();
  }

  const executed = new OrdersModel({
    name,
    qty,
    price,
    mode,
    product,
    status: "EXECUTED",
  });
  await executed.save();

  return res.json({
    message: "Order executed successfully",
    order: executed,
    funds: { balance: funds.balance },
  });
});

app.get("/allOrders", requireAuth, async (req, res) => {
  const orders = await OrdersModel.find({}).sort({ _id: -1 });
  res.json(orders);
});

app.get("/funds", requireAuth, async (req, res) => {
  const funds = await getOrCreateFunds();
  res.json(funds);
});

app.post("/funds/add", requireAuth, async (req, res) => {
  const amount = Number(req.body.amount);
  if (amount <= 0 || Number.isNaN(amount)) {
    return res.status(400).json({ message: "Invalid amount" });
  }

  const funds = await getOrCreateFunds();
  funds.balance += amount;
  await funds.save();
  return res.json({ message: "Funds added", funds });
});

app.post("/funds/withdraw", requireAuth, async (req, res) => {
  const amount = Number(req.body.amount);
  if (amount <= 0 || Number.isNaN(amount)) {
    return res.status(400).json({ message: "Invalid amount" });
  }

  const funds = await getOrCreateFunds();
  if (funds.balance < amount) {
    return res.status(400).json({ message: "Insufficient wallet balance" });
  }
  funds.balance -= amount;
  await funds.save();
  return res.json({ message: "Funds withdrawn", funds });
});

const getOrCreateFunds = async () => {
  let funds = await FundsModel.findOne({});
  if (!funds) {
    funds = await FundsModel.create({ balance: 100000 });
  }
  return funds;
};

app.listen(PORT, () => {
  console.log("App started!");
  mongoose.connect(uri);
  console.log("DB started!");
});