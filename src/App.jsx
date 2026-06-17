import "./App.css";

function App() {
  const docs = [
    {
      name: "Aadhar Card",
      desc: "Unique Identification Document"
    },
    {
      name: "PAN Card",
      desc: "Permanent Account Number"
    },
    {
      name: "Driving License",
      desc: "Vehicle Driving Permit"
    },
    {
      name: "Voter ID",
      desc: "Election Identity Card"
    }
  ];

  return (
    <div className="container">

      <div className="header">
        <h1>DigiLocker</h1>
        <p>Store and Access Documents Securely</p>
      </div>

      <div className="card">
        <h2>Upload Document</h2>
        <input type="file" />
        <button>Upload</button>
      </div>

      <div className="document-list">
        {docs.map((doc,index)=>(
          <div className="document-card" key={index}>
            <h3>{doc.name}</h3>
            <p>{doc.desc}</p>
            <button>View</button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;