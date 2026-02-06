"use client"

import {
  LayoutDashboard,
  CalendarCheck,
  UtensilsCrossed,
  ClipboardList,
  ArrowRight,
  Clock,
  MapPin,
} from "lucide-react"
import DashboardShell from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const navItems = [
  { label: "Dashboard", href: "/customer", icon: <LayoutDashboard className="h-4 w-4" />, active: true },
  { label: "Book Table", href: "/customer", icon: <CalendarCheck className="h-4 w-4" /> },
  { label: "Menu", href: "/customer", icon: <UtensilsCrossed className="h-4 w-4" /> },
  { label: "My Orders", href: "/customer", icon: <ClipboardList className="h-4 w-4" /> },
]

const recentOrders = [
  {
    id: "ORD-301",
    cafe: "Brew & Bite",
    items: "Espresso, Croissant, Fresh Juice",
    date: "Today, 10:30 AM",
    status: "Preparing",
    total: "450",
  },
  {
    id: "ORD-298",
    cafe: "Aroma Lounge",
    items: "Cappuccino x2, Pasta",
    date: "Yesterday, 2:15 PM",
    status: "Delivered",
    total: "680",
  },
  {
    id: "ORD-285",
    cafe: "Bean Scene",
    items: "Cold Brew, Muffin",
    date: "Feb 3, 11:00 AM",
    status: "Delivered",
    total: "280",
  },
]

export default function CustomerDashboard() {
  return (
    <DashboardShell title="Customer Dashboard" role="Customer" navItems={navItems}>
      <div className="flex flex-col gap-6">
        {/* Welcome */}
        <Card className="shadow-md bg-primary text-primary-foreground">
          <CardContent className="flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-primary-foreground">Welcome back, Alex!</h2>
              <p className="text-sm text-primary-foreground/80">Ready for your next coffee break?</p>
            </div>
            <Button variant="secondary" className="w-fit">
              Explore Cafes <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        {/* Quick action cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="shadow-md transition-shadow hover:shadow-lg cursor-pointer">
            <CardContent className="flex flex-col items-center gap-3 p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <CalendarCheck className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Book a Table</h3>
              <p className="text-center text-xs text-muted-foreground">Reserve your spot at a cafe</p>
              <Button size="sm" className="w-full">
                Book Now
              </Button>
            </CardContent>
          </Card>
          <Card className="shadow-md transition-shadow hover:shadow-lg cursor-pointer">
            <CardContent className="flex flex-col items-center gap-3 p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-chart-2/10">
                <UtensilsCrossed className="h-7 w-7 text-chart-2" />
              </div>
              <h3 className="font-semibold text-foreground">View Menu</h3>
              <p className="text-center text-xs text-muted-foreground">Browse items & place orders</p>
              <Button size="sm" variant="outline" className="w-full bg-transparent">
                Browse
              </Button>
            </CardContent>
          </Card>
          <Card className="shadow-md transition-shadow hover:shadow-lg cursor-pointer">
            <CardContent className="flex flex-col items-center gap-3 p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-chart-4/10">
                <ClipboardList className="h-7 w-7 text-chart-4" />
              </div>
              <h3 className="font-semibold text-foreground">My Orders</h3>
              <p className="text-center text-xs text-muted-foreground">Track & view past orders</p>
              <Button size="sm" variant="outline" className="w-full bg-transparent">
                View
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Orders */}
        <Card className="shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg text-foreground">Recent Orders</CardTitle>
              <CardDescription>Your latest orders across cafes</CardDescription>
            </div>
            <Button variant="outline" size="sm">View All</Button>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">{order.id}</span>
                    <Badge
                      variant="outline"
                      className={
                        order.status === "Preparing"
                          ? "bg-chart-4/20 text-foreground border-chart-4/30"
                          : "bg-chart-2/20 text-foreground border-chart-2/30"
                      }
                    >
                      {order.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {order.cafe}
                  </div>
                  <p className="text-sm text-muted-foreground">{order.items}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-lg font-bold text-foreground">{"Rs. "}{order.total}</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {order.date}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
