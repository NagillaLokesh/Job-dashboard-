import { useEffect, useState } from "react";
import axios from "axios";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [selectedResume, setSelectedResume] = useState(null);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5001/api/jobs"
      );

      setJobs(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  const applyJob = async (jobId) => {
    try {
      const token =
        localStorage.getItem("token");

      if (!token) {
        alert(
          "Please login first"
        );
        return;
      }

      if (!selectedResume) {
        alert(
          "Please select a resume PDF"
        );
        return;
      }

      const formData =
        new FormData();

      formData.append(
        "jobId",
        jobId
      );

      formData.append(
        "resume",
        selectedResume
      );

      await axios.post(
      "http://localhost:5001/api/applications/apply",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      }
    );

      alert(
        "Application Submitted Successfully"
      );

    } catch (error) {
      console.log(error);

      alert(
        "Application Failed"
      );
    }
  };

  return (
    <div className="jobs-container">
      <h1>Available Jobs</h1>

      {jobs.length === 0 ? (
        <p>No jobs found.</p>
      ) : (
        jobs.map((job) => (
          <div
            className="job-card"
            key={job._id}
          >
            <h3>
              {job.title}
            </h3>

            <p>
              <strong>
                Company:
              </strong>{" "}
              {job.company}
            </p>

            <p>
              <strong>
                Location:
              </strong>{" "}
              {job.location}
            </p>

            <p>
              {job.description}
            </p>

            <br />

            <input
              type="file"
              accept=".pdf"
              onChange={(e) =>
                setSelectedResume(
                  e.target.files[0]
                )
              }
            />

            <br />
            <br />

            <button
              className="btn"
              onClick={() =>
                applyJob(job._id)
              }
            >
              Apply With Resume
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Jobs;