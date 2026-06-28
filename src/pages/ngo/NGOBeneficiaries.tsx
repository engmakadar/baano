import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Search,
  Upload,
  Plus,
  Phone,
  MapPin,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  X,
  Download,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Beneficiary {
  id: string;
  name: string;
  phone: string;
  gender: "Male" | "Female";
  age: number;
  location: string;
  programs: string[];
  facility: string;
  status: "active" | "inactive" | "pending";
  ussdRegistered: boolean;
}

const mockBeneficiaries: Beneficiary[] = [
  { id: "BN-0001", name: "Amina Hassan Mohamed", phone: "+252 61 234 5678", gender: "Female", age: 28, location: "Hodan, Mogadishu", programs: ["Maternal Care", "Nutrition"], facility: "Hodan MCH Center", status: "active", ussdRegistered: true },
  { id: "BN-0002", name: "Mohamed Ali Abdi", phone: "+252 61 345 6789", gender: "Male", age: 2, location: "Wadajir, Mogadishu", programs: ["Vaccination"], facility: "Banadir Hospital", status: "active", ussdRegistered: true },
  { id: "BN-0003", name: "Fatima Omar Ibrahim", phone: "+252 62 456 7890", gender: "Female", age: 32, location: "Karaan, Mogadishu", programs: ["Maternal Care"], facility: "MCH Center Mogadishu", status: "active", ussdRegistered: true },
  { id: "BN-0004", name: "Ahmed Yusuf Hassan", phone: "+252 61 567 8901", gender: "Male", age: 4, location: "Yaqshid, Mogadishu", programs: ["Vaccination", "Child Health"], facility: "Banadir Hospital", status: "active", ussdRegistered: false },
  { id: "BN-0005", name: "Halima Abdi Farah", phone: "+252 63 678 9012", gender: "Female", age: 25, location: "Hawl Wadaag, Mogadishu", programs: ["Nutrition"], facility: "Medina Hospital", status: "pending", ussdRegistered: false },
  { id: "BN-0006", name: "Abdirahman Nur Ali", phone: "+252 61 789 0123", gender: "Male", age: 1, location: "Shibis, Mogadishu", programs: ["Vaccination"], facility: "SOS Hospital", status: "active", ussdRegistered: true },
  { id: "BN-0007", name: "Sahra Mohamed Jama", phone: "+252 62 890 1234", gender: "Female", age: 30, location: "Bondhere, Mogadishu", programs: ["Maternal Care", "Nutrition"], facility: "Hodan MCH Center", status: "active", ussdRegistered: true },
  { id: "BN-0008", name: "Yusuf Ibrahim Aden", phone: "+252 61 901 2345", gender: "Male", age: 3, location: "Dharkenley, Mogadishu", programs: ["Child Health", "Vaccination"], facility: "Keysaney Hospital", status: "inactive", ussdRegistered: false },
];

const statusColors: Record<string, string> = {
  active: "bg-primary/10 text-primary",
  inactive: "bg-muted text-muted-foreground",
  pending: "bg-secondary/10 text-secondary-foreground",
};

