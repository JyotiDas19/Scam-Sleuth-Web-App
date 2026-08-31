import React from "react";
import { Link } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";
import { useEffect } from "react";

const LandingPage = () => {
  useEffect(() => {
    // Disable the back and forward buttons
    window.history.pushState(null, "", window.location.href);
    window.onpopstate = function () {
      window.history.pushState(null, "", window.location.href);
    };

    return () => {
      window.onpopstate = null; // Clean up when component unmounts
    };
  }, []);

  return (
    <div className="overflow-x-hidden">
      <div
        className="row header fixed-top"
        style={{
          backgroundColor: "black",
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1000,
        }}
      >
        <div className="container overflow-x-hidden">
          <div className="row align-items-center justify-content-between px-3">
            <div className="col-auto text-white text-3xl py-3 font-bold">
              SCAM SLEUTH
            </div>
            <div className="col-auto">
              <Link to={"/login"} className="btn btn-success mx-1">
                Login
              </Link>
              <Link to={"/signup"} className="btn btn-success mx-1">
                SignUp
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="row about">
        <div className="col">
          <div className="container">
            <div className="row pt-5">
              <div className="col-md-6 col-sm-12 text-white pt-5 pb-5 ps-5">
                <div className="pt-32 pb-5 h1">
                  Simplify the security assessment process with hosted
                  vulnerability scanners
                </div>
                <div className="row desc pb-5 text-2xl font-bold text-green-200">
                  <Typewriter
                    words={[
                      "Unmasking cyber threats, one scan at a time.",
                      "Stay ahead of scammers with real-time detection.",
                      "Phishing, smishing, spoofing? We've got you covered!",
                      "Your shield against social cyber attacks starts here.",
                      "Analyze, detect, and stay scam-proof effortlessly.",
                    ]}
                    loop={true}
                    typeSpeed={50}
                    deleteSpeed={30}
                    delaySpeed={2000}
                  />
                </div>
                <div className="row">
                  <div className="col-3 btn btn-light">Use Cases</div>
                  <div className="col-2"></div>
                  <div className="col-3 btn btn-light">Pricing</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row online pt-5 pb-5">
        <div className="col">
          <div className="container">
            <div className="row">
              <div className="col">
                <h2 className="text-center mb-4 h2">
                  Online Vulnerability Scanners
                </h2>
                <p className="text-center mb-5">
                  {" "}
                  Proactively hunt for security weakness. Pivot from attack
                  surface discovery to vulnerability identification.
                </p>
              </div>
            </div>
            <div className="row text-center">
              <div className="col-md-4 col-sm-12 mt-5">
                <div className="d-flex justify-content-center align-items-center">
                  <img
                    src="https://hackertarget.com/images/shield-security.webp"
                    alt=""
                    height="60"
                    width="60"
                  />
                </div>
                <h4 className="h4">Trusted Tools</h4>
                <p>
                  Find security holes with trusted open source tools. Get access
                  to tools used by penetration testers and security
                  professionals around the world.
                </p>
              </div>
              <div className="col-md-4 col-sm-12 mt-5">
                <div className="d-flex justify-content-center align-items-center">
                  <img
                    src="https://hackertarget.com/images/threat-actor.webp"
                    alt=""
                    height="60"
                    width="60"
                  />
                </div>
                <h4 className="h4">Attacker Focused</h4>
                <p>
                  Hunt vulnerabilities from the attackers perspective.
                  Simulating real world security events, testing vulnerabilities
                  and incident response.
                </p>
              </div>
              <div className="col-md-4 col-sm-12 mt-5">
                <div className="d-flex justify-content-center align-items-center">
                  <img
                    src="https://hackertarget.com/images/cybersecurity-eye.webp"
                    alt=""
                    height="60"
                    width="60"
                  />
                </div>
                <h4 className="h4">Know Your Network</h4>
                <p>
                  Discover the attack surface with tools and open source
                  intelligence. Protect your network with improved visibility.
                </p>
              </div>
            </div>
            <div className="row text-center">
              <div className="col-md-4 col-sm-12 mt-5">
                <div className="d-flex justify-content-center align-items-center">
                  <img
                    src="https://hackertarget.com/images/global-security.webp"
                    alt="Fingerprint Security"
                    height="60"
                    width="60"
                  />
                </div>
                <h4 className="h4">Experience</h4>
                <p>
                  Over 1 million scans performed last year. Our vulnerability
                  scanners have been launching packets since 2007.
                </p>
              </div>
              <div className="col-md-4 col-sm-12 mt-5">
                <div className="d-flex justify-content-center align-items-center">
                  <img
                    src="https://hackertarget.com/images/fingerprint-security.webp"
                    alt="Global Security"
                    height="60"
                    width="60"
                  />
                </div>
                <h4 className="h4">Find the Problem</h4>
                <p>
                  Fixing security issues requires you find them. Identify the
                  issue, re-mediate the risk and test again to be sure.
                </p>
              </div>
              <div className="col-md-4 col-sm-12 mt-5">
                <div className="d-flex justify-content-center align-items-center">
                  <img
                    src="https://hackertarget.com/images/network-performance.webp"
                    alt="Network Performance"
                    height="60"
                    width="60"
                  />
                </div>
                <h4 className="h4">Performance</h4>
                <p>
                  Fast servers optimized for vulnerability scanning across the
                  Internet. No maintenance or installation required.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row features py-5">
        <div className="container mt-5">
          <div className="row mt-5">
            <div className="col-md-6 col-sm-12 d-flex align-items-center">
              <img
                src="https://mir-s3-cdn-cf.behance.net/project_modules/fs/06d35a157128039.6373ad899aeb7.jpg"
                alt=""
                height="600px"
                width="auto"
              />
            </div>
            <div className="col-md-6 col-sm-12">
              <h3 className="h3">Key Features</h3>
              <p>
                There is a reason why Fortune 100 companies, large government
                agencies and IT professionals from around the world are renewing
                each year.
              </p>
              <div className="row checkbox">
                <div className="col-2 d-flex align-items-center">
                  <i className="fa-solid fa-check-to-slot fa-2xl"></i>
                </div>
                <div className="col-10">
                  <h5 className="h5">Attack Surface Discovery</h5>
                  <p>
                    Find forgotten assets and poorly maintained endpoints.
                    Network visibility for Red and Blue Teams.
                  </p>
                </div>
              </div>
              <div className="row checkbox">
                <div className="col-2 d-flex align-items-center">
                  <i className="fa-solid fa-check-to-slot fa-2xl"></i>
                </div>
                <div className="col-10">
                  <h5 className="h5">No Installation or Maintenance</h5>
                  <p>
                    Being a hosted service there is nothing to install or
                    maintain. Scan when you want from anywhere.
                  </p>
                </div>
              </div>
              <div className="row checkbox">
                <div className="col-2 d-flex align-items-center">
                  <i className="fa-solid fa-check-to-slot fa-2xl"></i>
                </div>
                <div className="col-10">
                  <h5 className="h5">Vulnerability Management</h5>
                  <p>
                    Schedule OpenVAS and Nmap for ongoing vulnerability
                    detection and firewall monitoring.
                  </p>
                </div>
              </div>
              <div className="row checkbox">
                <div className="col-2 d-flex align-items-center">
                  <i className="fa-solid fa-check-to-slot fa-2xl"></i>
                </div>
                <div className="col-10">
                  <h5 className="h5">Simple Interface</h5>
                  <p>
                    Launch vulnerability scans with a simple form. Select
                    required options and wait for your results.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            {/* Contact Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <i className="fa-solid fa-envelope fa-xl"></i>
                <a
                  href="mailto:scam.sleuth0101@gmail.com"
                  className="hover:text-gray-400 transition"
                >
                  scam.sleuth0101@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <i className="fa-solid fa-phone fa-xl"></i>
                <a
                  href="tel:+911234567890"
                  className="hover:text-gray-400 transition"
                >
                  +91-1234567890
                </a>
              </div>
            </div>

            {/* Team Members Section */}
            <div>
              <h3 className="text-lg font-semibold mb-3">
                <i className="fa-solid fa-users"></i> Team Members
              </h3>
              <p className="text-gray-400">Saptarshi Ghosh</p>
              <p className="text-gray-400">Shibam Chakraborty</p>
              <p className="text-gray-400">Shirin Parveen</p>
              <p className="text-gray-400">Shreya Ghosh</p>
              <p className="text-gray-400">Soham Das</p>
              <p className="text-gray-400">Srinjay Fadikar</p>
            </div>

            {/* Team Name Section */}
            <div className="flex justify-center md:justify-end items-center">
              <h2 className="text-2xl font-bold">Team Human Cybrogs</h2>
            </div>
          </div>

          {/* Footer Line */}
          <div className="border-t border-gray-700 mt-6 pt-4 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Scam Sleuth. All Rights Reserved.
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
