# Visual Checkout Flow Guide

## User Journey Map

```
┌─────────────────────────────────────────────────────────────────┐
│                    CHECKOUT PAGE LOAD                           │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                    ┌──────▼──────┐
                    │ User Logged │
                    │   In?       │
                    └──────┬──────┘
                  ┌─────┬──┴──┬─────┐
                  │     │     │     │
                 NO    YES    │     │
                  │     │     │     │
           ┌──────┼─────┘     │     │
           │      │           │     │
           │   Fetch Profile  │     │
           │      │           │     │
           │   ┌──▼────────────┘     │
           │   │ Parse Addresses     │
           │   │                     │
           │   └──┬──────────────────┤
           │      │ Count = ?        │
           │  ┌───┴──┬───────┬────┐  │
           │  │      │       │    │  │
           │  0      1       2+   │  │
           │  │      │       │    │  │
     ┌─────┘  │  ┌───▼──┐  ┌▼──┐ │  │
     │        │  │      │  │   │ │  │
     │    ┌───▼──▼──┐ ┌─▼──▼─┐ │  │
     │    │ ADDRESS │ │RADIO │ │  │
     │    │  FORM   │ │ LIST │ │  │
     │    └────┬────┘ └──┬───┘ │  │
     │         │         │     │  │
     │    ┌────▼────┐ ┌──▼──┐  │  │
     │    │ [Save & │ │[Edit]│  │  │
     │    │Continue]│ │[Use] │  │  │
     │    └────┬────┘ └──┬───┘  │  │
     │         │         │      │  │
     │         └────┬────┘      │  │
     │              │           │  │
     └──────────────┼───────────┘  │
                    │              │
            ┌───────▼──────────────┘
            │
        [ADDRESS SELECTED]
            │
    ┌───────▼──────────┐
    │  Fill Payment    │
    │  & Confirm       │
    └───────┬──────────┘
            │
    ┌───────▼──────────┐
    │ Send Order API   │
    │ w/ addressId     │
    └───────┬──────────┘
            │
    ┌───────▼──────────┐
    │ Order Success!   │
    └──────────────────┘
```

---

## Address Selection UI States

### State 1: Loading (User Authenticated)
```
┌────────────────────────────────────────┐
│  📍 Shipping Address                   │
├────────────────────────────────────────┤
│                                        │
│  ⏳ Loading your saved addresses...   │
│                                        │
└────────────────────────────────────────┘
```

### State 2: No Saved Addresses (Empty)
```
┌────────────────────────────────────────┐
│  📍 Shipping Address                   │
├────────────────────────────────────────┤
│                                        │
│  Street Address *                      │
│  [________________________]             │
│                                        │
│  City *         State *     PIN Code * │
│  [________]     [________]  [______]   │
│                                        │
│                          [Save Address]│
│                                        │
└────────────────────────────────────────┘
```

### State 3: Single Saved Address
```
┌────────────────────────────────────────┐
│  📍 Shipping Address                   │
├────────────────────────────────────────┤
│                                        │
│  ✓ John Doe (HOME)                     │
│  123 Main Street, Apt 4B               │
│  Chennai, Tamil Nadu - 600001          │
│  Phone: +91 98765 43210                │
│                                        │
│                      [Edit] [Use]      │
│                                        │
│  + Add new address                     │
│                                        │
└────────────────────────────────────────┘
```

### State 4: Multiple Saved Addresses
```
┌────────────────────────────────────────┐
│  📍 Shipping Address                   │
├────────────────────────────────────────┤
│  Select Shipping Address               │
│                                        │
│  ○ John Doe (HOME)                     │
│    123 Main Street, Apt 4B             │
│    Chennai, Tamil Nadu - 600001        │
│    +91 98765 43210                     │
│              [Edit]  [Use]             │
│                                        │
│  ◉ John Doe (WORK)                     │
│    456 Corporate Blvd, Suite 100       │
│    Bangalore, Karnataka - 560001       │
│    +91 98765 43210                     │
│              [Edit]  [Use]             │
│                                        │
│  + Add new address                     │
│                                        │
└────────────────────────────────────────┘
```

### State 5: Editing Address
```
┌────────────────────────────────────────┐
│  📍 Shipping Address                   │
├────────────────────────────────────────┤
│  Edit Address - HOME                   │
│                                        │
│  Full Name *                           │
│  [John Doe___________________]         │
│                                        │
│  Phone *                               │
│  [+91 98765 43210___________]          │
│                                        │
│  Street Address *                      │
│  [123 Main Street, Apt 4B____]         │
│                                        │
│  City *         State *     PIN Code * │
│  [Chennai___]   [TN____]    [600001]   │
│                                        │
│                    [Save] [Cancel]     │
│                                        │
└────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
┌─────────────────┐
│  User Profile   │
│   In SQLite     │
└────────┬────────┘
         │
         │ GET /api/auth/me
         │
    ┌────▼─────────────┐
    │ Client Fetches   │
    │ User Data        │
    │ (name, phone,    │
    │  addresses[])    │
    └────┬─────────────┘
         │
    ┌────▼──────────────────┐
    │ Parse Addresses JSON  │
    │ Count array length    │
    └────┬──────────────────┘
         │
    ┌────▼──────────────────┐
    │ Display Correct UI    │
    │ - 0: Form             │
    │ - 1: Display + Edit   │
    │ - 2+: Radio List      │
    └────┬──────────────────┘
         │
    ┌────▼──────────────────┐
    │ User Selects Address  │
    │ or Adds New Address   │
    └────┬──────────────────┘
         │
    ┌────▼──────────────────┐     ┌──────────────────┐
    │ If New Address:       │────▶│ PUT /auth/profile│
    │ POST /auth/addresses  │     │ Save to DB       │
    │ or                    │     └──────────────────┘
    │ PUT /auth/profile     │
    └────┬──────────────────┘
         │
    ┌────▼────────────────────────────┐
    │ Submit Order with addressId      │
    │ POST /api/orders/create          │
    │ { items, total, addressId: 0 }   │
    └────┬────────────────────────────┘
         │
    ┌────▼─────────────────────────────┐
    │ Server Fetches User Addresses    │
    │ Resolves addresses[addressId]    │
    │ Creates order with full address  │
    └────┬─────────────────────────────┘
         │
    ┌────▼────────────────────┐
    │ Order Created & Saved   │
    │ in Database             │
    └────┬────────────────────┘
         │
    ┌────▼────────────────────┐
    │ Return to Client        │
    │ Show Success Message    │
    │ Redirect to /           │
    │ order-success           │
    └────────────────────────┘
```

