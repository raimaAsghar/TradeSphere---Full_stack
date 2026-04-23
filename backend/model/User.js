const mongoose = require("mongoose");
const passportLocalMongooseModule = require("passport-local-mongoose");
const passportLocalMongoose =
  passportLocalMongooseModule.default || passportLocalMongooseModule;

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  role: {
    type: String,
    enum: ["trader", "admin"],
    default: "trader",
  },
});

// plugin add (IMPORTANT)
userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
