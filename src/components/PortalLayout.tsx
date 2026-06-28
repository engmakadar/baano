import { ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Building2, Landmark, Hospital, ChevronDown } from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { NavLink } from "@/components/NavLink";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logo from "@/assets/mhealthlogo.png";

export type PortalType = "ngo" | "government" | "facility";

interface PortalNavItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface PortalLayoutProps {
  portalType: PortalType;
  navItems: PortalNavItem[];
  children: ReactNode;
}

const portalMeta: Record<PortalType, { label: string; icon: React.ComponentType<{ className?: string }>; color: string }> = {
  ngo: { label: "NGO Portal", icon: Building2, color: "bg-gradient-hero" },
  government: { label: "Government Portal", icon: Landmark, color: "bg-gradient-gold" },
  facility: { label: "Facility Portal", icon: Hospital, color: "bg-accent" },
};

const allPortals: { type: PortalType; path: string }[] = [
  { type: "ngo", path: "/ngo" },
  { type: "government", path: "/government" },
  { type: "facility", path: "/facility" },
];

const PortalLayout = ({ portalType, navItems, children }: PortalLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const current = portalMeta[portalType];
  const CurrentIcon = current.icon;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <Sidebar collapsible="icon">
          <SidebarHeader className="p-4">
            {/* Portal Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 w-full rounded-lg p-2 hover:bg-sidebar-accent transition-colors text-left">
                  <div className={`w-8 h-8 rounded-lg ${current.color} flex items-center justify-center shrink-0`}>
                    <CurrentIcon className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
                    <div className="text-sm font-display font-semibold text-sidebar-foreground truncate">
                      {current.label}
                    </div>
                    <div className="text-xs text-sidebar-foreground/50">Baano Health</div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-sidebar-foreground/50 shrink-0 group-data-[collapsible=icon]:hidden" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {allPortals.map((p) => {
                  const meta = portalMeta[p.type];
                  const Icon = meta.icon;
                  return (
                    <DropdownMenuItem
                      key={p.type}
                      onClick={() => navigate(p.path)}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <div className={`w-7 h-7 rounded-md ${meta.color} flex items-center justify-center`}>
                        <Icon className="w-3.5 h-3.5 text-primary-foreground" />
                      </div>
                      <span className="font-medium">{meta.label}</span>
                    </DropdownMenuItem>
                  );
                })}
                <DropdownMenuItem
                  onClick={() => navigate("/")}
                  className="flex items-center gap-3 cursor-pointer border-t mt-1 pt-1"
                >
                  <img src={logo} alt="Baano" className="w-7 h-7 object-contain" />
                  <span className="font-medium">Back to Home</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild tooltip={item.title}>
                        <NavLink
                          to={item.url}
                          end
                          className="hover:bg-sidebar-accent/50"
                          activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                        >
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="p-4">
            <div className="text-xs text-sidebar-foreground/40 group-data-[collapsible=icon]:hidden">
              Baano Health Care System
            </div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col min-w-0">
          {/* Top bar */}
          <header className="h-14 border-b border-border flex items-center gap-4 px-4 bg-background shrink-0">
            <SidebarTrigger />
            <div className="h-5 w-px bg-border" />
            <h1 className="text-sm font-display font-semibold text-foreground">
              {current.label}
            </h1>
          </header>

          {/* Page content */}
          <div className="flex-1 overflow-auto p-6">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default PortalLayout;
