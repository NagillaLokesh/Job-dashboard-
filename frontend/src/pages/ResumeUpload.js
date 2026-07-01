import { useState } from "react";
import axios from "axios";

function ResumeUpload() {
  const [resume, setResume] =
    useState(null);

  const uploadResume = async () => {
    if (!resume) {
      alert("Select a PDF");
      return;
    }

    const formData =
      new FormData();

    formData.append(
      "resume",
      resume
    );

    try {
      const res =
        await axios.post(
          "http://localhost:5001/api/applications/apply",
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data"
            }
          }
        );

      alert(
        "Resume Saved Successfully"
      );

      console.log(res.data);

    } catch (err) {
      console.log(err);
      alert("Upload Failed");
    }
  };

  return (
    <div>
      <h1>
        Upload Resume
      </h1>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) =>
          setResume(
            e.target.files[0]
          )
        }
      />

      <br />
      <br />

      <button
        onClick={uploadResume}
      >
        Upload Resume
      </button>
    </div>
  );
}

export default ResumeUpload;