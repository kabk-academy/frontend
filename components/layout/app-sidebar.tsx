"use client"

import * as React from "react"
import {
  IconBulb,
  IconCamera,
  IconChartBar,
  IconDashboard,
  IconDatabase,
  IconFileAi,
  IconFileDescription,
  IconFileWord,
  IconFolder,
  IconHelp,
  IconInnerShadowTop,
  IconLayoutDashboard,
  IconListDetails,
  IconMapRoute,
  IconReceipt,
  IconReport,
  IconSearch,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react"

import { NavDocuments } from "@/components/layout/nav-documents"
import { NavMain } from "@/components/layout/nav-main"
import { NavSecondary } from "@/components/layout/nav-secondary"
import { NavUser } from "@/components/layout/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { ModeToggle } from "@/components/layout/mode-toggle"
import Image from "next/image"
import { useSession } from "@/contexts/SessionContext"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "داشبورد",
      url: "/dashboard",
      icon: IconLayoutDashboard,
    },
    {
      title: "دوره‌های من",
      url: "/dashboard/courses",
      icon: IconMapRoute,
    },
    {
      title: "دوره‌های پیشنهادی",
      url: "/dashboard/recommended-courses",
      icon: IconBulb,
    },
    {
      title: "لیست تراکنش‌ها",
      url: "/dashboard/transactions",
      icon: IconReceipt,
    },
    {
      title: "آمار",
      url: "/dashboard/statistics",
      icon: IconChartBar,
    },
  ],
  navClouds: [
    {
      title: "Capture",
      icon: IconCamera,
      isActive: true,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Proposal",
      icon: IconFileDescription,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Prompts",
      icon: IconFileAi,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "تنظیمات",
      url: "#",
      icon: IconSettings,
    },
    {
      title: "دریافت کمک",
      url: "#",
      icon: IconHelp,
    },
    {
      title: "جستجو",
      url: "#",
      icon: IconSearch,
    },
  ],
  documents: [
    {
      name: "Data Library",
      url: "#",
      icon: IconDatabase,
    },
    {
      name: "Reports",
      url: "#",
      icon: IconReport,
    },
    {
      name: "Word Assistant",
      url: "#",
      icon: IconFileWord,
    },
  ],
}



export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useSession()
  
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              size={`lg`}
              className="data-[slot=sidebar-menu-button]:p-1.5!"
            >
              <a href="/">
                <Image src={`/kabk.svg`} alt="KABK Academy" width={24} height={24} />
                <p>
                  <span aria-hidden="true" className="font-semibold">آکادمی </span>
                  <span aria-hidden="true" className="font-black">کـــبـــک</span>
                </p>
                <p className="sr-only">آکادمی کبک</p>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <ModeToggle />
        <NavUser user={user || data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
