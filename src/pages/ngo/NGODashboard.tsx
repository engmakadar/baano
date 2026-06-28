import { motion } from "framer-motion";
import {
  Users,
  ClipboardList,
  Hospital,
  Syringe,
  Heart,
  Baby,
  Activity,
  UserPlus,
  Phone,
} from "lucide-react";
import { StatCard, ActivityItem, DashboardSection, ProgramCard } from "@/components/DashboardWidgets";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const NGODashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">NGO Dashboard</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Overview of beneficiaries, programs, and service delivery performance.
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Beneficiaries" value="2,847" change="+12%" positive />
        <StatCard icon={ClipboardList} label="Active Programs" value="18" change="+3" positive />
        <StatCard icon={Hospital} label="Partner Facilities" value="24" />
        <StatCard icon={Phone} label="USSD Bookings" value="1,362" change="+22%" positive />
      </div>

      {/* Service Delivery Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Syringe} label="Services Delivered" value="5,129" change="+8%" positive />
        <StatCard icon={Activity} label="Pending Services" value="438" change="-5%" positive />
        <StatCard icon={Heart} label="Completion Rate" value="87%" change="+3%" positive />
      </div>

      {/* Programs + Activity */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DashboardSection
            title="Recent Programs"
            action={
              <Button
                size="sm"
                className="bg-gradient-hero text-primary-foreground hover:opacity-90 text-xs h-8"
                onClick={() => navigate("/ngo/programs")}
              >
                View All
              </Button>
            }
          >
            <div className="space-y-3">
              <ProgramCard name="Childhood Vaccination Drive" status="active" beneficiaries={342} facility="Banadir Hospital" type="Vaccination" />
              <ProgramCard name="Maternal Nutrition Support" status="active" beneficiaries={198} facility="MCH Center Mogadishu" type="Nutrition" />
              <ProgramCard name="Emergency Medical Treatment" status="pending" beneficiaries={85} facility="Medina Hospital" type="Treatment" />
            </div>
          </DashboardSection>
        </div>

        <div>
          <DashboardSection title="Recent Activity">
            <div className="space-y-1">
              <ActivityItem icon={UserPlus} title="Bulk Upload Completed" description="156 beneficiaries added" time="2m ago" />
              <ActivityItem icon={Syringe} title="Vaccination Completed" description="DPT3 — Mohamed Ali (age 2)" time="15m ago" />
              <ActivityItem icon={Heart} title="Nutrition Package Delivered" description="Family ID: BN-2847" time="1h ago" />
              <ActivityItem icon={Baby} title="MCH Visit Scheduled" description="Fatima Omar — Week 32" time="2h ago" />
              <ActivityItem icon={Phone} title="USSD Booking Received" description="*700# — Vaccination request" time="3h ago" />
            </div>
          </DashboardSection>
        </div>
      </div>
    </div>
  );
};

export default NGODashboard;
