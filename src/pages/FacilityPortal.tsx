import { Routes, Route } from "react-router-dom";
import {
  Activity,
  Hospital,
  Baby,
  Pill,
  Phone,
  Users,
  FileText,
  ClipboardList,
  Stethoscope,
  BedDouble,
  Syringe,
  HeartPulse,
  Package,
} from "lucide-react";
import PortalLayout from "@/components/PortalLayout";

// Sub-pages
import FacilityDashboard from "@/pages/facility/FacilityDashboard";
import HMSPatients from "@/pages/facility/HMSPatients";
import HMSQueue from "@/pages/facility/HMSQueue";
import HMSHistory from "@/pages/facility/HMSHistory";
import HMSReports from "@/pages/facility/HMSReports";
import HMSStaff from "@/pages/facility/HMSStaff";
import MCHBookings from "@/pages/facility/MCHBookings";
import MCHServices from "@/pages/facility/MCHServices";
import PharmacyPrescriptions from "@/pages/facility/PharmacyPrescriptions";
import PharmacyInventory from "@/pages/facility/PharmacyInventory";
import PharmacyDispensing from "@/pages/facility/PharmacyDispensing";

const navItems = [
  { title: "Dashboard", url: "/facility", icon: Activity },
  // HMS
  { title: "Patients", url: "/facility/patients", icon: Users },
  { title: "USSD Queue", url: "/facility/queue", icon: Phone },
  { title: "Served History", url: "/facility/history", icon: ClipboardList },
  { title: "Medical Reports", url: "/facility/reports", icon: FileText },
  { title: "Staff & Doctors", url: "/facility/staff", icon: Stethoscope },
  // MCH
  { title: "MCH Bookings", url: "/facility/mch-bookings", icon: Baby },
  { title: "MCH Services", url: "/facility/mch-services", icon: HeartPulse },
  // Pharmacy
  { title: "Prescriptions", url: "/facility/prescriptions", icon: Syringe },
  { title: "Medicine Stock", url: "/facility/inventory", icon: Package },
  { title: "Dispensing", url: "/facility/dispensing", icon: Pill },
];

const FacilityPortal = () => {
  return (
    <PortalLayout portalType="facility" navItems={navItems}>
      <Routes>
        <Route index element={<FacilityDashboard />} />
        {/* HMS */}
        <Route path="patients" element={<HMSPatients />} />
        <Route path="queue" element={<HMSQueue />} />
        <Route path="history" element={<HMSHistory />} />
        <Route path="reports" element={<HMSReports />} />
        <Route path="staff" element={<HMSStaff />} />
        {/* MCH */}
        <Route path="mch-bookings" element={<MCHBookings />} />
        <Route path="mch-services" element={<MCHServices />} />
        {/* Pharmacy */}
        <Route path="prescriptions" element={<PharmacyPrescriptions />} />
        <Route path="inventory" element={<PharmacyInventory />} />
        <Route path="dispensing" element={<PharmacyDispensing />} />
      </Routes>
    </PortalLayout>
  );
};

export default FacilityPortal;
