import {
  Calendar,
  Search,
  MessagesSquare,
  SquareUser,
  Folders,
  BriefcaseBusiness,
  Mail,
  Settings,
  Gauge,
  File,
  SquareCheck,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";

// Menu items.
const items = [
  {
    title: "Dashboard",
    url: "/",
    icon: Gauge,
  },
  {
    title: "Chat",
    url: "/chat",
    icon: MessagesSquare,
  },
  {
    title: "Calendar",
    url: "/calendar",
    icon: Calendar,
  },
  {
    title: "Users",
    url: "/users",
    icon: SquareUser,
  },
  {
    title: "Email",
    url: "/email",
    icon: Mail,
  },
  {
    title: "File Manager",
    url: "/filemanager",
    icon: Folders,
  },
  {
    title: "Projects",
    url: "/projects",
    icon: BriefcaseBusiness,
  },
  {
    title: "Tasks",
    url: "/tasks",
    icon: SquareCheck,
  },
  {
    title: "Invoice",
    url: "/invoice",
    icon: File,
  },
];

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link
                      href={item.url}
                      className="flex items-center gap-2 hover:text-blue-500"
                    >
                      <item.icon
                        className="text-[#6d757d]  hover:text-blue-500"
                        size={20}
                      />
                      <span className="text-sm font-medium text-[#6d757d]  hover:text-blue-500">
                        {item.title}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
