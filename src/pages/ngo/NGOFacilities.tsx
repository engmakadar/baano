import { motion } from "framer-motion";
import {
  Hospital,
  MapPin,
  Users,
  ClipboardList,
  Phone,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/DashboardWidgets";

interface Facility {
  id: string;
  name: string;
  type: "Hospital" | "MCH Center";
  location: string;
  contact: string;
  programs: number;
  beneficiaries: number;
  servicesDelivered: number;
  pendingServices: number;
  status: "active" | "inactive";
}

const mockFacilities: Facility[] = [
  { id: "F-001", name: "Banadir Hospital", type: "Hospital", location: "Banadir, Mogadishu", contact: "+252 61 100 2000", programs: 4, beneficiaries: 568, servicesDelivered: 1240, pendingServices: 45, status: "active" },
  { id: "F-002", name: "MCH Center Mogadishu", type: "MCH Center", location: "Hamar Weyne, Mogadishu", contact: "+252 61 200 3000", programs: 3, beneficiaries: 312, servicesDelivered: 890, pendingServices: 23, status: "active" },
  { id: "F-003", name: "Medina Hospital", type: "Hospital", location: "Medina, Mogadishu", contact: "+252 61 300 4000", programs: 2, beneficiaries: 185, servicesDelivered: 420, pendingServices: 67, status: "active" },
  { id: "F-004", name: "Hodan MCH Center", type: "MCH Center", location: "Hodan, Mogadishu", contact: "+252 61 400 5000", programs: 3, beneficiaries: 421, servicesDelivered: 1050, pendingServices: 31, status: "active" },
  { id: "F-005", name: "SOS Hospital", type: "Hospital", location: "Yaqshid, Mogadishu", contact: "+252 61 500 6000", programs: 2, beneficiaries: 290, servicesDelivered: 670, pendingServices: 18, status: "active" },
  { id: "F-006", name: "Keysaney Hospital", type: "Hospital", location: "Bondhere, Mogadishu", contact: "+252 61 600 7000", programs: 1, beneficiaries: 145, servicesDelivered: 310, pendingServices: 52, status: "inactive" },
];

const NGOFacilities = () => {
  const totalBeneficiaries = mockFacilities.reduce((sum, f) => sum + f.beneficiaries, 0);
  const totalDelivered = mockFacilities.reduce((sum, f) => sum + f.servicesDelivered, 0);
  const totalPending = mockFacilities.reduce((sum, f) => sum + f.pendingServices, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">Partner Facilities</h2>
        <p className="text-muted-foreground text-sm mt-1">Hospitals and MCH centers partnered with your programs.</p>
      </motion.div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Hospital} label="Total Facilities" value={String(mockFacilities.length)} />
        <StatCard icon={Users} label="Total Beneficiaries" value={totalBeneficiaries.toLocaleString()} />
        <StatCard icon={CheckCircle2} label="Services Delivered" value={totalDelivered.toLocaleString()} change="+12%" positive />
        <StatCard icon={Clock} label="Pending Services" value={totalPending.toLocaleString()} />
      </div>

      {/* Facility Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {mockFacilities.map((facility, i) => (
          <motion.div
            key={facility.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card border border-border rounded-xl p-5 hover:shadow-card transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shrink-0">
                  <Hospital className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{facility.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                    <MapPin className="w-3 h-3" /> {facility.location}
                  </div>
                </div>
              </div>
              <Badge variant="outline" className={facility.status === "active" ? "text-primary border-primary/30" : "text-muted-foreground"}>
                {facility.type}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="text-center p-2 bg-muted/50 rounded-lg">
                <div className="text-lg font-display font-bold text-foreground">{facility.programs}</div>
                <div className="text-[10px] text-muted-foreground">Programs</div>
              </div>
              <div className="text-center p-2 bg-muted/50 rounded-lg">
                <div className="text-lg font-display font-bold text-foreground">{facility.beneficiaries}</div>
                <div className="text-[10px] text-muted-foreground">Beneficiaries</div>
              </div>
              <div className="text-center p-2 bg-muted/50 rounded-lg">
                <div className="text-lg font-display font-bold text-primary">{facility.servicesDelivered}</div>
                <div className="text-[10px] text-muted-foreground">Delivered</div>
              </div>
              <div className="text-center p-2 bg-muted/50 rounded-lg">
                <div className="text-lg font-display font-bold text-foreground">{facility.pendingServices}</div>
                <div className="text-[10px] text-muted-foreground">Pending</div>
              </div>
            </div>

            <div className="flex items-center gap-1 mt-3 text-xs text-muted-foreground">
              <Phone className="w-3 h-3" /> {facility.contact}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NGOFacilities;
