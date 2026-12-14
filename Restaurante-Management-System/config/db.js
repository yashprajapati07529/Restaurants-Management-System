import mongoose from "mongoose";

const MAX_DNS_RETRIES = 3;
const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

const hasDnsTimeout = (error) =>
  error?.code === "ETIMEOUT" ||
  error?.cause?.code === "ETIMEOUT" ||
  error?.reason?.code === "ETIMEOUT" ||
  error?.errors?.some((cause) => cause?.code === "ETIMEOUT");

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is missing in .env");
  }

  for (let attempt = 1; attempt <= MAX_DNS_RETRIES; attempt += 1) {
    try {
      const connection = await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
      console.log("MongoDB connected:", connection.connection.host);
      return;
    } catch (error) {
      if (!hasDnsTimeout(error) || attempt === MAX_DNS_RETRIES) {
        if (hasDnsTimeout(error)) {
          console.error(
            "MongoDB Atlas SRV DNS lookup timed out after retries. Check internet/DNS access and the cluster hostname in MONGODB_URI."
          );
        } else {
          console.error("MongoDB connection failed. Check MONGODB_URI and Atlas network access.");
        }
        throw error;
      }

      const delay = attempt * 2000;
      console.warn(`MongoDB SRV DNS lookup timed out; retrying in ${delay / 1000}s (${attempt}/${MAX_DNS_RETRIES - 1}).`);
      await wait(delay);
    }
  }
};

export default connectDB