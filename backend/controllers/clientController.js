import Client from "../models/Client.js";

export const addClient = async (req, res) => {
  try {
    const { name, designation, description } = req.body;
    const image = req.file ? req.file.filename : null;

    const client = new Client({ name, designation, description, image });
    await client.save();

    res.json({ message: "Client added", client });
  } catch (err) {
    res.status(500).json(err);
  }
};

export const getClients = async (req, res) => {
  const data = await Client.find();
  res.json(data);
};
