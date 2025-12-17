import { 
  Users, 
  UserPlus, 
  Activity,
  TrendingUp
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useCustomerStore } from '@/store/customerStore';
import { useEffect } from 'react';

// Mock data
const recentCustomers = [
  { id: 1, name: "John Doe", email: "john@example.com", status: "active", joined: "2 days ago" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", status: "active", joined: "3 days ago" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", status: "inactive", joined: "1 week ago" },
  { id: 4, name: "Alice Williams", email: "alice@example.com", status: "active", joined: "5 days ago" },
  { id: 5, name: "Charlie Brown", email: "charlie@example.com", status: "active", joined: "1 day ago" },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { customers, pagination, fetchCustomers } = useCustomerStore();

  useEffect(() => {
    // Fetch customers to get accurate stats
    fetchCustomers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Calculate stats from actual data
  const totalCustomers = pagination.totalCount || customers.length;
  const activeCustomers = customers.filter(c => c.accountStatus === 'active').length;
  const inactiveCustomers = customers.filter(c => c.accountStatus === 'inactive' || c.accountStatus === 'suspended').length;
  const newCustomersThisMonth = 0; // Can be calculated from createdDate if needed

  const statCards = [
    {
      title: "Total Customers",
      value: totalCustomers.toLocaleString(),
      icon: Users,
      color: "primary",
      description: "All registered customers"
    },
    {
      title: "Active Customers",
      value: activeCustomers.toLocaleString(),
      icon: Activity,
      color: "success",
      description: "Currently active"
    },
    {
      title: "New Customers",
      value: newCustomersThisMonth || "0",
      icon: UserPlus,
      color: "primary",
      description: "This month"
    },
    {
      title: "Inactive Customers",
      value: inactiveCustomers.toLocaleString(),
      icon: TrendingUp,
      color: "muted",
      description: "Inactive or suspended"
    },
  ];

  return (
    <div className="p-4 md:p-6 space-y-6 md:space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-in slide-in-from-left-4 duration-500">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Overview of your customer management system
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
        {statCards.map((stat, index) => (
          <Card
            key={stat.title}
            className="p-6 border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:border-primary/20"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                <stat.icon className={`h-6 w-6 ${
                  stat.color === "primary" ? "text-primary" : 
                  stat.color === "success" ? "text-success" : 
                  "text-muted-foreground"
                }`} />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Customers */}
      <Card className="p-6 border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg animate-in slide-in-from-bottom-4 duration-500 delay-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Recent Customers
          </h3>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-xs transition-all duration-200 hover:scale-105"
            onClick={() => navigate('/customers')}
          >
            View All
          </Button>
        </div>
        <div className="space-y-3">
          {recentCustomers.map((customer, index) => (
            <div
              key={customer.id}
              className="flex items-center justify-between p-3 rounded-lg bg-muted/30 transition-all duration-200 hover:bg-muted/50 hover:scale-[1.02] cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => navigate(`/customers/${customer.id}`)}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">
                    {customer.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium">{customer.name}</p>
                  <p className="text-xs text-muted-foreground">{customer.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={customer.status === "active" ? "default" : "secondary"}
                  className="text-xs"
                >
                  {customer.status}
                </Badge>
                <span className="text-xs text-muted-foreground">{customer.joined}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
