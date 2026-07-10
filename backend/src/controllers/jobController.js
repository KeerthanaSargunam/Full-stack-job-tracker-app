import Job from "../models/Job.js";

export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.json(jobs);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to fetch jobs" });
  }
};

export const createJob = async (req, res) => {
  try {
    const { company, position, status, location, jobType, appliedDate, notes } = req.body;

    if (!company || !position) {
      return res.status(400).json({ message: "Company and position are required" });
    }

    const job = await Job.create({
      company, position, status, location, jobType, appliedDate, notes, user: req.user._id
    });

    return res.status(201).json(job);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to create job" });
  }
};

export const updateJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, user: req.user._id });

    if (!job) return res.status(404).json({ message: "Job not found" });

    ["company", "position", "status", "location", "jobType", "appliedDate", "notes"].forEach((field) => {
      if (req.body[field] !== undefined) job[field] = req.body[field];
    });

    const updatedJob = await job.save();
    return res.json(updatedJob);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to update job" });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, user: req.user._id });

    if (!job) return res.status(404).json({ message: "Job not found" });

    await job.deleteOne();
    return res.json({ message: "Job deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to delete job" });
  }
};