const NGOBeneficiaries = () => {
  const [search, setSearch] = useState("");
  const [filterProgram, setFilterProgram] = useState("all");
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [uploadStep, setUploadStep] = useState<"upload" | "preview" | "done">("upload");

  const filtered = mockBeneficiaries.filter((b) => {
    const matchesSearch =
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase()) ||
      b.phone.includes(search);
    const matchesProgram = filterProgram === "all" || b.programs.some((p) => p.toLowerCase().includes(filterProgram.toLowerCase()));
    return matchesSearch && matchesProgram;
  });

  const resetUpload = () => {
    setUploadStep("upload");
    setUploadDialogOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">Beneficiary Management</h2>
          <p className="text-muted-foreground text-sm mt-1">Register, upload, and assign beneficiaries to healthcare programs.</p>
        </div>
        <div className="flex gap-2">
          {/* Bulk Upload Dialog */}
          <Dialog open={uploadDialogOpen} onOpenChange={(open) => { if (!open) resetUpload(); else setUploadDialogOpen(true); }}>
            <DialogTrigger asChild>
              <Button variant="outline"><Upload className="w-4 h-4 mr-2" /> Bulk Upload</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle className="font-display">Bulk Beneficiary Upload</DialogTitle>
              </DialogHeader>

              {uploadStep === "upload" && (
                <div className="space-y-4 pt-2">
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <FileSpreadsheet className="w-10 h-10 mx-auto mb-3 text-muted-foreground" />
                    <p className="text-sm font-medium text-foreground">Drop your CSV or Excel file here</p>
                    <p className="text-xs text-muted-foreground mt-1">or click to browse files</p>
                    <p className="text-xs text-muted-foreground mt-3">Required columns: Full Name, Phone, Gender, Age/DOB, Location</p>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <Download className="w-4 h-4 mr-2" /> Download Template (CSV)
                  </Button>
                  <div className="space-y-2">
                    <Label>Assign Programs</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Select program(s)" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vaccination">Vaccination</SelectItem>
                        <SelectItem value="treatment">Medical Treatment</SelectItem>
                        <SelectItem value="nutrition">Nutrition Support</SelectItem>
                        <SelectItem value="maternal">Maternal & Pregnancy Care</SelectItem>
                        <SelectItem value="child_health">Child Healthcare</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={resetUpload}>Cancel</Button>
                    <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90" onClick={() => setUploadStep("preview")}>Upload & Validate</Button>
                  </div>
                </div>
              )}

              {uploadStep === "preview" && (
                <div className="space-y-4 pt-2">
                  <div className="bg-accent/50 rounded-lg p-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      <span className="text-foreground font-medium">156 records validated successfully</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <AlertCircle className="w-4 h-4 text-destructive" />
                      <span className="text-muted-foreground">3 duplicates detected (will be skipped)</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <AlertCircle className="w-4 h-4 text-secondary" />
                      <span className="text-muted-foreground">2 rows missing phone number (optional)</span>
                    </div>
                  </div>
                  <div className="border rounded-lg overflow-hidden max-h-40 overflow-y-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="text-xs">Name</TableHead>
                          <TableHead className="text-xs">Phone</TableHead>
                          <TableHead className="text-xs">Gender</TableHead>
                          <TableHead className="text-xs">Location</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow><TableCell className="text-xs">Amina Hassan</TableCell><TableCell className="text-xs">+252 61 111 2222</TableCell><TableCell className="text-xs">F</TableCell><TableCell className="text-xs">Hodan</TableCell></TableRow>
                        <TableRow><TableCell className="text-xs">Mohamed Ali</TableCell><TableCell className="text-xs">+252 61 333 4444</TableCell><TableCell className="text-xs">M</TableCell><TableCell className="text-xs">Wadajir</TableCell></TableRow>
                        <TableRow><TableCell className="text-xs">Fatima Omar</TableCell><TableCell className="text-xs">+252 62 555 6666</TableCell><TableCell className="text-xs">F</TableCell><TableCell className="text-xs">Karaan</TableCell></TableRow>
                      </TableBody>
                    </Table>
                  </div>
                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setUploadStep("upload")}>Back</Button>
                    <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90" onClick={() => setUploadStep("done")}>Confirm & Import</Button>
                  </div>
                </div>
              )}

              {uploadStep === "done" && (
                <div className="text-center py-6 space-y-3">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-primary" />
                  <h3 className="text-lg font-display font-semibold text-foreground">Upload Successful!</h3>
                  <p className="text-sm text-muted-foreground">156 beneficiaries imported and assigned to programs.</p>
                  <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90" onClick={resetUpload}>Close</Button>
                </div>
              )}
            </DialogContent>
          </Dialog>

          {/* Add Single Beneficiary */}
          <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90"><Plus className="w-4 h-4 mr-2" /> Add Beneficiary</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="font-display">Register Beneficiary</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input placeholder="Enter full name" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input placeholder="+252 6X XXX XXXX" />
                  </div>
                  <div className="space-y-2">
                    <Label>Gender</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Date of Birth</Label>
                    <Input type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label>Location</Label>
                    <Input placeholder="e.g. Hodan, Mogadishu" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Assign Programs</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select program(s)" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vaccination">Vaccination</SelectItem>
                      <SelectItem value="treatment">Medical Treatment</SelectItem>
                      <SelectItem value="nutrition">Nutrition Support</SelectItem>
                      <SelectItem value="maternal">Maternal & Pregnancy Care</SelectItem>
                      <SelectItem value="child_health">Child Healthcare</SelectItem>
                    </SelectContent>
                  </Select>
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
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <Button variant="outline" onClick={() => setAddDialogOpen(false)}>Cancel</Button>
                  <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90" onClick={() => setAddDialogOpen(false)}>Register</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search by name, ID, or phone..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={filterProgram} onValueChange={setFilterProgram}>
          <SelectTrigger className="w-full sm:w-48"><SelectValue placeholder="All Programs" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Programs</SelectItem>
            <SelectItem value="vaccination">Vaccination</SelectItem>
            <SelectItem value="treatment">Medical Treatment</SelectItem>
            <SelectItem value="nutrition">Nutrition</SelectItem>
            <SelectItem value="maternal">Maternal Care</SelectItem>
            <SelectItem value="child">Child Health</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-card border border-border rounded-lg p-3 text-center">
          <div className="text-xl font-display font-bold text-foreground">{mockBeneficiaries.length}</div>
          <div className="text-xs text-muted-foreground">Total</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-3 text-center">
          <div className="text-xl font-display font-bold text-primary">{mockBeneficiaries.filter(b => b.status === "active").length}</div>
          <div className="text-xs text-muted-foreground">Active</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-3 text-center">
          <div className="text-xl font-display font-bold text-foreground">{mockBeneficiaries.filter(b => b.ussdRegistered).length}</div>
          <div className="text-xs text-muted-foreground">USSD Registered</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-3 text-center">
          <div className="text-xl font-display font-bold text-foreground">{mockBeneficiaries.filter(b => b.status === "pending").length}</div>
          <div className="text-xs text-muted-foreground">Pending</div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs font-semibold">ID</TableHead>
                <TableHead className="text-xs font-semibold">Name</TableHead>
                <TableHead className="text-xs font-semibold">Phone</TableHead>
                <TableHead className="text-xs font-semibold">Gender</TableHead>
                <TableHead className="text-xs font-semibold">Age</TableHead>
                <TableHead className="text-xs font-semibold">Location</TableHead>
                <TableHead className="text-xs font-semibold">Programs</TableHead>
                <TableHead className="text-xs font-semibold">Facility</TableHead>
                <TableHead className="text-xs font-semibold">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((b) => (
                <TableRow key={b.id} className="cursor-pointer">
                  <TableCell className="text-xs font-mono text-muted-foreground">{b.id}</TableCell>
                  <TableCell className="text-sm font-medium text-foreground">{b.name}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{b.phone}</span>
                  </TableCell>
                  <TableCell className="text-xs">{b.gender}</TableCell>
                  <TableCell className="text-xs">{b.age}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{b.location}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {b.programs.map((p) => (
                        <Badge key={p} variant="outline" className="text-[10px] px-1.5 py-0">{p}</Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{b.facility}</TableCell>
                  <TableCell>
                    <Badge className={`text-[10px] ${statusColors[b.status]}`}>{b.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-10 text-muted-foreground">
            <Users className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="text-sm">No beneficiaries found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NGOBeneficiaries;
