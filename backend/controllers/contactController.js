import Contact from "../models/Contact.js";

export const saveContact = async (req, res) => {
  const contact = new Contact(req.body);
  await contact.save();
  res.json({ message: "Contact saved" });
};

export const getContacts = async (req, res) => {
  const data = await Contact.find();
  res.json(data);
};
