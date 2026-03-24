import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      
      <Link to="/home">Home</Link> |
      <Link to="/dashboard">Dashboard</Link> |
      <Link to="/childdetails">Child Details</Link>
      <Link to="/vaccination">Vaccination</Link>
       <Link to="/settings">Settings</Link>
      <Link to="/motherdetails">Mother Details</Link>
        <Link to="/patientlist">Patient List</Link>
        <Link to="/childlist">ChildList</Link>
     
    </nav>
  );
}

export default Navbar;
