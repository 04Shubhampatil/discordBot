import express from "express";
import database from "./utils/db.js";
import UrlModel from "./utils/urlModel.js";
import 'dotenv/config'

const app = express();
app.use(express.json())

app.get("/:id", async (req, res) => {
  const record = await UrlModel.findOne({ shortId: req.params.id });
  if (!record) return res.status(404).send("Invalid link");
  res.redirect(record.redirectUrl);
});
//router

app.listen(5000, () => {
    database();
    console.log("server connected");

})