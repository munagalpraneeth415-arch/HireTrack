const Job = require("../models/Job");
const mongoose = require("mongoose");

const allowedFields = [
    "company",
    "position",
    "location",
    "jobType",
    "status",
    "appliedDate",
    "interviewDate",
    "jobLink",
    "notes"
];

const getJobData = (body) => {
    const data = {};

    for (const field of allowedFields) {
        if (Object.hasOwn(body, field)) {
            data[field] = body[field];
        }
    }

    return data;
};

const handleError = (res, error) => {
    if (
        error.name === "ValidationError" ||
        error.name === "CastError"
    ) {
        return res.status(400).json({
            message: error.message
        });
    }

    console.error(error.message);

    return res.status(500).json({
        message: "Something went wrong"
    });
};

const createJob = async (req, res) => {
    try {
        const data = getJobData(req.body || {});

        const job = await Job.create({
            ...data,
            user: req.user._id
        });

        res.status(201).json({
            message: "Job application added successfully",
            job
        });

    } catch (error) {
        handleError(res, error);
    }
};

const getJobs = async (req, res) => {
    try {
        const { search, status, jobType } = req.query;

        const filter = {
            user: req.user._id
        };

        if (typeof search === "string" && search.trim()) {
            const keyword = search.trim().replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            filter.$or = [
                {
                    company: {
                        $regex: keyword,
                        $options: "i"
                    }
                },
                {
                    position: {
                        $regex: keyword,
                        $options: "i"
                    }
                }
            ];
        }

        if (typeof status === "string" && status !== "All") {
            filter.status = status;
        }

        if (typeof jobType === "string" && jobType !== "All") {
            filter.jobType = jobType;
        }

        const jobs = await Job.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json(jobs);

    } catch (error) {
        handleError(res, error);
    }
};

const getJobById = async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        const job = await Job.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!job) {
            return res.status(404).json({
                message: "Job application not found"
            });
        }

        res.status(200).json(job);

    } catch (error) {
        handleError(res, error);
    }
};

const updateJob = async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        const data = getJobData(req.body || {});

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                message: "No valid fields to update"
            });
        }

        const job = await Job.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            { $set: data },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!job) {
            return res.status(404).json({
                message: "Job application not found"
            });
        }

        res.status(200).json({
            message: "Job application updated successfully",
            job
        });

    } catch (error) {
        handleError(res, error);
    }
};

const deleteJob = async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        const job = await Job.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!job) {
            return res.status(404).json({
                message: "Job application not found"
            });
        }

        res.status(200).json({
            message: "Job application deleted successfully"
        });

    } catch (error) {
        handleError(res, error);
    }
};
const getStats = async (req, res) => {
    try {
        const jobs = await Job.find({
            user: req.user._id
        }).select("status");

        const stats = {
            total: jobs.length,
            saved: 0,
            applied: 0,
            interviewing: 0,
            offer: 0,
            rejected: 0
        };

        for (const job of jobs) {
            switch (job.status) {
                case "Saved":
                    stats.saved++;
                    break;

                case "Applied":
                    stats.applied++;
                    break;

                case "Interviewing":
                    stats.interviewing++;
                    break;

                case "Offer":
                    stats.offer++;
                    break;

                case "Rejected":
                    stats.rejected++;
                    break;
            }
        }

        res.status(200).json(stats);

    } catch (error) {
        handleError(res, error);
    }
};
module.exports = {
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob,
    getStats
};