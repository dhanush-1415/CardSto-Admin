import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, User, Mail, Phone, Building, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from 'sonner';
import { useCustomerStore } from '@/store/customerStore';

export default function EditCustomer() {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    selectedCustomer,
    loading,
    error,
    fetchCustomerById,
    updateCustomer,
  } = useCustomerStore();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    userId: '',
    firstName: '',
    lastName: '',
    email: '',
    mobileNo: '',
    designation: '',
    companyName: '',
    accountStatus: 'active',
    storageUsed: 0,
  });

  useEffect(() => {
    if (id) {
      fetchCustomerById(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    if (selectedCustomer) {
      setFormData({
        userId: selectedCustomer.id,
        firstName: selectedCustomer.firstName || '',
        lastName: selectedCustomer.lastName || '',
        email: selectedCustomer.email || '',
        mobileNo: selectedCustomer.mobileNo || '',
        designation: selectedCustomer.designation || '',
        companyName: selectedCustomer.companyName || '',
        accountStatus: selectedCustomer.accountStatus || 'active',
        storageUsed: selectedCustomer.storageUsed || 0,
      });
    }
  }, [selectedCustomer]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.firstName || !formData.lastName) {
      toast.error('Please fill in first name and last name');
      return;
    }

    if (!formData.email) {
      toast.error('Please enter email address');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await updateCustomer(id, formData);
      
      if (response.success) {
        toast.success('Customer updated successfully!');
        navigate(`/customers/${id}`);
      } else {
        if (response.modelState) {
          const errors = Object.values(response.modelState).flat();
          toast.error(errors[0] || 'Failed to update customer');
        } else {
          toast.error(response.error || 'Failed to update customer');
        }
      }
    } catch (error) {
      toast.error(error.message || 'An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading && !selectedCustomer) {
    return (
      <div className="p-4 md:p-6 flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Loading customer data...</p>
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

  return (
    <div className="p-4 md:p-6 space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center gap-4 animate-in slide-in-from-left-4 duration-500">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate(`/customers/${id}`)}
          className="transition-all duration-200 hover:scale-110 active:scale-95"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Edit Customer
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            Update customer information
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card className="p-6 border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg animate-in slide-in-from-bottom-4 duration-500 delay-100">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Basic Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-sm font-medium">
                First Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                placeholder="John"
                className="h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                required
                maxLength={100}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-sm font-medium">
                Last Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
                placeholder="Doe"
                className="h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                required
                maxLength={100}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address <span className="text-destructive">*</span>
              </Label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors duration-200 group-focus-within:text-primary" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="john.doe@example.com"
                  className="pl-11 h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                  required
                  maxLength={255}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="mobileNo" className="text-sm font-medium">
                Mobile Number
              </Label>
              <div className="relative group">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors duration-200 group-focus-within:text-primary" />
                <Input
                  id="mobileNo"
                  type="tel"
                  value={formData.mobileNo}
                  onChange={(e) => handleChange('mobileNo', e.target.value)}
                  placeholder="+1234567890"
                  className="pl-11 h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                  maxLength={30}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="designation" className="text-sm font-medium">
                Designation
              </Label>
              <Input
                id="designation"
                value={formData.designation}
                onChange={(e) => handleChange('designation', e.target.value)}
                placeholder="Software Engineer"
                className="h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                maxLength={100}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="companyName" className="text-sm font-medium">
                Company Name
              </Label>
              <div className="relative group">
                <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors duration-200 group-focus-within:text-primary" />
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) => handleChange('companyName', e.target.value)}
                  placeholder="Tech Corp"
                  className="pl-11 h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                  maxLength={200}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="accountStatus" className="text-sm font-medium">
                Account Status
              </Label>
              <Select value={formData.accountStatus} onValueChange={(value) => handleChange('accountStatus', value)}>
                <SelectTrigger className="h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="storageUsed" className="text-sm font-medium">
                Storage Used (bytes)
              </Label>
              <Input
                id="storageUsed"
                type="number"
                value={formData.storageUsed}
                onChange={(e) => handleChange('storageUsed', parseInt(e.target.value) || 0)}
                placeholder="0"
                className="h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                min="0"
              />
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-end pt-4 animate-in slide-in-from-bottom-4 duration-500 delay-400">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(`/customers/${id}`)}
            className="h-11 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting || loading}
            className="h-11 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></span>
                Saving...
              </span>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
