import {
  useEffect,
  useState
} from "react";

import axios from "axios";

function CandidateDashboard() {
  const [
    applications,
    setApplications
  ] = useState([]);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications =
    async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5001/api/applications/my",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setApplications(
        res.data
      );
    };

  return (
    <div className="dashboard">
      <h1>
        My Applications
      </h1>

      {applications.map(
        (app) => (
          <div
            key={
              app._id
            }
            className="job-card"
          >
            <h3>
              {
                app.jobId
                  ?.title
              }
            </h3>

            <p>
              Status:
              {" "}
              {
                app.status
              }
            </p>
          </div>
        )
      )}
    </div>
  );
}

export default CandidateDashboard;