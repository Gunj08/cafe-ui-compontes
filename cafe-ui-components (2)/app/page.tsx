import Link from "next/link"
import {
  Coffee,
  LogIn,
  UserPlus,
  UserCircle,
  ShieldCheck,
  Store,
  ConciergeBell,
  User,
  ArrowRight,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const pages = [
  {
    title: "Login",
    description: "Sign in to your CafeSync account",
    href: "/login",
    icon: <LogIn className="h-6 w-6" />,
    category: "Auth",
  },
  {
    title: "Sign Up",
    description: "Create a new account",
    href: "/signup",
    icon: <UserPlus className="h-6 w-6" />,
    category: "Auth",
  },
  {
    title: "Complete Profile",
    description: "Fill in your details after signup",
    href: "/complete-profile",
    icon: <UserCircle className="h-6 w-6" />,
    category: "Auth",
  },
  {
    title: "Admin Dashboard",
    description: "System admin panel with owner management",
    href: "/admin",
    icon: <ShieldCheck className="h-6 w-6" />,
    category: "Dashboard",
  },
  {
    title: "Owner Dashboard",
    description: "Cafe owner panel with tables, menu & staff",
    href: "/owner",
    icon: <Store className="h-6 w-6" />,
    category: "Dashboard",
  },
  {
    title: "Waiter Dashboard",
    description: "Order management for waitstaff",
    href: "/waiter",
    icon: <ConciergeBell className="h-6 w-6" />,
    category: "Dashboard",
  },
  {
    title: "Customer Dashboard",
    description: "Book tables, browse menus & track orders",
    href: "/customer",
    icon: <User className="h-6 w-6" />,
    category: "Dashboard",
  },
]

export default function Page() {
  const authPages = pages.filter((p) => p.category === "Auth")
  const dashboardPages = pages.filter((p) => p.category === "Dashboard")

  return (
    <main className="flex min-h-screen flex-col bg-background">
      {/* Hero */}
      <header className="flex flex-col items-center gap-4 px-4 pb-8 pt-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
          <Coffee className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground">
          CafeSync
        </h1>
        <p className="max-w-lg text-pretty text-muted-foreground leading-relaxed">
          A modern cafe management system for administrators, cafe owners, waitstaff, and customers. Navigate to any page below.
        </p>
      </header>

      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 pb-16">
        {/* Auth Section */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">Authentication</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {authPages.map((page) => (
              <Link key={page.href} href={page.href} className="group">
                <Card className="h-full shadow-md transition-all hover:shadow-lg hover:border-primary/30">
                  <CardHeader className="flex flex-row items-center gap-4 pb-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      {page.icon}
                    </div>
                    <CardTitle className="text-base text-foreground">{page.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{page.description}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Dashboards Section */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-foreground">Dashboards</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {dashboardPages.map((page) => (
              <Link key={page.href} href={page.href} className="group">
                <Card className="h-full shadow-md transition-all hover:shadow-lg hover:border-primary/30">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      {page.icon}
                    </div>
                    <div className="flex flex-1 flex-col gap-1">
                      <h3 className="font-semibold text-foreground">{page.title}</h3>
                      <p className="text-sm text-muted-foreground">{page.description}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="flex justify-center">
          <Button asChild size="lg">
            <Link href="/login">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
