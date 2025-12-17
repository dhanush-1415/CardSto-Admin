import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, 
  Edit, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Package, 
  Hash, 
  Award, 
  Circle, 
  FileText,
  Calendar,
  Loader2,
  Building,
  HardDrive,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCustomerStore } from '@/store/customerStore';
import { toast } from 'sonner';

const getStatusVariant = (status) => {
  if (status === "active") return "default";
  if (status === "inactive") return "secondary";
  if (status === "suspended") return "destructive";
  return "secondary";
};

const getStatusLabel = (status) => {
  return status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Unknown';
};

const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return dateString;
  }
};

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

const getCustomerName = (customer) => {
  if (!customer) return 'N/A';
  return `${customer.firstName || ''} ${customer.lastName || ''}`.trim() || 'N/A';
};

export default function ViewCustomer() {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    selectedCustomer,
    customerActivities,
    customerStorage,
    loading,
    error,
    fetchCustomerById,
    fetchCustomerActivities,
    fetchCustomerStorage,
  } = useCustomerStore();

  useEffect(() => {
    if (id) {
      fetchCustomerById(id);
      fetchCustomerActivities(id);
      fetchCustomerStorage(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading && !selectedCustomer) {
    return (
      <div className="p-4 md:p-6 flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Loading customer details...</p>
        </div>
      </div>
    );
  }

  if (error && !selectedCustomer) {
    return (
      <div className="p-4 md:p-6 flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <p className="text-destructive">{error}</p>
          <Button onClick={() => navigate('/customers')} variant="outline">
            Back to Customers
          </Button>
        </div>
      </div>
    );
  }

  if (!selectedCustomer) {
    return null;
  }

  return (
    <div className="p-4 md:p-6 space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between animate-in slide-in-from-left-4 duration-500">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/customers')}
            className="transition-all duration-200 hover:scale-110 active:scale-95"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Customer Details
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">
              View and manage customer information
            </p>
          </div>
        </div>
        <Button
          onClick={() => navigate(`/customers/edit/${id}`)}
          className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
        >
          <Edit className="h-4 w-4 mr-2" />
          Edit Customer
        </Button>
      </div>

      {/* Customer Header */}
      <Card className="overflow-hidden border-border/50 bg-gradient-to-br from-card to-card/50 transition-all duration-300 hover:shadow-lg animate-in slide-in-from-bottom-4 duration-500 delay-100">
        <div className="flex flex-col md:flex-row md:items-start md:gap-6 p-6 md:p-8">
          <div className="flex-shrink-0 mb-4 md:mb-0">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mx-auto md:mx-0 transition-all duration-300 hover:scale-105">
              <User className="h-16 w-16 md:h-20 md:w-20 text-primary/50" />
            </div>
          </div>
          <div className="flex-1 space-y-3">
            <h2 className="text-2xl md:text-3xl font-bold">{getCustomerName(selectedCustomer)}</h2>
            <p className="text-base md:text-lg text-muted-foreground flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Customer since {formatDate(selectedCustomer.createdDate)}
            </p>
            <div className="flex items-center gap-3">
              <Badge
                variant={getStatusVariant(selectedCustomer.accountStatus)}
                className="text-sm font-semibold px-3 py-1"
              >
                {getStatusLabel(selectedCustomer.accountStatus)}
              </Badge>
              {selectedCustomer.designation && (
                <span className="text-sm text-muted-foreground">{selectedCustomer.designation}</span>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
        {[
          { icon: Mail, label: 'Email', value: selectedCustomer.email, sublabel: 'contact' },
          { icon: Phone, label: 'Mobile', value: selectedCustomer.mobileNo, sublabel: 'phone' },
          { icon: Building, label: 'Company', value: selectedCustomer.companyName, sublabel: 'organization' },
          { icon: HardDrive, label: 'Storage', value: formatStorage(selectedCustomer.storageUsed), sublabel: 'used' }
        ].map((stat, index) => (
          <Card 
            key={stat.label}
            className="p-4 md:p-6 text-center border-border/50 bg-gradient-to-br from-card to-card/50 transition-all duration-300 hover:shadow-lg hover:scale-105"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-center gap-2 text-muted-foreground mb-2">
              <stat.icon className="h-4 w-4" />
              <span className="text-xs md:text-sm">{stat.label}</span>
            </div>
            <p className="text-base md:text-lg font-bold break-all">{stat.value || 'N/A'}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.sublabel}</p>
          </Card>
        ))}
      </div>

      {/* Tabs for Details, Activities, Storage */}
      <Tabs defaultValue="details" className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="details" className="transition-all duration-200">Details</TabsTrigger>
          <TabsTrigger value="activities" className="transition-all duration-200">Activities</TabsTrigger>
          <TabsTrigger value="storage" className="transition-all duration-200">Storage</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="space-y-6 mt-6">
          {/* Customer Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Hash className="h-5 w-5 text-primary" />
                Basic Information
              </h3>
              <Card className="p-6 space-y-4 border-border/50 bg-gradient-to-br from-card to-card/50 transition-all duration-300 hover:shadow-lg">
                {[
                  { label: 'Customer ID', value: selectedCustomer.id, isMono: true },
                  { label: 'First Name', value: selectedCustomer.firstName },
                  { label: 'Last Name', value: selectedCustomer.lastName },
                  { label: 'Full Name', value: getCustomerName(selectedCustomer) },
                  { label: 'Status', value: getStatusLabel(selectedCustomer.accountStatus), isBadge: true },
                  { label: 'Designation', value: selectedCustomer.designation },
                  { label: 'Company', value: selectedCustomer.companyName },
                  { label: 'Storage Used', value: formatStorage(selectedCustomer.storageUsed) },
                  { label: 'Created Date', value: formatDate(selectedCustomer.createdDate) },
                  { label: 'Created By User ID', value: selectedCustomer.createdUserId, isMono: true },
                  { label: 'Last Updated', value: formatDate(selectedCustomer.updatedDate) },
                  { label: 'Updated By User ID', value: selectedCustomer.updatedUserId, isMono: true },
                ].map((item, idx) => (
                  <div key={item.label}>
                    <div className="space-y-2">
                      <p className="text-xs md:text-sm text-muted-foreground font-medium">{item.label}</p>
                      {item.isBadge ? (
                        <Badge variant={getStatusVariant(selectedCustomer.accountStatus)} className="text-xs md:text-sm">
                          {item.value}
                        </Badge>
                      ) : (
                        <p className={`font-semibold text-sm md:text-base ${item.isMono ? 'font-mono' : ''}`}>
                          {item.value || 'N/A'}
                        </p>
                      )}
                    </div>
                    {idx < 11 && <Separator className="mt-4" />}
                  </div>
                ))}
              </Card>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Contact Information
              </h3>
              <Card className="p-6 space-y-4 border-border/50 bg-gradient-to-br from-card to-card/50 transition-all duration-300 hover:shadow-lg">
                {[
                  { label: 'Email', value: selectedCustomer.email },
                  { label: 'Mobile Number', value: selectedCustomer.mobileNo },
                  { label: 'Last Login', value: selectedCustomer.lastLoginDate ? formatDate(selectedCustomer.lastLoginDate) : 'Never' },
                ].map((item, idx) => (
                  <div key={item.label}>
                    <div className="space-y-2">
                      <p className="text-xs md:text-sm text-muted-foreground font-medium">{item.label}</p>
                      <p className="font-semibold text-sm md:text-base break-all">{item.value || 'N/A'}</p>
                    </div>
                    {idx < 2 && <Separator className="mt-4" />}
                  </div>
                ))}
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="activities" className="space-y-6 mt-6">
          <Card className="p-6 border-border/50 bg-gradient-to-br from-card to-card/50 transition-all duration-300 hover:shadow-lg">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Activity Log
            </h3>
            {loading ? (
              <div className="p-8 text-center">
                <Loader2 className="h-6 w-6 animate-spin text-primary mx-auto mb-2" />
                <p className="text-muted-foreground">Loading activities...</p>
              </div>
            ) : customerActivities.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-muted-foreground">No activities found.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Activity Type</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Details</TableHead>
                      <TableHead>IP Address</TableHead>
                      <TableHead>Device</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {customerActivities.map((activity) => (
                      <TableRow key={activity.id} className="transition-all duration-200 hover:bg-primary/5">
                        <TableCell>
                          <Badge variant="outline">{activity.activityType}</Badge>
                        </TableCell>
                        <TableCell className="text-sm">{formatDate(activity.activityDate)}</TableCell>
                        <TableCell>{activity.details}</TableCell>
                        <TableCell className="text-sm font-mono">{activity.ipAddress}</TableCell>
                        <TableCell className="text-sm">{activity.deviceInfo}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="storage" className="space-y-6 mt-6">
          <Card className="p-6 border-border/50 bg-gradient-to-br from-card to-card/50 transition-all duration-300 hover:shadow-lg">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <HardDrive className="h-5 w-5 text-primary" />
              Storage Information
            </h3>
            {loading ? (
              <div className="p-8 text-center">
                <Loader2 className="h-6 w-6 animate-spin text-primary mx-auto mb-2" />
                <p className="text-muted-foreground">Loading storage information...</p>
              </div>
            ) : customerStorage ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <span className="text-sm font-medium">Total Storage Used</span>
                  <span className="text-lg font-bold">{formatStorage(customerStorage.totalStorageUsed)}</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <span className="text-sm font-medium">Storage Limit</span>
                  <span className="text-lg font-bold">{formatStorage(customerStorage.storageLimit)}</span>
                </div>
                <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${Math.min((customerStorage.totalStorageUsed / customerStorage.storageLimit) * 100, 100)}%` 
                    }}
                  />
                </div>
                <div className="text-sm text-muted-foreground">
                  Last Updated: {formatDate(customerStorage.lastUpdated)}
                </div>
              </div>
            ) : (
              <div className="p-8 text-center">
                <p className="text-muted-foreground">Storage information not available.</p>
              </div>
            )}
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
