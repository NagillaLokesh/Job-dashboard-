const express = require("express");
const multer = require("multer");

const auth =
  require("../middleware/authMiddleware");

const {
  applyJob,
  getMyApplications,
  getAllApplications,
  updateStatus
} = require(
  "../controllers/applicationController"
);

const router = express.Router();

const storage =
  multer.diskStorage({
    destination: (
      req,
      file,
      cb
    ) => {
      cb(
        null,
        "uploads/resumes"
      );
    },

    filename: (
      req,
      file,
      cb
    ) => {
      cb(
        null,
        Date.now() +
          "-" +
          file.originalname
      );
    }
  });

const upload =
  multer({
    storage
  });

router.post(
  "/apply",
  auth,
  upload.single("resume"),
  applyJob
);

router.get(
  "/my",
  auth,
  getMyApplications
);

router.get(
  "/all",
  auth,
  getAllApplications
);

router.put(
  "/:id",
  auth,
  updateStatus
);

module.exports = router;