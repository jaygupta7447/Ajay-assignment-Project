import Subscriber from "../models/Subscriber.js";

export const addSubscriber = async (req, res) => {
  const subscriber = new Subscriber({ email: req.body.email });
  await subscriber.save();
  res.json({ message: "Subscribed" });
};

export const getSubscribers = async (req, res) => {
  const data = await Subscriber.find();
  res.json(data);
};
