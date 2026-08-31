import React, { useState } from 'react';
import { PtrHeader } from '../components/Header';

const PtrPage = () => {
  const [isIpSelected, setIsIpSelected] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState('');

  const handleDropdownChange = (event) => {
    setIsIpSelected(event.target.value === 'ip');
  };

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleAnalyseClick = async () => {
    const data = {
      input: inputValue,
      isIp: isIpSelected,
    };

    try {
      const response = await fetch('http://127.0.0.1:5000/api/ptr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      console.log(result);
      setResult(result.message);
    } catch (error) {
      setResult('Error fetching data from the server.');
      console.error('Error:', error);
    }
  };

  return (
    <div>
      <div className='bgpg'>
      <div className="row sticky-top">
        <PtrHeader />
      </div>
      <div className="h-screen flex items-center justify-center">
        <div className="w-1/3 text-center p-6">
          <h1 className="text-4xl font-bold mb-4 text-white">PTR Records: A Gateway for Phishing Scams</h1>
          <p className="text-white mb-6">
            PTR (Pointer) Records, often used in DNS lookups, can unintentionally serve as a gateway for phishing scams. By exploiting misconfigured or spoofed PTR records, attackers can mask their identity and trick users into falling for malicious schemes.
          </p>
          <button className="bg-info text-white px-6 py-3 rounded-md shadow-md hover:bg-red-600">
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
              <div
  className="row card mt-5 mb-5 shadow-lg rounded-lg p-8"
  style={{
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    backdropFilter: 'blur(5px)',
  }}
>
  <div className="col mt-4 mb-4">
    <div className="row">
      <h3 className='h3'style={{ color: '#fff' }}>
        Enter {isIpSelected ? 'IP address' : 'Domain name'}
      </h3>
      <div className="mt-3">
        <select
          className="form-select border-2 border-black"
          onChange={handleDropdownChange}
          value={isIpSelected ? 'ip' : 'domain'}
        >
          <option value="domain">Use Domain Name</option>
          <option value="ip">Use IP Address</option>
        </select>
      </div>
      <div className="input-group mb-3 mt-3">
        <textarea
          className="form-control border-2 border-black"
          placeholder={
            isIpSelected ? 'e.g.: 192.168.1.1' : 'e.g.: user@example.com'
          }
          rows="10"
          value={inputValue}
          onChange={handleInputChange}
        />
      </div>
      <div className="col">
        <button className="btn btn-info text-white" onClick={handleAnalyseClick}>
          Scan
        </button>
      </div>
      <div className="row mt-4">
        <div className="col result">
          <h5 style={{ color: '#fff' }}>Result: {result}</h5>
        </div>
      </div>
    </div>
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

export default PtrPage;
