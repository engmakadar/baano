import { motion } from "framer-motion";
import { HeartPulse, Syringe, Apple, Baby, Stethoscope } from "lucide-react";
import { StatCard, DashboardSection } from "@/components/DashboardWidgets";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const vaccinationData = [
  { vaccine: "BCG", administered: 120, pending: 15 },
  { vaccine: "OPV", administered: 98, pending: 22 },
  { vaccine: "DPT", administered: 85, pending: 30 },
  { vaccine: "Measles", administered: 72, pending: 18 },
  { vaccine: "Hep B", administered: 110, pending: 10 },
];

const nutritionCases = [
  { id: "NUT-001", name: "Baby Amina", age: "8 months", category: "SAM", weight: "5.2 kg", muac: "11 cm", status: "active", lastVisit: "2025-12-08" },
  { id: "NUT-002", name: "Baby Yusuf", age: "14 months", category: "MAM", weight: "7.8 kg", muac: "12 cm", status: "active", lastVisit: "2025-12-09" },
  { id: "NUT-003", name: "Baby Fatima", age: "18 months", category: "Normal", weight: "9.5 kg", muac: "13.5 cm", status: "recovered", lastVisit: "2025-12-10" },
  { id: "NUT-004", name: "Baby Hassan", age: "6 months", category: "SAM", weight: "4.1 kg", muac: "10.5 cm", status: "critical", lastVisit: "2025-12-10" },
];

const pregnancyCases = [
  { id: "PRG-001", name: "Amina Abdi", age: 28, trimester: "2nd", weeks: 24, visits: 4, nextVisit: "2025-12-15", risk: "low" },
  { id: "PRG-002", name: "Halima Farah", age: 31, trimester: "3rd", weeks: 36, visits: 7, nextVisit: "2025-12-12", risk: "medium" },
  { id: "PRG-003", name: "Zahra Yusuf", age: 22, trimester: "1st", weeks: 10, visits: 2, nextVisit: "2025-12-18", risk: "low" },
  { id: "PRG-004", name: "Fadumo Ali", age: 35, trimester: "3rd", weeks: 34, visits: 6, nextVisit: "2025-12-13", risk: "high" },
];

const categoryColors: Record<string, string> = {
  SAM: "bg-destructive/10 text-destructive",
  MAM: "bg-secondary/20 text-secondary-foreground",
  Normal: "bg-primary/10 text-primary",
};

const riskColors: Record<string, string> = {
  low: "bg-primary/10 text-primary",
  medium: "bg-secondary/20 text-secondary-foreground",
  high: "bg-destructive/10 text-destructive",
};

const statusColors: Record<string, string> = {
  active: "bg-primary/10 text-primary",
  recovered: "bg-muted text-muted-foreground",
  critical: "bg-destructive/10 text-destructive",
};

const MCHServices = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">MCH Services</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Maternal and child health services — vaccination, nutrition, pregnancy support.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Syringe} label="Vaccinations (Month)" value="485" change="+12%" positive />
        <StatCard icon={Apple} label="Nutrition Cases" value="38" change="-5" />
        <StatCard icon={Baby} label="Active Pregnancies" value="24" />
        <StatCard icon={HeartPulse} label="Postnatal Cases" value="16" change="+3" positive />
      </div>

      <Tabs defaultValue="vaccination" className="space-y-4">
        <TabsList>
          <TabsTrigger value="vaccination">Vaccination</TabsTrigger>
          <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
          <TabsTrigger value="pregnancy">Pregnancy</TabsTrigger>
        </TabsList>

        <TabsContent value="vaccination">
          <DashboardSection title="Vaccination Program">
            <div className="h-64 mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={vaccinationData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="vaccine" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip />
                  <Bar dataKey="administered" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Administered" />
                  <Bar dataKey="pending" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} name="Pending" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Vaccine</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Administered</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Pending</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Completion Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {vaccinationData.map((v) => (
                    <tr key={v.vaccine} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-3 font-medium text-foreground">{v.vaccine}</td>
                      <td className="py-3 px-3 text-muted-foreground">{v.administered}</td>
                      <td className="py-3 px-3 text-muted-foreground">{v.pending}</td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: `${Math.round((v.administered / (v.administered + v.pending)) * 100)}%` }} />
                          </div>
                          <span className="text-xs text-muted-foreground">{Math.round((v.administered / (v.administered + v.pending)) * 100)}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashboardSection>
        </TabsContent>

        <TabsContent value="nutrition">
          <DashboardSection title="Nutrition Support Cases">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">ID</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Child</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Age</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Category</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Weight</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">MUAC</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Last Visit</th>
                  </tr>
                </thead>
                <tbody>
                  {nutritionCases.map((c) => (
                    <tr key={c.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-3 font-mono text-xs text-muted-foreground">{c.id}</td>
                      <td className="py-3 px-3 font-medium text-foreground">{c.name}</td>
                      <td className="py-3 px-3 text-muted-foreground">{c.age}</td>
                      <td className="py-3 px-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${categoryColors[c.category]}`}>{c.category}</span>
                      </td>
                      <td className="py-3 px-3 text-muted-foreground">{c.weight}</td>
                      <td className="py-3 px-3 text-muted-foreground">{c.muac}</td>
                      <td className="py-3 px-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[c.status]}`}>{c.status}</span>
                      </td>
                      <td className="py-3 px-3 text-xs text-muted-foreground">{c.lastVisit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashboardSection>
        </TabsContent>

        <TabsContent value="pregnancy">
          <DashboardSection title="Pregnancy Tracking">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">ID</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Mother</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Age</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Trimester</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Weeks</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Visits</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Next Visit</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {pregnancyCases.map((p) => (
                    <tr key={p.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-3 font-mono text-xs text-muted-foreground">{p.id}</td>
                      <td className="py-3 px-3 font-medium text-foreground">{p.name}</td>
                      <td className="py-3 px-3 text-muted-foreground">{p.age}</td>
                      <td className="py-3 px-3 text-muted-foreground">{p.trimester}</td>
                      <td className="py-3 px-3 text-muted-foreground">{p.weeks}</td>
                      <td className="py-3 px-3 text-muted-foreground">{p.visits}</td>
                      <td className="py-3 px-3 text-xs text-muted-foreground">{p.nextVisit}</td>
                      <td className="py-3 px-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${riskColors[p.risk]}`}>{p.risk}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashboardSection>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MCHServices;
