"use client"

import { LayoutDashboard, Users, Store, ShieldCheck, UserCheck, Building2 } from "lucide-react"
import DashboardShell from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const navItems = [
  { label: "Dashboard", href: "/admin", icon: <LayoutDashboard className="h-4 w-4" />, active: true },
  { label: "Cafe Owners", href: "/admin", icon: <Users className="h-4 w-4" /> },
  { label: "All Cafes", href: "/admin", icon: <Store className="h-4 w-4" /> },
  { label: "Approvals", href: "/admin", icon: <ShieldCheck className="h-4 w-4" /> },
]

const owners = [
  { id: 1, name: "Rajesh Kumar", email: "rajesh@cafe.com", cafe: "Brew & Bite", status: "Active" },
  { id: 2, name: "Priya Sharma", email: "priya@cafe.com", cafe: "Aroma Lounge", status: "Active" },
  { id: 3, name: "Amit Patel", email: "amit@cafe.com", cafe: "Bean Scene", status: "Pending" },
  { id: 4, name: "Sneha Reddy", email: "sneha@cafe.com", cafe: "Latte Art", status: "Active" },
  { id: 5, name: "Vikram Singh", email: "vikram@cafe.com", cafe: "Roast House", status: "Inactive" },
]

export default function AdminDashboard() {
  return (
    <DashboardShell title="Admin Dashboard" role="System Admin" navItems={navItems}>
      <div className="flex flex-col gap-6">
        {/* Stats cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="shadow-md">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Owners</p>
                <p className="text-3xl font-bold text-foreground">24</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-md">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-2/10">
                <UserCheck className="h-6 w-6 text-chart-2" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Owners</p>
                <p className="text-3xl font-bold text-foreground">18</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-md">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-4/10">
                <Building2 className="h-6 w-6 text-chart-4" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Cafes</p>
                <p className="text-3xl font-bold text-foreground">31</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Owners table */}
        <Card className="shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg text-foreground">Cafe Owners</CardTitle>
            <Button size="sm">Add Owner</Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="hidden md:table-cell">Cafe</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {owners.map((owner) => (
                  <TableRow key={owner.id}>
                    <TableCell className="font-medium text-foreground">{owner.name}</TableCell>
                    <TableCell className="text-muted-foreground">{owner.email}</TableCell>
                    <TableCell className="hidden text-muted-foreground md:table-cell">{owner.cafe}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          owner.status === "Active"
                            ? "default"
                            : owner.status === "Pending"
                              ? "secondary"
                              : "outline"
                        }
                        className={
                          owner.status === "Active"
                            ? "bg-primary text-primary-foreground"
                            : owner.status === "Pending"
                              ? "bg-chart-4/20 text-foreground border-chart-4/30"
                              : "bg-muted text-muted-foreground"
                        }
                      >
                        {owner.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        {owner.status === "Pending" ? "Approve" : "View"}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
