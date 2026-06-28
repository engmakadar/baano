import { useState } from "react";
import { motion } from "framer-motion";
import { Baby, Phone, Clock, CheckCircle, Search } from "lucide-react";
import { StatCard, DashboardSection } from "@/components/DashboardWidgets";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const motherBookings = [
  { id: "MCH-M001", name: "Amina Abdi", phone: "+252 61 345 6789", service: "Prenatal Checkup", week: "24 weeks", bookedVia: "USSD", date: "2025-12-11", status: "confirmed" },
  { id: "MCH-M002", name: "Fatima Omar", phone: "+252 61 567 8901", service: "Nutrition Counseling", week: "16 weeks", bookedVia: "USSD", date: "2025-12-11", status: "pending" },
  { id: "MCH-M003", name: "Halima Farah", phone: "+252 61 789 0123", service: "Delivery Preparation", week: "36 weeks", bookedVia: "Walk-in", date: "2025-12-12", status: "confirmed" },
  { id: "MCH-M004", name: "Zahra Yusuf", phone: "+252 61 890 1234", service: "Postnatal Care", week: "Postnatal", bookedVia: "USSD", date: "2025-12-12", status: "completed" },
];

const childBookings = [
  { id: "MCH-C001", name: "Baby Hassan", phone: "+252 61 234 5678", service: "DPT3 Vaccination", age: "14 weeks", bookedVia: "USSD", date: "2025-12-11", status: "confirmed" },
  { id: "MCH-C002", name: "Baby Amina", phone: "+252 61 345 6789", service: "Growth Monitoring", age: "6 months", bookedVia: "USSD", date: "2025-12-11", status: "pending" },
  { id: "MCH-C003", name: "Baby Yusuf", phone: "+252 61 456 7890", service: "Measles Vaccine", age: "9 months", bookedVia: "Walk-in", date: "2025-12-12", status: "confirmed" },
  { id: "MCH-C004", name: "Baby Fatima", phone: "+252 61 567 8901", service: "Nutrition Assessment", age: "18 months", bookedVia: "USSD", date: "2025-12-12", status: "completed" },
];

const statusColors: Record<string, string> = {
  confirmed: "bg-primary/10 text-primary",
  pending: "bg-secondary/20 text-secondary-foreground",
  completed: "bg-muted text-muted-foreground",
};

const MCHBookings = () => {
  const [search, setSearch] = useState("");

  const totalBookings = motherBookings.length + childBookings.length;
  const pending = [...motherBookings, ...childBookings].filter((b) => b.status === "pending").length;
  const ussdBookings = [...motherBookings, ...childBookings].filter((b) => b.bookedVia === "USSD").length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">MCH Bookings</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Mother and child healthcare bookings via USSD (*700#) and walk-in registrations.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Baby} label="Total Bookings" value={String(totalBookings)} />
        <StatCard icon={Clock} label="Pending" value={String(pending)} />
        <StatCard icon={Phone} label="USSD Bookings" value={String(ussdBookings)} change={`${Math.round((ussdBookings / totalBookings) * 100)}%`} positive />
      </div>

      <Tabs defaultValue="mothers" className="space-y-4">
        <TabsList>
          <TabsTrigger value="mothers">Mother Bookings</TabsTrigger>
          <TabsTrigger value="children">Child Bookings</TabsTrigger>
        </TabsList>

        <TabsContent value="mothers">
          <DashboardSection title="Maternal Healthcare Bookings">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search mother bookings..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Booking ID</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Mother Name</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Service</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Pregnancy</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Booked Via</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Date</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {motherBookings
                    .filter((b) => b.name.toLowerCase().includes(search.toLowerCase()))
                    .map((b) => (
                      <tr key={b.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                        <td className="py-3 px-3 font-mono text-xs text-muted-foreground">{b.id}</td>
                        <td className="py-3 px-3">
                          <div className="font-medium text-foreground">{b.name}</div>
                          <div className="text-xs text-muted-foreground">{b.phone}</div>
                        </td>
                        <td className="py-3 px-3 text-muted-foreground">{b.service}</td>
                        <td className="py-3 px-3 text-muted-foreground">{b.week}</td>
                        <td className="py-3 px-3">
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${b.bookedVia === "USSD" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                            {b.bookedVia}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-xs text-muted-foreground">{b.date}</td>
                        <td className="py-3 px-3">
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[b.status]}`}>{b.status}</span>
                        </td>
                        <td className="py-3 px-3">
                          {b.status === "pending" && (
                            <Button size="sm" variant="outline" className="h-7 text-xs">Confirm</Button>
                          )}
                          {b.status === "confirmed" && (
                            <Button size="sm" className="h-7 text-xs">Check In</Button>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </DashboardSection>
        </TabsContent>

        <TabsContent value="children">
          <DashboardSection title="Child Healthcare Bookings">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Booking ID</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Child Name</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Service</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Age</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Booked Via</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Date</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {childBookings.map((b) => (
                    <tr key={b.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-3 font-mono text-xs text-muted-foreground">{b.id}</td>
                      <td className="py-3 px-3">
                        <div className="font-medium text-foreground">{b.name}</div>
                        <div className="text-xs text-muted-foreground">{b.phone}</div>
                      </td>
                      <td className="py-3 px-3 text-muted-foreground">{b.service}</td>
                      <td className="py-3 px-3 text-muted-foreground">{b.age}</td>
                      <td className="py-3 px-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${b.bookedVia === "USSD" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                          {b.bookedVia}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-xs text-muted-foreground">{b.date}</td>
                      <td className="py-3 px-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[b.status]}`}>{b.status}</span>
                      </td>
                      <td className="py-3 px-3">
                        {b.status === "pending" && (
                          <Button size="sm" variant="outline" className="h-7 text-xs">Confirm</Button>
                        )}
                        {b.status === "confirmed" && (
                          <Button size="sm" className="h-7 text-xs">Check In</Button>
                        )}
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

export default MCHBookings;
