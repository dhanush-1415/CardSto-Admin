import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Eye, Mail, Phone, MapPin, MoreVertical, RefreshCw, Users as UsersIcon, TrendingUp, Edit, Circle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from 'sonner';
import { useCustomerStore } from '@/store/customerStore';

const getStatusVariant = (status) => {
  if (status === "active") return "default";
  if (status === "inactive") return "secondary";
  if (status === "suspended") return "destructive";
  return "secondary";
};

const getStatusLabel = (status) => {
  return status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Unknown';
};

export default function Customers() {
  const navigate = useNavigate();
  const {
    customers,
    pagination,
    filters,
    loading,
    error,
    fetchCustomers,
    setFilters,
    setPagination,
  } = useCustomerStore();

  const [searchText, setSearchText] = useState(filters.searchText || '');
  const [accountStatusFilter, setAccountStatusFilter] = useState(filters.accountStatus || 'all');

  // Fetch customers on mount
  useEffect(() => {
    fetchCustomers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle search with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchText !== filters.searchText) {
        setFilters({ searchText: searchText || null });
        fetchCustomers({ searchText: searchText || null, page: 1 });
      }
    }, 500);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  // Handle status filter change
  const handleStatusFilterChange = (value) => {
    setAccountStatusFilter(value);
    const statusValue = value === 'all' ? null : value;
    setFilters({ accountStatus: statusValue });
    fetchCustomers({ accountStatus: statusValue, page: 1 });
  };

  // Handle pagination
  const handlePageChange = (newPage) => {
    setPagination({ page: newPage });
    fetchCustomers({ page: newPage });
  };

  // Handle sort
  const handleSort = (sortBy, sortDir) => {
    setFilters({ sortBy, sortDir });
    fetchCustomers({ sortBy, sortDir, page: 1 });
  };

  // Handle view customer
  const handleViewCustomer = (customerId) => {
    navigate(`/customers/${customerId}`);
  };

  // Handle edit customer
  const handleEditCustomer = (customerId) => {
    navigate(`/customers/edit/${customerId}`);
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      });
    } catch {
      return dateString;
    }
  };

  // Format storage
  const formatStorage = (bytes) => {
    if (!bytes) return '0 B';
    const kb = bytes / 1024;
    const mb = kb / 1024;
    const gb = mb / 1024;
    if (gb >= 1) return `${gb.toFixed(2)} GB`;
    if (mb >= 1) return `${mb.toFixed(2)} MB`;
    if (kb >= 1) return `${kb.toFixed(2)} KB`;
    return `${bytes} B`;
  };

  // Get customer full name
  const getCustomerName = (customer) => {
    return `${customer.firstName || ''} ${customer.lastName || ''}`.trim() || 'N/A';
  };

  // Calculate stats
  const activeCustomers = customers.filter(c => c.accountStatus === 'active').length;
  const inactiveCustomers = customers.filter(c => c.accountStatus === 'inactive').length;
  const suspendedCustomers = customers.filter(c => c.accountStatus === 'suspended').length;

  const handleRefresh = () => {
    fetchCustomers();
    toast.success('Customers list refreshed');
  };

  const totalPages = Math.ceil(pagination.totalCount / pagination.pageSize);

  return (
    <div className="p-4 md:p-6 space-y-6 md:space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
        <div className="space-y-2 animate-in slide-in-from-left-4 duration-500">
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Customers
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage and monitor your customer base</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
        <Card className="p-6 border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Total Customers</p>
              <p className="text-3xl font-bold">{pagination.totalCount}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <UsersIcon className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Card>
        <Card className="p-6 border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Active Customers</p>
              <p className="text-3xl font-bold text-primary">{activeCustomers}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-success" />
            </div>
          </div>
        </Card>
        <Card className="p-6 border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Inactive/Suspended</p>
              <p className="text-3xl font-bold">{inactiveCustomers + suspendedCustomers}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
              <Circle className="h-6 w-6 text-muted-foreground" />
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="p-4 sm:p-6 border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          <div className="relative flex-1 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors duration-200 group-focus-within:text-primary" />
            <Input
              placeholder="Search by name, email, or mobile number..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="pl-11 h-12 transition-all duration-200 focus:ring-2 focus:ring-primary/20 focus:border-primary/50"
            />
          </div>
          <div className="flex gap-2">
            <Select value={accountStatusFilter} onValueChange={handleStatusFilterChange}>
              <SelectTrigger className="h-12 w-[180px] transition-all duration-200 focus:ring-2 focus:ring-primary/20">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              variant="outline" 
              size="default" 
              className="h-12 px-4 transition-all duration-200 hover:scale-105 active:scale-95"
              onClick={handleRefresh}
              disabled={loading}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button 
              variant="outline" 
              size="default" 
              className="h-12 px-4 transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Export
            </Button>
          </div>
        </div>
      </Card>

      {/* Customers Table */}
      <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-400">
        {loading ? (
          <div className="p-12 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Loading customers...</p>
          </div>
        ) : error ? (
          <div className="p-12 text-center">
            <p className="text-destructive mb-4">{error}</p>
            <Button onClick={handleRefresh} variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </div>
        ) : customers.length === 0 ? (
          <div className="p-12 text-center">
            <UsersIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground text-lg">No customers found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-b border-border/50">
                  <TableHead className="font-semibold cursor-pointer hover:text-primary transition-colors" onClick={() => handleSort('firstname', filters.sortBy === 'firstname' && filters.sortDir === 'asc' ? 'desc' : 'asc')}>
                    Customer
                  </TableHead>
                  <TableHead className="font-semibold cursor-pointer hover:text-primary transition-colors" onClick={() => handleSort('email', filters.sortBy === 'email' && filters.sortDir === 'asc' ? 'desc' : 'asc')}>
                    Contact
                  </TableHead>
                  <TableHead className="font-semibold">Company</TableHead>
                  <TableHead className="font-semibold cursor-pointer hover:text-primary transition-colors" onClick={() => handleSort('createddate', filters.sortBy === 'createddate' && filters.sortDir === 'asc' ? 'desc' : 'asc')}>
                    Joined
                  </TableHead>
                  <TableHead className="font-semibold cursor-pointer hover:text-primary transition-colors" onClick={() => handleSort('lastlogindate', filters.sortBy === 'lastlogindate' && filters.sortDir === 'asc' ? 'desc' : 'asc')}>
                    Last Login
                  </TableHead>
                  <TableHead className="font-semibold">Storage</TableHead>
                  <TableHead className="font-semibold cursor-pointer hover:text-primary transition-colors" onClick={() => handleSort('accountstatus', filters.sortBy === 'accountstatus' && filters.sortDir === 'asc' ? 'desc' : 'asc')}>
                    Status
                  </TableHead>
                  <TableHead className="text-center font-semibold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((customer, index) => (
                <TableRow 
                  key={customer.id} 
                  className="border-b border-border/30 transition-all duration-200 hover:bg-primary/5 hover:shadow-sm"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <TableCell className="font-semibold">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center transition-all duration-200 group-hover:scale-110">
                        <span className="text-primary font-bold text-sm">
                          {customer.firstName?.charAt(0) || '?'}
                        </span>
                      </div>
                      <div>
                        <div>{getCustomerName(customer)}</div>
                        {customer.designation && (
                          <div className="text-xs text-muted-foreground">{customer.designation}</div>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm transition-colors duration-200 hover:text-primary">
                        <Mail className="h-3.5 w-3.5" />
                        <span className="truncate max-w-[200px]">{customer.email}</span>
                      </div>
                      {customer.mobileNo && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Phone className="h-3.5 w-3.5" />
                          <span>{customer.mobileNo}</span>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{customer.companyName || 'N/A'}</span>
                  </TableCell>
                  <TableCell className="text-sm">
                    {formatDate(customer.createdDate)}
                  </TableCell>
                  <TableCell className="text-sm">
                    {customer.lastLoginDate ? formatDate(customer.lastLoginDate) : 'Never'}
                  </TableCell>
                  <TableCell className="text-sm">
                    {formatStorage(customer.storageUsed)}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={getStatusVariant(customer.accountStatus)} 
                      className="text-xs font-medium transition-all duration-200 hover:scale-105"
                    >
                      {getStatusLabel(customer.accountStatus)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex justify-center gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-9 w-9 p-0 transition-all duration-200 hover:bg-primary/10 hover:scale-110 active:scale-95"
                        onClick={() => handleViewCustomer(customer.id)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-9 w-9 p-0 transition-all duration-200 hover:bg-primary/10 hover:scale-110 active:scale-95"
                          >
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="transition-all duration-200">
                          <DropdownMenuItem 
                            onClick={() => handleViewCustomer(customer.id)}
                            className="transition-colors duration-200"
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleEditCustomer(customer.id)}
                            className="transition-colors duration-200"
                          >
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Customer
                          </DropdownMenuItem>
                          <DropdownMenuItem className="transition-colors duration-200">Send Email</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </Card>

      {/* Pagination */}
      {!loading && customers.length > 0 && (
        <div className="flex items-center justify-between animate-in fade-in duration-500 delay-500">
          <div className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">
              {(pagination.page - 1) * pagination.pageSize + 1}
            </span> to{' '}
            <span className="font-semibold text-foreground">
              {Math.min(pagination.page * pagination.pageSize, pagination.totalCount)}
            </span> of{' '}
            <span className="font-semibold text-foreground">{pagination.totalCount}</span> customers
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={pagination.page === 1}
              className="transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {pagination.page} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={pagination.page >= totalPages}
              className="transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
