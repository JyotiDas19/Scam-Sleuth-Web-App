import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SmishingHeader = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("username");
    setUsername(user);
  }, []);

  const handleUsernameClick = () => {
    navigate("/dash_board");
  };

  return (
    <header className="w-full  shadow-md">
      <nav className="container mx-auto flex items-center justify-between py-4 px-6">
        <div className="text-xl font-bold text-white">Scam Sleuth</div>
        <button
          className="btn btn-info text-white px-4 py-2 rounded-md"
          onClick={handleUsernameClick}
        >
          {username}
        </button>
      </nav>
    </header>
  );
};
const PhishingHeader = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("username");
    setUsername(user);
  }, []);

  const handleUsernameClick = () => {
    navigate("/dash_board");
  };

  return (
    <div>
      <div className="min-h-screen  flex flex-col items-center">
        <header className="w-full  shadow-md">
          <nav className="container mx-auto flex items-center justify-between py-4 px-6">
            <div className="text-xl font-bold text-white">Scam Sleuth</div>
            <button
              className="btn btn-info text-white px-4 py-2 rounded-md"
              onClick={handleUsernameClick}
            >
              {username}
            </button>
          </nav>
        </header>

        <main className="flex-grow flex flex-col items-center justify-center px-6">
          <h1 className="text-4xl font-bold text-center text-white leading-tight mb-4">
            Phishing Detection: Stay <br /> Vigilant, Avoid Scams
          </h1>
          <p className="text-white text-center max-w-xl mb-8">
            Discover the latest techniques to identify and prevent phishing
            attacks. Our comprehensive guide covers email verification, URL
            analysis, and social engineering tactics to keep your online
            activities safe.
          </p>
          <Link to="/guidelines">
            <button className="btn btn-info text-white px-6 py-3 rounded-md shadow-md hover:bg-red-600">
              User Guidelines
            </button>
          </Link>
        </main>
      </div>
    </div>
  );
};
const PtrHeader = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("username");
    setUsername(user);
  }, []);

  const handleUsernameClick = () => {
    navigate("/dash_board");
  };

  return (
    <header className="w-full">
      <nav className="container mx-auto flex items-center justify-between py-4 px-6">
        <div className="text-xl font-bold text-white">Scam Sleuth</div>
        <button
          className="bg-info text-white px-4 py-2 rounded-md"
          onClick={handleUsernameClick}
        >
          {username}
        </button>
      </nav>
    </header>
  );
};
const URLHeader = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("username");
    setUsername(user);
  }, []);

  const handleUsernameClick = () => {
    navigate("/dash_board");
  };

  return (
    <div>
      <div className="min-h-screen flex flex-col items-center">
        <header className="w-full shadow-md">
          <nav className="container mx-auto flex items-center justify-between py-4 px-6">
            <div className="text-xl font-bold text-white">Scam Sleuth</div>
            <button
              className="btn btn-info text-white px-4 py-2 rounded-md"
              onClick={handleUsernameClick}
            >
              {username}
            </button>
          </nav>
        </header>

        <main className="flex-grow flex flex-col items-center justify-center px-6 ">
          <h1 className="text-4xl font-bold text-center text-gray-800 leading-tight mb-4">
            URL Encoding and Decoding: Simplify <br /> Data Transmission, Ensure
            Accuracy
          </h1>
          <p className="text-white text-center max-w-xl mb-8">
            Learn how URL encoding and decoding play a vital role in secure and
            accurate data transmission. Our in-depth guide explains the process
            of encoding special characters, decoding URLs, and their
            significance in ensuring seamless communication between servers and
            browsers. Stay informed and enhance your web development or
            cybersecurity skills today!
          </p>
          <Link to="/guidelines">
            <button className="btn btn-info text-white px-6 py-3 rounded-md shadow-md hover:bg-red-600">
              User Guidelines
            </button>
          </Link>
        </main>
      </div>
    </div>
  );
};
const SOAHeader = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("username");
    setUsername(user);
  }, []);

  const handleUsernameClick = () => {
    navigate("/dash_board");
  };

  return (
    <div>
      <div className="min-h-screen  flex flex-col items-center">
        <header className="w-full  shadow-md">
          <nav className="container mx-auto flex items-center justify-between py-4 px-6">
            <div className="text-xl font-bold text-white">Scam Sleuth</div>
            <button
              className="btn btn-info text-white px-4 py-2 rounded-md"
              onClick={handleUsernameClick}
            >
              {username}
            </button>
          </nav>
        </header>

        <main className="flex-grow flex flex-col items-center justify-center px-6">
          <h1 className="text-4xl font-bold text-center text-white leading-tight mb-4">
            SOA Validation: Ensure <br /> Accuracy, Avoid Discrepancies
          </h1>
          <p className="text-white text-center max-w-xl mb-8">
            Explore the latest strategies for accurate SOA verification. Our
            detailed guide covers DNS validation, record consistency checks, and
            troubleshooting techniques to ensure seamless domain management.
          </p>
          <Link to="/guidelines">
            <button className="btn btn-info text-white px-6 py-3 rounded-md shadow-md">
              User Guidelines
            </button>
          </Link>
        </main>
      </div>
    </div>
  );
};
const CAAHeader = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("username");
    setUsername(user);
  }, []);

  const handleUsernameClick = () => {
    navigate("/dash_board");
  };

  return (
    <div>
      <div className="min-h-screen flex flex-col items-center">
        <header className="w-full  shadow-md">
          <nav className="container mx-auto flex items-center justify-between py-4 px-6">
            <div className="text-xl text-white font-bold">Scam Sleuth</div>
            <button
              className="btn btn-info text-white px-4 py-2 rounded-md"
              onClick={handleUsernameClick}
            >
              {username}
            </button>
          </nav>
        </header>

        <main className="flex-grow flex flex-col items-center justify-center px-6">
          <h1 className="text-4xl font-bold text-center text-white leading-tight mb-4">
            CAA: Strengthening <br /> Web Security, Preventing Data Breaches
          </h1>
          <p className="text-white text-center max-w-xl mb-8">
            Learn how the Certificate Authority Authorization (CAA) helps
            protect your website from unauthorized certificate issuers. This
            comprehensive guide explains the CAA's role in ensuring that only
            trusted Certificate Authorities (CAs) can issue certificates for
            your domain. By implementing CAA, you can enhance the security of
            your website, mitigate risks of data breaches, and ensure that your
            users' information remains protected. Stay ahead of cyber threats
            and boost your web security knowledge today!
          </p>
          <Link to="/guidelines">
            <button className="btn btn-info text-white px-6 py-3 rounded-md shadow-md hover:bg-red-600">
              User Guidelines
            </button>
          </Link>
        </main>
      </div>
    </div>
  );
};
const EmailHeader = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("username");
    setUsername(user);
  }, []);

  const handleUsernameClick = () => {
    navigate("/dash_board");
  };

  return (
    <div>
      <div className="min-h-screen  flex flex-col items-center">
        <header className="w-full shadow-md  sticky-top">
          <nav className="container mx-auto flex items-center justify-between py-4 px-6">
            <div className="text-xl font-bold text-white">Scam Sleuth</div>
            <button
              className="btn btn-info text-white px-4 py-2 rounded-md"
              onClick={handleUsernameClick}
            >
              {username}
            </button>
          </nav>
        </header>

        <main className="flex-grow flex flex-col items-center justify-center px-6">
          <h1 className="text-4xl font-bold text-center text-white leading-tight mb-4">
            Email Health Check: Enhancing <br /> Communication Security
          </h1>
          <p className="text-white text-center max-w-xl mb-8">
            Discover the importance of Email Health Checking in maintaining
            secure and reliable communication. This detailed guide explores how
            checking for MX records, SPF, DKIM, and DMARC can ensure your emails
            are delivered successfully and protected from spoofing and phishing
            attacks. By performing regular email health checks, you can identify
            potential issues, enhance email deliverability, and safeguard your
            organization's communication channels. Stay proactive against email
            threats and fortify your email infrastructure with our expert
            insights today!
          </p>
          <Link to="/guidelines">
            <button className="btn btn-info text-white px-6 py-3 rounded-md shadow-md">
              User Guidelines
            </button>
          </Link>
        </main>
      </div>
    </div>
  );
};

export {
  SmishingHeader,
  PhishingHeader,
  PtrHeader,
  URLHeader,
  SOAHeader,
  CAAHeader,
  EmailHeader,
};
