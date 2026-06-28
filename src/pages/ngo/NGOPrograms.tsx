import { useState } from "react";
import { motion } from "framer-motion";
import {
  ClipboardList,
  Plus,
  Search,
  Calendar,
  Hospital,
  Users,
  Syringe,
  Heart,
  Baby,
  Stethoscope,
  Apple,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DashboardSection } from "@/components/DashboardWidgets";

const programTypes = [
  { value: "vaccination", label: "Vaccination", icon: Syringe },
  { value: "treatment", label: "Medical Treatment", icon: Stethoscope },
  { value: "nutrition", label: "Nutrition Support", icon: Apple },
  { value: "maternal", label: "Maternal & Pregnancy Care", icon: Heart },
  { value: "child_health", label: "Child Healthcare", icon: Baby },
];

const statusColors: Record<string, string> = {
  active: "bg-primary/10 text-primary border-primary/20",
  pending: "bg-secondary/10 text-secondary-foreground border-secondary/20",
  completed: "bg-muted text-muted-foreground border-border",
  draft: "bg-accent text-accent-foreground border-border",
};

interface Program {
  id: string;
  name: string;
  type: string;
  description: string;
  status: "active" | "pending" | "completed" | "draft";
  startDate: string;
  endDate: string;
  facility: string;
  capacity: number;
  enrolled: number;
  ussdPublished: boolean;
}

const mockPrograms: Program[] = [
  { id: "1", name: "Childhood Vaccination Drive", type: "vaccination", description: "DPT, Polio, and Measles vaccinations for children under 5", status: "active", startDate: "2026-01-15", endDate: "2026-06-30", facility: "Banadir Hospital", capacity: 500, enrolled: 342, ussdPublished: true },
  { id: "2", name: "Maternal Nutrition Support", type: "nutrition", description: "Nutritional supplements and counseling for pregnant mothers", status: "active", startDate: "2026-02-01", endDate: "2026-08-31", facility: "MCH Center Mogadishu", capacity: 300, enrolled: 198, ussdPublished: true },
  { id: "3", name: "Emergency Medical Treatment", type: "treatment", description: "Emergency outpatient care for displaced populations", status: "pending", startDate: "2026-03-01", endDate: "2026-09-30", facility: "Medina Hospital", capacity: 200, enrolled: 85, ussdPublished: false },
  { id: "4", name: "Prenatal Care Program", type: "maternal", description: "Regular check-ups and monitoring for expectant mothers", status: "active", startDate: "2026-01-01", endDate: "2026-12-31", facility: "Hodan MCH Center", capacity: 400, enrolled: 267, ussdPublished: true },
  { id: "5", name: "Child Healthcare Outreach", type: "child_health", description: "Comprehensive child health screening and treatment", status: "completed", startDate: "2025-06-01", endDate: "2025-12-31", facility: "SOS Hospital", capacity: 450, enrolled: 412, ussdPublished: false },
  { id: "6", name: "Polio Immunization Campaign", type: "vaccination", description: "Mass polio vaccination for children 0-5 years", status: "draft", startDate: "2026-04-01", endDate: "2026-04-30", facility: "Banadir Hospital", capacity: 1000, enrolled: 0, ussdPublished: false },
];

const NGOPrograms = () => {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = mockPrograms.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.facility.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "all" || p.type === filterType;
    const matchesStatus = filterStatus === "all" || p.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getTypeIcon = (type: string) => {
    const found = programTypes.find((t) => t.value === type);
    return found ? found.icon : ClipboardList;
  };

  const getTypeLabel = (type: string) => {
    const found = programTypes.find((t) => t.value === type);
    return found ? found.label : type;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">Program Management</h2>
          <p className="text-muted-foreground text-sm mt-1">Create and manage healthcare programs for beneficiaries.</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90">
              <Plus className="w-4 h-4 mr-2" /> New Program
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-display">Create New Program</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label>Program Name</Label>
                <Input placeholder="e.g. Childhood Vaccination Drive" />
              </div>
              <div className="space-y-2">
                <Label>Program Type</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    {programTypes.map((t) => (
                      <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Description & Objectives</Label>
                <Textarea placeholder="Describe the program goals and objectives..." rows={3} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input type="date" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Assigned Facility</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select facility" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="banadir">Banadir Hospital</SelectItem>
                    <SelectItem value="mch_mogadishu">MCH Center Mogadishu</SelectItem>
                    <SelectItem value="medina">Medina Hospital</SelectItem>
                    <SelectItem value="hodan_mch">Hodan MCH Center</SelectItem>
                    <SelectItem value="sos">SOS Hospital</SelectItem>
                    <SelectItem value="keysaney">Keysaney Hospital</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Service Capacity (beneficiaries)</Label>
                <Input type="number" placeholder="e.g. 500" />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90" onClick={() => setDialogOpen(false)}>Create Program</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search programs or facilities..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full sm:w-48"><SelectValue placeholder="All Types" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {programTypes.map((t) => (
              <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-40"><SelectValue placeholder="All Statuses" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Program Cards */}
      <div className="grid gap-4">
        {filtered.map((program, i) => {
          const TypeIcon = getTypeIcon(program.type);
          const progressPercent = program.capacity > 0 ? Math.round((program.enrolled / program.capacity) * 100) : 0;

          return (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-xl p-5 hover:shadow-card transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shrink-0">
                  <TypeIcon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{program.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{program.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {program.ussdPublished && (
                        <Badge variant="outline" className="text-xs border-primary/30 text-primary">USSD Live</Badge>
                      )}
                      <Badge className={`text-xs ${statusColors[program.status]}`}>{program.status}</Badge>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{program.startDate} — {program.endDate}</span>
                    <span className="flex items-center gap-1"><Hospital className="w-3.5 h-3.5" />{program.facility}</span>
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{program.enrolled} / {program.capacity} enrolled</span>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Enrollment</span>
                      <span className="font-medium text-foreground">{progressPercent}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-primary rounded-full h-1.5 transition-all" style={{ width: `${progressPercent}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <ClipboardList className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm">No programs found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NGOPrograms;
