const Application =
  require("../models/Application");

exports.applyJob =
  async (req, res) => {
    try {
      const application =
        await Application.create({
          jobId:
            req.body.jobId,

          userId:
            req.user.id,

          resume:
            req.file
              ? req.file.filename
              : "",

          status:
            "Applied"
        });

      res.status(201).json(
        application
      );

    } catch (error) {
      res.status(500).json({
        msg:
          error.message
      });
    }
  };

exports.getMyApplications =
  async (req, res) => {

    const applications =
      await Application.find({
        userId:
          req.user.id
      })
        .populate("jobId");

    res.json(
      applications
    );
  };

exports.getAllApplications =
  async (req, res) => {

    const applications =
      await Application.find()
        .populate("jobId")
        .populate("userId");

    res.json(
      applications
    );
  };

exports.updateStatus =
  async (req, res) => {

    const application =
      await Application.findByIdAndUpdate(
        req.params.id,
        {
          status:
            req.body.status
        },
        {
          new: true
        }
      );

    res.json(
      application
    );
  };