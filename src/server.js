import dotenv from "dotenv";
import app from "./app.js";

dotenv.config();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  /* eslint-disable no-console */
  console.log(`Server running on http://localhost:${PORT}`);
});
