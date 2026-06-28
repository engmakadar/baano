import { Routes, Route } from "react-router-dom";
import {
  Users,
  ClipboardList,
  Hospital,
  Activity,
  FileText,
  BarChart3,
} from "lucide-react";
import PortalLayout from "@/components/PortalLayout";
import NGODashboard from "@/pages/ngo/NGODashboard";
import NGOPrograms from "@/pages/ngo/NGOPrograms";
import NGOBeneficiaries from "@/pages/ngo/NGOBeneficiaries";
import NGOFacilities from "@/pages/ngo/NGOFacilities";
import NGOReports from "@/pages/ngo/NGOReports";
import NGOMonitoring from "@/pages/ngo/NGOMonitoring";

const navItems = [
  { title: "Dashboard", url: "/ngo", icon: Activity },
  { title: "Programs", url: "/ngo/programs", icon: ClipboardList },
  { title: "Beneficiaries", url: "/ngo/beneficiaries", icon: Users },
  { title: "Facilities", url: "/ngo/facilities", icon: Hospital },
  { title: "Monitoring", url: "/ngo/monitoring", icon: BarChart3 },
  { title: "Reports", url: "/ngo/reports", icon: FileText },
];

const NGOPortal = () => {
  return (
    <PortalLayout portalType="ngo" navItems={navItems}>
      <Routes>
        <Route index element={<NGODashboard />} />
        <Route path="programs" element={<NGOPrograms />} />
        <Route path="beneficiaries" element={<NGOBeneficiaries />} />
        <Route path="facilities" element={<NGOFacilities />} />
        <Route path="monitoring" element={<NGOMonitoring />} />
        <Route path="reports" element={<NGOReports />} />
      </Routes>
    </PortalLayout>
  );
};

export default NGOPortal;