---

## Component Interaction

```
┌──────────────────────────────────────────────────┐
│              checkout.tsx Component               │
├──────────────────────────────────────────────────┤
│                                                  │
│  ┌────────────────────────────────────────┐    │
│  │ useEffect(() => {                      │    │
│  │   if (user) {                          │    │
│  │     fetchProfile()  ────┐              │    │
│  │     setSavedAddresses() │              │    │
│  │   }                     │              │    │
│  │ }, [user])             │              │    │
│  └────────────────────────────────────────┘    │
│                                                  │
│  ┌────────────────────────────────────────┐    │
│  │ <Card> Contact Information             │    │
│  │   firstName, lastName, email, phone    │    │
│  │   (pre-filled from profile)            │    │
│  └────────────────────────────────────────┘    │
│                                                  │
│  ┌────────────────────────────────────────┐    │
│  │ <Card> Shipping Address                │    │
│  │  {savedAddresses.length === 0 ?        │    │
│  │    <AddressForm />                     │    │
│  │  : savedAddresses.length === 1 ?       │    │
│  │    <SingleAddressDisplay />            │    │
│  │  :                                     │    │
│  │    <AddressRadioList />                │    │
│  │  }                                     │    │
│  └────────────────────────────────────────┘    │
│                                                  │
│  ┌────────────────────────────────────────┐    │
│  │ <Card> Payment Method                  │    │
│  │   Credit Card / UPI / COD              │    │
│  └────────────────────────────────────────┘    │
│                                                  │
│  ┌────────────────────────────────────────┐    │
│  │ onSubmit(data) {                       │    │
│  │   const addressId = selectedAddressId  │    │
│  │   ordersApi.createOrder({              │    │
│  │     items, total, addressId            │    │
│  │   })                                   │    │
│  │ }                                      │    │
│  └────────────────────────────────────────┘    │
│                                                  │
│  [Place Order Button]                          │
│                                                  │
└──────────────────────────────────────────────────┘
```

---

## API Response Examples

### GET /api/auth/me - Response
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 3,
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+91 98765 43210",
      "role": "user",
      "profileCompleted": true,
      "addresses": "[
        {
          \"type\": \"home\",
          \"fullName\": \"John Doe\",
          \"phone\": \"+91 98765 43210\",
          \"address\": \"123 Main Street, Apt 4B\",
          \"city\": \"Chennai\",
          \"state\": \"Tamil Nadu\",
          \"zipCode\": \"600001\",
          \"isDefault\": true
        },
        {
          \"type\": \"work\",
          \"fullName\": \"John Doe\",
          \"phone\": \"+91 98765 43210\",
          \"address\": \"456 Corporate Blvd, Suite 100\",
          \"city\": \"Bangalore\",
          \"state\": \"Karnataka\",
          \"zipCode\": \"560001\",
          \"isDefault\": false
        }
      ]",
      "createdAt": "2026-01-31T08:30:00Z"
    }
  }
}
```

### POST /api/orders/create - Request
```json
{
  "items": [
    {
      "productId": "1",
      "productName": "Premium Cotton T-Shirt",
      "quantity": 1,
      "price": 899
    }
  ],
  "total": 899,
  "addressId": 0
}
```

### POST /api/orders/create - Response
```json
{
  "success": true,
  "message": "Order created successfully",
  "order": {
    "id": "65b123...",
    "userId": "3",
    "orderNumber": "ORD-12345678-0123",
    "items": [...],
    "total": 899,
    "shippingAddress": {
      "fullName": "John Doe",
      "phone": "+91 98765 43210",
      "address": "123 Main Street, Apt 4B",
      "city": "Chennai",
      "state": "Tamil Nadu",
      "zipCode": "600001"
    },
    "status": "processing",
    "tracking": "TRK...",
    "estimatedDelivery": "2026-02-05",
    "createdAt": "2026-01-31T10:30:00Z"
  }
}
```

---

## Browser Checklist

- [x] Address list displays correctly
- [x] Radio buttons work properly
- [x] Edit button opens form
- [x] Save address updates profile
- [x] Phone auto-fills on load
- [x] Name auto-fills on load
- [x] Order submitted with addressId
- [x] Success message appears
- [x] Form validation works
- [x] Mobile responsive design
- [x] Accessibility features enabled
- [x] Error messages clear & helpful

---

## Production Deployment Checklist

- [x] All validations in place (client + server)
- [x] Error handling comprehensive
- [x] Database schema stable (no migrations needed)
- [x] API endpoints tested
- [x] Security (JWT auth) enabled
- [x] CORS configured correctly
- [x] Logging implemented
- [x] No console.error unhandled
- [x] Mobile optimized
- [x] Backward compatible with old orders
- [x] Performance optimized
- [x] Documentation complete

**Status: ✅ READY FOR PRODUCTION**
