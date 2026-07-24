const mongoose = require("mongoose")
const Listing = require("../models/listing.js")
const { data } = require("./init.js")


main().catch(err => console.log(err));

async function main() {
  await mongoose.connect("mongodb+srv://hackingbyraj77_db_user:zLKN8LEKlLJOFArX@cluster0.bdufhsb.mongodb.net/?appName=Cluster0");
}

async function insertData() {
  // await Listing.deleteMany({})
  let newdata = data.map((obj) => ({
    ...obj, owner: "6a6339ce50c4343bf4e50276"
  }))

  let result = await Listing.insertMany(newdata);

  console.log(result);

}

insertData()
