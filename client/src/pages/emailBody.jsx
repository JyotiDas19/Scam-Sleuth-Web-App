import React, { useState } from "react";
import { EmailHeader } from "../components/Header";
import axios from "axios";

const EmailHealthCheck = () => {
  const [email, setEmail] = useState(""); // For email input
  const [result, setResult] = useState(null); // To display email health check result
  const [error, setError] = useState(""); // To handle errors

  const handleSubmit = async () => {
    try {
      //   // Make a POST request to the backend with the domain input
      //   const response = await axios.post("http://127.0.0.1:5000/api/query-caa", {
      //     domain,
      //   });

      const response = await axios.post(
        "http://127.0.0.1:5000/api/email-check",
        { email }
      );

      if (response.data && response.data.emailHealth) {
        setResult(response.data.emailHealth); // Set the email health data from the backend
        setError(""); // Clear any previous errors
      } else {
        setResult(null);
        setError("No health information found for this email.");
      }
    } catch (err) {
      console.error("Error:", err.response ? err.response.data : err.message);

      // Handle specific errors
      if (err.response && err.response.data) {
        if (err.response.data.error) {
          setError(err.response.data.error); // Show error message from backend
        } else {
          setError(
            "An error occurred while checking email health. Please try again."
          );
        }
      } else {
        setError("An unexpected error occurred. Please try again later.");
      }

      setResult(null); // Clear result when there is an error
    }
  };

  return (
    <div>
      <div className="bgpg">
        <div>
          <EmailHeader />
        </div>
        <div className="min-h-screen  flex flex-col items-center">
          <main className="flex-grow flex flex-col items-center justify-center px-6 text-center">
            <h1 className="text-4xl font-bold text-white leading-tight mb-4">
              Email Health Check
            </h1>
            <p className="text-white max-w-xl mb-8">
              Enter an email address to check its health status. Ensure the
              email is valid to get accurate results.
            </p>

            <div
              className="w-full flex flex-col row card mt-5 mb-5 shadow-lg rounded-lg p-8"
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.25)",
                backdropFilter: "blur(5px)",
              }}
            >
              <h2 className="text-lg text-white font-bold mb-4">Email Query</h2>

              {/* Input field for domain */}
              <input
                type="text"
                className="mb-4 p-2 border-2 border-gray-300 rounded-md w-full"
                placeholder="Enter an email (e.g., example@example.com)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <button
                onClick={handleSubmit}
                className="bg-cyan-500 text-white px-3 py-2 rounded-md shadow-md w-1/5 mx-auto hover:bg-cyan-600"
              >
                Check
              </button>

              {/* Display the result */}
              {result && (
                <div className="mt-4 text-white font-semibold rounded-md py-2 px-4 bg-gray-800">
                  <h3 className="text-lg font-bold mb-2">
                    Email Health Details:
                  </h3>
                  <ul className="list-none pl-0 text-left">
                    <li>
                      <strong>Email:</strong> {result.email}
                    </li>
                    <li>
                      <strong>Domain:</strong> {result.domain}
                    </li>
                    <li>
                      <strong>MX Records:</strong>
                      {result.mxRecords ? (
                        <ul className="list-none pl-6">
                          {result.mxRecords.map((mx, index) => (
                            <li key={index}>{mx}</li>
                          ))}
                        </ul>
                      ) : (
                        "No MX records found"
                      )}
                    </li>
                    <li>
                      <strong>SPF Record:</strong>{" "}
                      {result.spfRecord
                        ? result.spfRecord
                        : "No SPF record found"}
                    </li>
                  </ul>
                  <p>
                    <strong>DMARC Record:</strong>{" "}
                    {result.dmarcRecord || "Not Found"}
                  </p>
                </div>
              )}

              {/* Display error message */}
              {error && (
                <p className="mt-4 text-red-600 font-semibold rounded-md py-2">
                  {error}
                </p>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default EmailHealthCheck;
