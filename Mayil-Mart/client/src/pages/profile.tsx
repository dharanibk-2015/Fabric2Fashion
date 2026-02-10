import { useAuth } from '@/lib/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { ArrowLeft, Mail, User, Shield, LogOut, ShoppingBag, Lock, MapPin, Phone, History, Package, Truck, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { authApi, ordersApi } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  total: number;
  items: number;
  status: 'delivered' | 'in-transit' | 'processing' | 'pending';
  tracking: string;
  estimatedDelivery: string;
}

// Mock data (fallback only)
const mockAddresses: Address[] = [];

const mockOrders: Order[] = [];

type TabType = 'info' | 'addresses' | 'orders' | 'tracking';

export function Profile() {
  const { user, logout, loading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<TabType>('info');
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [editingContact, setEditingContact] = useState(false);
  const [contactNumber, setContactNumber] = useState('');
  const [newContact, setNewContact] = useState(contactNumber);
  const [contactError, setContactError] = useState('');
  const [setupRequired, setSetupRequired] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [newAddress, setNewAddress] = useState({
    type: 'home' as const,
    fullName: user?.name || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });
  const [addressError, setAddressError] = useState('');

  // Load user data and addresses from database
  useEffect(() => {
    const loadUserData = async () => {
      try {
        if (!user?.id) return;
        
        const response = await authApi.getMe();
        if (response.data?.user) {
          const userData = response.data.user;
          
          // Load addresses from database (handle both JSON string and already-parsed arrays)
          const rawAddresses = userData.addresses;
          let parsedAddresses: any[] = [];
          if (Array.isArray(rawAddresses)) {
            parsedAddresses = rawAddresses;
          } else if (typeof rawAddresses === 'string' && rawAddresses.trim()) {
            try {
              parsedAddresses = JSON.parse(rawAddresses);
            } catch (err) {
              console.error('Failed to parse addresses JSON from user profile:', err);
              parsedAddresses = [];
            }
          }

          if (parsedAddresses && parsedAddresses.length > 0) {
            const formattedAddresses: Address[] = parsedAddresses.map((addr: any, idx: number) => ({
              id: String(idx + 1),
              type: addr.type,
              fullName: addr.fullName,
              phone: addr.phone,
              address: addr.address,
              city: addr.city,
              state: addr.state,
              zipCode: addr.zipCode,
              isDefault: addr.isDefault,
            }));
            setAddresses(formattedAddresses);
          }
          
          // Load phone number if available
          if (userData.phone) {
            setContactNumber(userData.phone);
            setNewContact(userData.phone);
          }
        }
        
        // Load orders from database
        try {
          const ordersResponse = await ordersApi.getUserOrders();
          if (ordersResponse.data?.orders || ordersResponse.orders) {
            const ordersList = ordersResponse.data?.orders || ordersResponse.orders;
            const formattedOrders: Order[] = ordersList.map((order: any, idx: number) => ({
              id: String(order.id || idx + 1),
              orderNumber: order.orderNumber,
              date: order.createdAt || new Date().toISOString(),
              total: order.total,
              items: Array.isArray(order.items) ? order.items.length : 1,
              status: order.status || 'pending',
              tracking: order.tracking || '',
              estimatedDelivery: order.estimatedDelivery || new Date().toISOString(),
            }));
            setOrders(formattedOrders);
            console.log('Orders loaded:', formattedOrders);
          }
        } catch (error: any) {
          console.log('No orders found or orders endpoint not available:', error.message);
          setOrders([]);
        }
      } catch (error) {
        console.error('Failed to load user data:', error);
      } finally {
        setLoading(false);
      }
    };

    // Check if profile setup is required
    const searchParams = new URLSearchParams(window.location.search);
    const isSetupRequired = searchParams.get('setupRequired') === 'true';
    setSetupRequired(isSetupRequired);
    
    if (isSetupRequired) {
      setActiveTab('addresses');
      setShowAddressForm(true);
    }
    
    loadUserData();
  }, [user?.id]);

  // Validation functions
  const validatePhone = (phone: string): boolean => {
    // Remove all non-digit characters
    const digits = phone.replace(/\D/g, '');
    
    // Reject if more than 12 digits (2 digit country code + 10 digit phone)
    if (digits.length > 12) return false;
    
    let phoneNumber = digits;
    
    // If 11 or 12 digits, assume first 1-2 are country code
    if (digits.length > 10) {
      // Take last 10 digits as the phone number
      phoneNumber = digits.slice(-10);
    }
    
    // Must be exactly 10 digits
    if (phoneNumber.length !== 10) return false;
    
    // First digit should be 6, 7, 8, or 9 for Indian numbers
    const firstDigit = phoneNumber[0];
    return ['6', '7', '8', '9'].includes(firstDigit);
  };

  const validateAddress = (): string => {
    if (!newAddress.fullName.trim()) return 'Full name is required';
    if (!newAddress.phone.trim()) return 'Phone number is required';
    if (!validatePhone(newAddress.phone)) return 'Phone number must be at least 10 digits';
    if (!newAddress.address.trim()) return 'Address is required';
    if (!newAddress.city.trim()) return 'City is required';
    if (!newAddress.state.trim()) return 'State is required';
    if (!newAddress.zipCode.trim()) return 'Zip code is required';
    if (!/^\d{6}$/.test(newAddress.zipCode)) return 'Zip code must be 6 digits';
    return '';
  };

  const handleSaveContact = () => {
    const trimmedContact = newContact.trim();
    if (!trimmedContact) {
      setContactError('Please enter a phone number');
      return;
    }
    if (!validatePhone(trimmedContact)) {
      setContactError('Mobile number must be exactly 10 digits (excluding country code). Example: 9876543210 or +91 9876543210');
      return;
    }
    setContactNumber(trimmedContact);
    setEditingContact(false);
    setContactError('');
  };

  if (!user || loading || authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-8 text-center">
            <h1 className="text-2xl font-bold mb-2">{loading || authLoading ? 'Loading...' : 'Access Denied'}</h1>
            <p className="text-muted-foreground mb-6">{loading || authLoading ? 'Please wait while we load your profile' : 'Please log in to view your profile'}</p>
            {!loading && !authLoading && (
              <Button onClick={() => setLocation('/login')} className="w-full">
                Go to Login
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleAddAddress = async () => {
    const error = validateAddress();
    if (error) {
      setAddressError(error);
      return;
    }
    
    const address: Address = {
      id: String(addresses.length + 1),
      type: newAddress.type,
      fullName: newAddress.fullName,
      phone: newAddress.phone,
      address: newAddress.address,
      city: newAddress.city,
      state: newAddress.state,
      zipCode: newAddress.zipCode,
      isDefault: addresses.length === 0,
    };
    
    const updatedAddresses = [...addresses, address];
    setAddresses(updatedAddresses);
    setShowAddressForm(false);
    setAddressError('');
    setNewAddress({
        type: 'home',
        fullName: user?.name || '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
      });
    
    // Save to database
    try {
      const formattedAddresses = updatedAddresses.map(addr => ({
        type: addr.type,
        fullName: addr.fullName,
        phone: addr.phone,
        address: addr.address,
        city: addr.city,
        state: addr.state,
        zipCode: addr.zipCode,
        isDefault: addr.isDefault,
      }));
      
      const response = await authApi.updateProfile({
        addresses: formattedAddresses,
      });
      
      console.log('Profile saved successfully', response);
      
      // Show success message
      toast({
        title: "Address Added!",
        description: "Your address has been saved to your profile.",
      });
      
      setProfileSaved(true);
      
      // If this was setup required, redirect to home after 2 seconds
      if (setupRequired) {
        setTimeout(() => {
          setLocation('/');
        }, 2000);
      }
    } catch (error: any) {
      console.error('Failed to save profile:', error);
      toast({
        title: "Error",
        description: "Failed to save address. Please try again.",
        variant: "destructive",
      });
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'in-transit':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle2 className="h-5 w-5" />;
      case 'in-transit':
        return <Truck className="h-5 w-5" />;
      case 'processing':
        return <Package className="h-5 w-5" />;
      case 'pending':
        return <Clock className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/5">
      {/* Header with Back Button */}
      <div className="border-b bg-white/50 backdrop-blur sticky top-0 z-40">
        <div className="container max-w-6xl py-4">
          <button
            onClick={() => setLocation('/')}
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Home
          </button>
        </div>
      </div>

      <div className="container max-w-6xl py-12 px-4">
        {/* Setup Required Alert */}
        {setupRequired && (
          <Alert className="mb-8 border-amber-300 bg-amber-50">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            <AlertTitle className="text-amber-900">Complete Your Profile</AlertTitle>
            <AlertDescription className="text-amber-800">
              Please add at least one delivery address to start shopping. This information will be saved to your account and you can update it anytime.
            </AlertDescription>
          </Alert>
        )}

        {/* Success Message */}
        {profileSaved && setupRequired && (
          <Alert className="mb-8 border-green-300 bg-green-50">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <AlertTitle className="text-green-900">Profile Setup Complete!</AlertTitle>
            <AlertDescription className="text-green-800">
              Your address has been saved. Redirecting to home page...
            </AlertDescription>
          </Alert>
        )}
        
        {/* Profile Header Section */}
        <div className="mb-12">
          <div className="flex items-start gap-6 mb-8">
            <div className="flex-shrink-0">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg">
                <User className="w-12 h-12 text-white" />
              </div>
            </div>
            
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl font-bold">{user.name || 'User'}</h1>
                {user.role === 'admin' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-sm font-semibold">
                    <Shield className="h-4 w-4" />
                    Admin
                  </span>
                )}
              </div>
              <p className="text-muted-foreground text-lg">{user.email}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {user.role === 'admin' ? 'Administrator Account' : 'Regular User Account'}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8 flex gap-2 border-b bg-white rounded-t-lg p-2">
          <button
            onClick={() => setActiveTab('info')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              activeTab === 'info'
                ? 'bg-primary text-white'
                : 'text-muted-foreground hover:bg-gray-100'
            }`}
          >
            <User className="h-4 w-4 inline mr-2" />
            Personal Info
          </button>
          <button
            onClick={() => setActiveTab('addresses')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              activeTab === 'addresses'
                ? 'bg-primary text-white'
                : 'text-muted-foreground hover:bg-gray-100'
            }`}
          >
            <MapPin className="h-4 w-4 inline mr-2" />
            Addresses
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              activeTab === 'orders'
                ? 'bg-primary text-white'
                : 'text-muted-foreground hover:bg-gray-100'
            }`}
          >
            <ShoppingBag className="h-4 w-4 inline mr-2" />
            Orders
          </button>
          <button
            onClick={() => setActiveTab('tracking')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              activeTab === 'tracking'
                ? 'bg-primary text-white'
                : 'text-muted-foreground hover:bg-gray-100'
            }`}
          >
            <Truck className="h-4 w-4 inline mr-2" />
            Tracking
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Personal Information Tab */}
            {activeTab === 'info' && (
              <Card className="border-0 shadow-lg">
                <CardContent className="pt-8">
                  <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                    <User className="h-6 w-6 text-primary" />
                    Personal Information
                  </h2>

                  <div className="space-y-8">
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-2">
                        Full Name
                      </label>
                      <p className="text-xl font-semibold text-foreground">{user.name || 'Not set'}</p>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2 mb-2">
                        <Mail className="h-4 w-4" />
                        Email Address
                      </label>
                      <p className="text-xl font-semibold text-foreground break-all">{user.email}</p>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2 mb-2">
                        <Phone className="h-4 w-4" />
                        Contact Number
                      </label>
                      {!editingContact ? (
                        <>
                          <p className="text-xl font-semibold text-foreground">{contactNumber}</p>
                          <Button variant="outline" className="mt-2 text-sm" onClick={() => {
                            setEditingContact(true);
                            setNewContact(contactNumber);
                            setContactError('');
                          }}>Edit Contact</Button>
                        </>
                      ) : (
                        <div className="space-y-2 mt-2">
                          <input
                            type="tel"
                            value={newContact}
                            onChange={(e) => {
                              setNewContact(e.target.value);
                              setContactError('');
                            }}
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                              contactError ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="e.g., +91 9876543210"
                          />
                          {contactError && (
                            <p className="text-xs text-red-500 font-semibold">{contactError}</p>
                          )}
                          <p className="text-xs text-muted-foreground">Enter exactly 10 digits (country code not counted). Example: 9876543210</p>
                          <div className="flex gap-2">
                            <Button size="sm" className="flex-1" onClick={handleSaveContact}>Save</Button>
                            <Button size="sm" variant="outline" className="flex-1" onClick={() => {
                              setEditingContact(false);
                              setContactError('');
                            }}>Cancel</Button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2 mb-2">
                        <Shield className="h-4 w-4" />
                        Account Type
                      </label>
                      <p className="text-xl font-semibold capitalize text-foreground">
                        {user.role === 'admin' ? 'Administrator' : 'Regular User'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div className="space-y-6">
                {addresses.map((address) => (
                  <Card key={address.id} className="border-0 shadow-lg">
                    <CardContent className="pt-8">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <MapPin className="h-6 w-6 text-primary" />
                          <div>
                            <p className="font-bold text-lg capitalize">{address.type}</p>
                            {address.isDefault && (
                              <span className="inline-block bg-primary/20 text-primary text-xs px-2 py-1 rounded mt-1">
                                Default Address
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="outline" size="sm">Delete</Button>
                        </div>
                      </div>
                      <div className="ml-9 space-y-2">
                        <p><span className="font-semibold">Name:</span> {address.fullName}</p>
                        <p><span className="font-semibold">Phone:</span> {address.phone}</p>
                        <p><span className="font-semibold">Address:</span> {address.address}</p>
                        <p><span className="font-semibold">City:</span> {address.city}, {address.state} {address.zipCode}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {showAddressForm ? (
                  <Card className="border-0 shadow-lg">
                    <CardContent className="pt-8">
                      <h3 className="text-xl font-bold mb-6">Add New Address</h3>
                      {addressError && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-300 rounded text-red-700 text-sm font-semibold">
                          {addressError}
                        </div>
                      )}
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold mb-2">Address Type</label>
                            <select
                              value={newAddress.type}
                              onChange={(e) => {
                                setNewAddress({ ...newAddress, type: e.target.value as any });
                                setAddressError('');
                              }}
                              className="w-full border rounded-lg p-2"
                            >
                              <option value="home">Home</option>
                              <option value="work">Work</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-semibold mb-2">Full Name *</label>
                            <input
                              type="text"
                              value={newAddress.fullName}
                              onChange={(e) => {
                                setNewAddress({ ...newAddress, fullName: e.target.value });
                                setAddressError('');
                              }}
                              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                              placeholder="Full name"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2">Phone Number * (Exactly 10 digits)</label>
                          <input
                            type="tel"
                            value={newAddress.phone}
                            onChange={(e) => {
                              setNewAddress({ ...newAddress, phone: e.target.value });
                              setAddressError('');
                            }}
                            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="e.g., 9876543210 or +91 9876543210"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2">Address *</label>
                          <input
                            type="text"
                            value={newAddress.address}
                            onChange={(e) => {
                              setNewAddress({ ...newAddress, address: e.target.value });
                              setAddressError('');
                            }}
                            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Street address"
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-semibold mb-2">City *</label>
                            <input
                              type="text"
                              value={newAddress.city}
                              onChange={(e) => {
                                setNewAddress({ ...newAddress, city: e.target.value });
                                setAddressError('');
                              }}
                              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                              placeholder="City"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold mb-2">State *</label>
                            <input
                              type="text"
                              value={newAddress.state}
                              onChange={(e) => {
                                setNewAddress({ ...newAddress, state: e.target.value });
                                setAddressError('');
                              }}
                              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                              placeholder="State"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold mb-2">Zip Code * (6 digits)</label>
                            <input
                              type="text"
                              value={newAddress.zipCode}
                              onChange={(e) => {
                                setNewAddress({ ...newAddress, zipCode: e.target.value });
                                setAddressError('');
                              }}
                              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                              placeholder="e.g., 641001"
                            />
                          </div>
                        </div>
                        <div className="flex gap-2 pt-4">
                          <Button onClick={handleAddAddress} className="flex-1">Save Address</Button>
                          <Button variant="outline" onClick={() => {
                            setShowAddressForm(false);
                            setAddressError('');
                          }} className="flex-1">Cancel</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Button onClick={() => setShowAddressForm(true)} className="w-full">
                    <MapPin className="h-4 w-4 mr-2" />
                    Add New Address
                  </Button>
                )}
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                  Order History
                </h2>
                {orders.length === 0 ? (
                  <Card className="border-0 shadow-lg">
                    <CardContent className="pt-8 text-center">
                      <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No orders found. Start shopping to see your orders here!</p>
                      <Button className="mt-4" onClick={() => setLocation('/')}>
                        Continue Shopping
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  orders.map((order) => (
                    <Card key={order.id} className="border-0 shadow-lg">
                      <CardContent className="pt-8">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="font-bold text-lg">{order.orderNumber}</p>
                            <p className="text-sm text-muted-foreground">Ordered on {new Date(order.date).toLocaleDateString()}</p>
                          </div>
                          <div className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2 ${getStatusColor(order.status)}`}>
                            {getStatusIcon(order.status)}
                          <span className="capitalize">{order.status}</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-4 mt-4 pt-4 border-t">
                        <div>
                          <p className="text-xs text-muted-foreground">Items</p>
                          <p className="font-semibold">{order.items}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Total</p>
                          <p className="font-semibold">₹{order.total.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Tracking</p>
                          <p className="font-semibold text-sm">{order.tracking}</p>
                        </div>
                        <div className="text-right">
                          <Button size="sm" onClick={() => setSelectedOrder(order)}>View Details</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  ))
                )}

                {/* Order Details Modal */}
                {selectedOrder && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="w-full max-w-2xl border-0 shadow-2xl max-h-[90vh] flex flex-col">
                      <CardContent className="pt-8 flex-1 overflow-y-auto">
                        <div className="flex justify-between items-start mb-6">
                          <div>
                            <h2 className="text-2xl font-bold">{selectedOrder.orderNumber}</h2>
                            <p className="text-muted-foreground">Ordered on {new Date(selectedOrder.date).toLocaleDateString()}</p>
                          </div>
                          <button
                            onClick={() => setSelectedOrder(null)}
                            className="text-2xl font-bold text-muted-foreground hover:text-foreground"
                          >
                            ×
                          </button>
                        </div>

                        <div className="space-y-6">
                          {/* Status */}
                          <div className="pb-6 border-b">
                            <p className="text-sm font-semibold text-muted-foreground mb-2">ORDER STATUS</p>
                            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(selectedOrder.status)}`}>
                              {getStatusIcon(selectedOrder.status)}
                              <span className="capitalize">{selectedOrder.status}</span>
                            </div>
                          </div>

                          {/* Order Summary */}
                          <div className="grid grid-cols-2 gap-4 pb-6 border-b">
                            <div>
                              <p className="text-sm font-semibold text-muted-foreground mb-2">NUMBER OF ITEMS</p>
                              <p className="text-xl font-bold">{selectedOrder.items} items</p>
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-muted-foreground mb-2">ORDER TOTAL</p>
                              <p className="text-xl font-bold">₹{selectedOrder.total.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-muted-foreground mb-2">TRACKING NUMBER</p>
                              <p className="text-lg font-mono bg-gray-100 px-3 py-1 rounded">{selectedOrder.tracking}</p>
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-muted-foreground mb-2">ESTIMATED DELIVERY</p>
                              <p className="text-lg font-bold text-primary">{new Date(selectedOrder.estimatedDelivery).toLocaleDateString()}</p>
                            </div>
                          </div>

                          {/* Items Section */}
                          <div className="pb-6 border-b">
                            <h3 className="text-lg font-bold mb-4">Order Items</h3>
                            <div className="space-y-2">
                              {Array.from({ length: selectedOrder.items }).map((_, i) => (
                                <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                                  <div>
                                    <p className="font-semibold">Product Item {i + 1}</p>
                                    <p className="text-sm text-muted-foreground">Qty: 1</p>
                                  </div>
                                  <p className="font-semibold">₹{Math.floor(selectedOrder.total / selectedOrder.items).toLocaleString()}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Delivery Address */}
                          <div className="pb-6 border-b">
                            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                              <MapPin className="h-5 w-5 text-primary" />
                              Delivery Address
                            </h3>
                            <div className="bg-gray-50 p-4 rounded">
                              <p className="font-semibold">{mockAddresses[0].fullName}</p>
                              <p className="text-sm mt-1">{mockAddresses[0].address}</p>
                              <p className="text-sm">{mockAddresses[0].city}, {mockAddresses[0].state} {mockAddresses[0].zipCode}</p>
                              <p className="text-sm mt-2">{mockAddresses[0].phone}</p>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex gap-3 pt-4 sticky bottom-0 bg-white border-t mt-6">
                            <Button className="flex-1" onClick={() => setSelectedOrder(null)}>
                              Close
                            </Button>
                            <Button variant="outline" className="flex-1">
                              <Truck className="h-4 w-4 mr-2" />
                              Track Order
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </div>
            )}

            {/* Tracking Tab */}
            {activeTab === 'tracking' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Truck className="h-6 w-6 text-primary" />
                  Current Order Tracking
                </h2>
                {orders.filter(o => o.status === 'in-transit' || o.status === 'processing').length === 0 ? (
                  <Card className="border-0 shadow-lg">
                    <CardContent className="pt-8 text-center">
                      <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No active orders for tracking.</p>
                    </CardContent>
                  </Card>
                ) : (
                  orders.filter(o => o.status === 'in-transit' || o.status === 'processing').map((order) => (
                    <Card key={order.id} className="border-0 shadow-lg">
                      <CardContent className="pt-8">
                        <div className="mb-6">
                          <p className="font-bold text-lg">{order.orderNumber}</p>
                          <p className="text-sm text-muted-foreground">Estimated Delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}</p>
                        </div>

                        {/* Timeline */}
                        <div className="relative pl-8 space-y-6">
                          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-primary/30"></div>
                          
                          <div className="relative">
                            <div className="absolute -left-5 -top-1 w-3 h-3 rounded-full bg-primary border-4 border-white"></div>
                            <p className="font-semibold">Order Confirmed</p>
                            <p className="text-sm text-muted-foreground">January 11, 2026 - 10:30 AM</p>
                        </div>

                        <div className="relative">
                          <div className="absolute -left-5 -top-1 w-3 h-3 rounded-full bg-primary border-4 border-white"></div>
                          <p className="font-semibold">Shipped</p>
                          <p className="text-sm text-muted-foreground">January 12, 2026 - 3:45 PM</p>
                        </div>

                        <div className="relative">
                          <div className="absolute -left-5 -top-1 w-3 h-3 rounded-full bg-primary border-4 border-white"></div>
                          <p className="font-semibold">Out for Delivery</p>
                          <p className="text-sm text-muted-foreground">January 14, 2026 - In Progress</p>
                        </div>

                        <div className="relative">
                          <div className="absolute -left-5 -top-1 w-3 h-3 rounded-full bg-gray-300 border-4 border-white"></div>
                          <p className="font-semibold text-gray-500">Delivered</p>
                          <p className="text-sm text-muted-foreground">Expected soon</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg sticky top-24">
              <CardContent className="pt-8">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-primary" />
                  Quick Actions
                </h3>

                <div className="space-y-3">
                  <Button
                    onClick={() => setLocation('/')}
                    className="w-full h-11 text-base font-semibold rounded-lg bg-primary hover:bg-primary/90 transition-all"
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Browse Products
                  </Button>

                  {user.role === 'admin' && (
                    <Button
                      onClick={() => setLocation('/admin')}
                      variant="outline"
                      className="w-full h-11 text-base font-semibold rounded-lg border-2 hover:bg-primary/5 transition-all"
                    >
                      <Shield className="h-4 w-4 mr-2" />
                      Admin Dashboard
                    </Button>
                  )}

                  <Button
                    onClick={() => {
                      logout();
                      setLocation('/login');
                    }}
                    variant="outline"
                    className="w-full h-11 text-base font-semibold text-destructive border-2 border-destructive/30 hover:bg-destructive/5 transition-all rounded-lg"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </div>

                {/* Stats */}
                <div className="mt-8 pt-6 border-t space-y-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">{orders.length}</p>
                    <p className="text-xs text-muted-foreground mt-1">Total Orders</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">{addresses.length}</p>
                    <p className="text-xs text-muted-foreground mt-1">Saved Addresses</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
