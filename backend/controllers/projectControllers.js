import Project from "../models/Project.js";

export const addProject = async (req, res) => {
  try {
    const { name, description } = req.body;
    const image = req.file ? req.file.filename : null;

    const project = new Project({ name, description, image });
    await project.save();

    res.json({ message: "Project added", project });
  } catch (err) {
    res.status(500).json(err);
  }
};

export const getProjects = async (req, res) => {
  const data = await Project.find();
  res.json(data);
};
