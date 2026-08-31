import React, { useState } from "react";
import { SmishingHeader } from "../components/Header";

const GIFDecoder = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [responseMessage, setResponseMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Handle file selection
  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  // Handle the analyze button click
  const handleAnalyseClick = async () => {
    if (!selectedFile) {
      alert("Please upload a GIF file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      setIsLoading(true);
      const response = await fetch("http://127.0.0.1:5000/api/gifdecode", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      // Check if the response has content
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const data = await response.json();
        console.log("Response from backend:", data);

        if (!data.hidden_messages) {
          setResponseMessage({
            message: "No hidden messages found. The GIF is safe.",
          });
        } else {
          setResponseMessage(data);
        }
      } else {
        // No JSON returned
        setResponseMessage({
          message: "No hidden messages found. The GIF is safe.",
        });
      }
    } catch (error) {
      console.error("Error:", error);
      setResponseMessage({ error: "Failed to process GIF file." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="bgpg">
        <div className="row">
          <SmishingHeader />
        </div>

        <div className="h-screen flex items-center justify-center ">
          <div className="w-1/3 text-center p-6">
            <h1 className="text-4xl font-bold mb-4 text-white">
              GIF Decoder: Decode. Discover. Delight.
            </h1>
            <p className="text-white mb-6">
              Upload a GIF file to analyze its contents and uncover hidden
              details.
            </p>
            <button className="btn btn-info text-white px-6 py-3 rounded-md shadow-md hover:bg-red-600">
              User Guidelines
            </button>
          </div>
        </div>

        <div className="row cardbody mt-5">
          <div className="col mt-3">
            <div className="container">
              <div className="row heading text-center">
                <div className="col-3"></div>
                <div className="col-sm-12 col-md-6">
                  <h1 className="text-4xl font-bold text-white leading-tight mb-4">
                    Analyze Your GIF File
                  </h1>
                  <p className="mt-4 text-white">
                    Upload a GIF and let our system analyze its contents for any
                    hidden messages or anomalies.
                  </p>
                  <div
                    className="row card mt-5 mb-5  shadow-lg rounded-lg p-8"
                    style={{
                      backgroundColor: "rgba(0, 0, 0, 0.25)",
                      backdropFilter: "blur(5px)",
                    }}
                  >
                    <div className="col mt-4 mb-4">
                      <div className="row">
                        <h2 className="text-lg font-bold mb-4 text-white">
                          Upload GIF
                        </h2>
                        <div className="input-group mb-3 mt-3">
                          <input
                            type="file"
                            className="form-control border-2 border-black"
                            accept="image/gif"
                            onChange={handleFileChange}
                          />
                        </div>
                        <div className="col">
                          <button
                            className="btn btn-info text-white"
                            onClick={handleAnalyseClick}
                            disabled={isLoading}
                          >
                            {isLoading ? "Analyzing..." : "Analyze"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Display the response message */}
                  <div className="mb-5">
                    <div className="card">
                      {responseMessage ? (
                        <p className="pt-3 px-4 py-2 rounded-md bg-gray-200 text-gray-800">
                          {responseMessage.error
                            ? responseMessage.error
                            : responseMessage.hidden_messages
                            ? responseMessage.hidden_messages
                            : "No hidden messages found. The GIF is safe."}
                        </p>
                      ) : (
                        <p className="mt-3 text-gray-500">No response yet...</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="col-3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GIFDecoder;
