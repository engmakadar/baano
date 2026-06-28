import { Routes, Route } from "react-router-dom";
import {
  Users,
  ClipboardList,
  Hospital,
  Activity,
  FileText,
  BarChart3,
  UserCog,
  Stethoscope,
  Pill,
  Eye,
} from "lucide-react";
import PortalLayout from "@/components/PortalLayout";
import GovDashboard from "@/pages/government/GovDashboard";
import GovFacilities from "@/pages/government/GovFacilities";
import GovStaff from "@/pages/government/GovStaff";
import GovCases from "@/pages/government/GovCases";
import GovPrograms from "@/pages/government/GovPrograms";
import GovSupplies from "@/pages/government/GovSupplies";
import GovReports from "@/pages/government/GovReports";
import GovMonitoring from "@/pages/government/GovMonitoring";

const navItems = [
  { title: "Dashboard", url: "/government", icon: Activity },
  { title: "Facilities", url: "/government/facilities", icon: Hospital },
  { title: "Staff", url: "/government/staff", icon: UserCog },
  { title: "Cases", url: "/government/cases", icon: Stethoscope },
  { title: "Programs", url: "/government/programs", icon: ClipboardList },
  { title: "Supplies", url: "/government/supplies", icon: Pill },
  { title: "Reports", url: "/government/reports", icon: FileText },
  { title: "Monitoring", url: "/government/monitoring", icon: Eye },
];

const GovernmentPortal = () => {
  return (
    <PortalLayout portalType="government" navItems={navItems}>
      <Routes>
        <Route index element={<GovDashboard />} />
        <Route path="facilities" element={<GovFacilities />} />
        <Route path="staff" element={<GovStaff />} />
        <Route path="cases" element={<GovCases />} />
        <Route path="programs" element={<GovPrograms />} />
        <Route path="supplies" element={<GovSupplies />} />
        <Route path="reports" element={<GovReports />} />
        <Route path="monitoring" element={<GovMonitoring />} />
      </Routes>
    </PortalLayout>
  );
};

export default GovernmentPortal;
