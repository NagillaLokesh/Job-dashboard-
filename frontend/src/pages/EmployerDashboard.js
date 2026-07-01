import { useState, useEffect } from "react";
import axios from "axios";

function EmployerDashboard() {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: ""
  });

  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    loadJobs();
    loadApplications();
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

  const loadApplications = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5001/api/applications/all",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setApplications(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5001/api/jobs",
        formData
      );

      alert(
        "Job Posted Successfully"
      );

      setFormData({
        title: "",
        company: "",
        location: "",
        description: ""
      });

      loadJobs();

    } catch (error) {
      console.log(error);

      alert(
        "Failed to post job"
      );
    }
  };

  const updateStatus = async (
    applicationId,
    status
  ) => {
    try {
      const token =
        localStorage.getItem("token");

      await axios.put(
        `http://localhost:5001/api/applications/${applicationId}`,
        { status },
        {
          headers: {
            Authorization: token
          }
        }
      );

      loadApplications();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="dashboard">
      <h1>Employer Dashboard</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={formData.company}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <textarea
          name="description"
          placeholder="Job Description"
          rows="5"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <button
          type="submit"
          className="btn"
        >
          Post Job
        </button>
      </form>

      <hr />

      <h2>Posted Jobs</h2>

      {jobs.length === 0 ? (
        <p>No Jobs Posted Yet</p>
      ) : (
        jobs.map((job) => (
          <div
            key={job._id}
            className="job-card"
          >
            <h3>{job.title}</h3>

            <p>
              <strong>Company:</strong>{" "}
              {job.company}
            </p>

            <p>
              <strong>Location:</strong>{" "}
              {job.location}
            </p>

            <p>
              {job.description}
            </p>
          </div>
        ))
      )}

      <hr />

      <h2>Applications</h2>

      {applications.length === 0 ? (
        <p>
          No Applications Yet
        </p>
      ) : (
        applications.map(
          (app) => (
            <div
              key={app._id}
              className="job-card"
            >
              <h3>
                {
                  app.jobId
                    ?.title
                }
              </h3>

              <p>
                <strong>
                  Candidate:
                </strong>{" "}
                {
                  app.userId
                    ?.name
                }
              </p>

              <p>
                <strong>
                  Email:
                </strong>{" "}
                {
                  app.userId
                    ?.email
                }
              </p>

              <p>
                <strong>
                  Status:
                </strong>{" "}
                {
                  app.status
                }
              </p>

              <select
                value={
                  app.status
                }
                onChange={(
                  e
                ) =>
                  updateStatus(
                    app._id,
                    e.target
                      .value
                  )
                }
              >
                <option value="Applied">
                  Applied
                </option>

                <option value="Reviewed">
                  Reviewed
                </option>

                <option value="Interview">
                  Interview
                </option>

                <option value="Selected">
                  Selected
                </option>

                <option value="Rejected">
                  Rejected
                </option>
              </select>
            </div>
          )
        )
      )}
    </div>
  );
}

export default EmployerDashboard;