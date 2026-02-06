"use client"

import {
  LayoutDashboard,
  Table2,
  UtensilsCrossed,
  ClipboardList,
  UsersRound,
  Plus,
  Eye,
  Settings,
} from "lucide-react"
import DashboardShell from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const navItems = [
  { label: "Dashboard", href: "/owner", icon: <LayoutDashboard className="h-4 w-4" />, active: true },
  { label: "Tables", href: "/owner", icon: <Table2 className="h-4 w-4" /> },
  { label: "Menu", href: "/owner", icon: <UtensilsCrossed className="h-4 w-4" /> },
  { label: "Orders", href: "/owner", icon: <ClipboardList className="h-4 w-4" /> },
  { label: "Staff", href: "/owner", icon: <UsersRound className="h-4 w-4" /> },
  { label: "Settings", href: "/owner", icon: <Settings className="h-4 w-4" /> },
]

const recentOrders = [
  { id: "ORD-101", table: "Table 3", items: "Espresso, Croissant", status: "Preparing", total: "350" },
  { id: "ORD-102", table: "Table 7", items: "Latte, Sandwich", status: "Ready", total: "520" },
  { id: "ORD-103", table: "Table 1", items: "Cappuccino x2", status: "Served", total: "400" },
  { id: "ORD-104", table: "Table 5", items: "Cold Brew, Muffin", status: "Preparing", total: "280" },
]

const staffMembers = [
  { id: 1, name: "Arjun Mehta", role: "Waiter", status: "On Duty" },
  { id: 2, name: "Neha Gupta", role: "Chef", status: "On Duty" },
  { id: 3, name: "Ravi Joshi", role: "Waiter", status: "Off Duty" },
  { id: 4, name: "Meera Das", role: "Barista", status: "On Duty" },
]

export default function OwnerDashboard() {
  return (
    <DashboardShell title="Owner Dashboard" role="Cafe Owner" navItems={navItems}>
      <div className="flex flex-col gap-6">
        {/* Stats cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="shadow-md">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Table2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Tables</p>
                <p className="text-3xl font-bold text-foreground">12</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-md">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-2/10">
                <UtensilsCrossed className="h-6 w-6 text-chart-2" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Menu Items</p>
                <p className="text-3xl font-bold text-foreground">48</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-md">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-4/10">
                <ClipboardList className="h-6 w-6 text-chart-4" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-3xl font-bold text-foreground">156</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-md">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-5/10">
                <UsersRound className="h-6 w-6 text-chart-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Staff Count</p>
                <p className="text-3xl font-bold text-foreground">8</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="shadow-md transition-shadow hover:shadow-lg">
            <CardContent className="flex flex-col items-center gap-3 p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <Table2 className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Manage Tables</h3>
              <p className="text-center text-xs text-muted-foreground">Add, edit or remove tables</p>
              <Button size="sm" className="w-full">
                <Plus className="mr-1 h-4 w-4" /> Add Table
              </Button>
            </CardContent>
          </Card>
          <Card className="shadow-md transition-shadow hover:shadow-lg">
            <CardContent className="flex flex-col items-center gap-3 p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-chart-2/10">
                <UtensilsCrossed className="h-7 w-7 text-chart-2" />
              </div>
              <h3 className="font-semibold text-foreground">Manage Menu</h3>
              <p className="text-center text-xs text-muted-foreground">Update your menu items</p>
              <Button size="sm" className="w-full">
                <Plus className="mr-1 h-4 w-4" /> Add Item
              </Button>
            </CardContent>
          </Card>
          <Card className="shadow-md transition-shadow hover:shadow-lg">
            <CardContent className="flex flex-col items-center gap-3 p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-chart-5/10">
                <UsersRound className="h-7 w-7 text-chart-5" />
              </div>
              <h3 className="font-semibold text-foreground">Staff</h3>
              <p className="text-center text-xs text-muted-foreground">Manage your team members</p>
              <Button size="sm" className="w-full">
                <Plus className="mr-1 h-4 w-4" /> Add Staff
              </Button>
            </CardContent>
          </Card>
          <Card className="shadow-md transition-shadow hover:shadow-lg">
            <CardContent className="flex flex-col items-center gap-3 p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-chart-4/10">
                <ClipboardList className="h-7 w-7 text-chart-4" />
              </div>
              <h3 className="font-semibold text-foreground">View Orders</h3>
              <p className="text-center text-xs text-muted-foreground">Track all current orders</p>
              <Button size="sm" variant="outline" className="w-full bg-transparent">
                <Eye className="mr-1 h-4 w-4" /> View All
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Recent Orders */}
          <Card className="shadow-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg text-foreground">Recent Orders</CardTitle>
                <CardDescription>Latest orders from your cafe</CardDescription>
              </div>
              <Button variant="outline" size="sm">View All</Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead>Table</TableHead>
                    <TableHead className="hidden sm:table-cell">Items</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium text-foreground">{order.id}</TableCell>
                      <TableCell className="text-muted-foreground">{order.table}</TableCell>
                      <TableCell className="hidden text-muted-foreground sm:table-cell">{order.items}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            order.status === "Ready"
                              ? "bg-chart-2/20 text-foreground border-chart-2/30"
                              : order.status === "Served"
                                ? "bg-primary/20 text-foreground border-primary/30"
                                : "bg-chart-4/20 text-foreground border-chart-4/30"
                          }
                          variant="outline"
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Staff */}
          <Card className="shadow-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg text-foreground">Staff Members</CardTitle>
                <CardDescription>Your team on duty</CardDescription>
              </div>
              <Button variant="outline" size="sm">Manage</Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {staffMembers.map((staff) => (
                    <TableRow key={staff.id}>
                      <TableCell className="font-medium text-foreground">{staff.name}</TableCell>
                      <TableCell className="text-muted-foreground">{staff.role}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            staff.status === "On Duty"
                              ? "bg-chart-2/20 text-foreground border-chart-2/30"
                              : "bg-muted text-muted-foreground"
                          }
                          variant="outline"
                        >
                          {staff.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
