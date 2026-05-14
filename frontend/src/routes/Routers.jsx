import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

import Home from '../pages/Home';
import Services from '../pages/Services';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Contact from '../pages/Contact';
import Doctors from '../pages/Doctors/Doctors';
import AddMedicalRecord from "../pages/Doctors/AddMedicalRecord";
import MyMedicalRecords from "../Dashboard/userAccount/MyMedicalRecords";
import DoctorDetails from '../pages/Doctors/DoctorDetails';
import MyAccount from '../Dashboard/userAccount/MyAccount';
import Dashboard from '../Dashboard/doctorAccount/Dashboard';
import CheckoutSuccess from '../pages/Doctors/CheckoutSuccess';

const Routers = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="*"
        element={
          <ProtectedRoute allowedRoles={['patient', 'doctor']}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/add-record/:id" element={<AddMedicalRecord />}/>
              <Route path="/medical-records" element={<MyMedicalRecords />}/>
              <Route path="/doctors/:id" element={<DoctorDetails />} />
              <Route path="/CheckoutSuccess" element={<CheckoutSuccess />} />
              <Route path="/users/profile/me" element={<MyAccount />} />
              <Route path="/doctors/profile/me" element={<Dashboard />} />
            </Routes>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default Routers;