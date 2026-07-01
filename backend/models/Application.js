const mongoose = require("mongoose");

const applicationSchema =
  new mongoose.Schema(
    {
      jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job",
        required: true
      },

      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
      },

      resume: {
        type: String
      },

      status: {
        type: String,
        default: "Applied"
      }
    },
    {
      timestamps: true
    }
  );

module.exports = mongoose.model(
  "Application",
  applicationSchema
);