// Static customer data matching API response structure
export const mockCustomersData = [
  {
    id: 101,
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    mobileNo: "+1234567890",
    designation: "Software Engineer",
    companyName: "Tech Corp",
    accountStatus: "active",
    storageUsed: 1024000,
    lastLoginDate: "2025-12-04T10:30:00Z",
    createdDate: "2025-01-15T08:00:00Z",
    updatedDate: "2025-12-03T14:20:00Z",
    createdUserId: 1,
    updatedUserId: 5
  },
  {
    id: 102,
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@example.com",
    mobileNo: "+1234567891",
    designation: "Product Manager",
    companyName: "Startup Inc",
    accountStatus: "active",
    storageUsed: 512000,
    lastLoginDate: "2025-12-05T09:15:00Z",
    createdDate: "2025-02-20T11:30:00Z",
    updatedDate: "2025-12-04T16:45:00Z",
    createdUserId: 1,
    updatedUserId: 2
  },
  {
    id: 103,
    firstName: "Bob",
    lastName: "Johnson",
    email: "bob.johnson@example.com",
    mobileNo: "+1234567892",
    designation: "Designer",
    companyName: "Creative Studio",
    accountStatus: "inactive",
    storageUsed: 256000,
    lastLoginDate: "2025-11-20T08:00:00Z",
    createdDate: "2023-12-10T09:15:00Z",
    updatedDate: "2025-01-05T11:20:00Z",
    createdUserId: 1,
    updatedUserId: 3
  },
  {
    id: 104,
    firstName: "Alice",
    lastName: "Williams",
    email: "alice.williams@example.com",
    mobileNo: "+1234567893",
    designation: "Marketing Director",
    companyName: "Marketing Pro",
    accountStatus: "active",
    storageUsed: 2048000,
    lastLoginDate: "2025-12-05T14:30:00Z",
    createdDate: "2024-03-05T16:45:00Z",
    updatedDate: "2025-12-05T10:00:00Z",
    createdUserId: 1,
    updatedUserId: 4
  },
  {
    id: 105,
    firstName: "Charlie",
    lastName: "Brown",
    email: "charlie.brown@example.com",
    mobileNo: "+1234567894",
    designation: "Sales Manager",
    companyName: "Sales Force",
    accountStatus: "active",
    storageUsed: 768000,
    lastLoginDate: "2025-12-05T11:20:00Z",
    createdDate: "2024-01-28T12:00:00Z",
    updatedDate: "2025-02-15T10:30:00Z",
    createdUserId: 1,
    updatedUserId: 5
  },
  {
    id: 106,
    firstName: "Diana",
    lastName: "Prince",
    email: "diana.prince@example.com",
    mobileNo: "+1234567895",
    designation: "CEO",
    companyName: "Wonder Corp",
    accountStatus: "active",
    storageUsed: 5120000,
    lastLoginDate: "2025-12-05T15:45:00Z",
    createdDate: "2024-04-10T10:00:00Z",
    updatedDate: "2025-12-01T09:00:00Z",
    createdUserId: 1,
    updatedUserId: 1
  },
  {
    id: 107,
    firstName: "Edward",
    lastName: "Norton",
    email: "edward.norton@example.com",
    mobileNo: "+1234567896",
    designation: "CTO",
    companyName: "Tech Solutions",
    accountStatus: "suspended",
    storageUsed: 1536000,
    lastLoginDate: "2025-11-15T12:00:00Z",
    createdDate: "2024-05-20T14:30:00Z",
    updatedDate: "2025-11-20T16:00:00Z",
    createdUserId: 1,
    updatedUserId: 2
  },
  {
    id: 108,
    firstName: "Fiona",
    lastName: "Apple",
    email: "fiona.apple@example.com",
    mobileNo: "+1234567897",
    designation: "HR Manager",
    companyName: "People First",
    accountStatus: "active",
    storageUsed: 384000,
    lastLoginDate: "2025-12-05T08:30:00Z",
    createdDate: "2024-06-15T11:00:00Z",
    updatedDate: "2025-11-25T13:20:00Z",
    createdUserId: 1,
    updatedUserId: 3
  }
];

// Mock activities data
export const mockActivitiesData = {
  101: [
    {
      id: 5001,
      activityType: "Login",
      activityDate: "2025-12-05T09:15:00Z",
      details: "User logged in successfully",
      ipAddress: "192.168.1.100",
      deviceInfo: "Chrome 120 on Windows 10"
    },
    {
      id: 5002,
      activityType: "ProfileUpdated",
      activityDate: "2025-12-04T14:30:00Z",
      details: "Profile updated by admin (AdminUserId: 5)",
      ipAddress: "10.0.0.50",
      deviceInfo: "Firefox 121 on macOS"
    },
    {
      id: 5003,
      activityType: "CardCreated",
      activityDate: "2025-12-03T11:00:00Z",
      details: "Created new business card",
      ipAddress: "192.168.1.100",
      deviceInfo: "Chrome 120 on Windows 10"
    }
  ],
  102: [
    {
      id: 5004,
      activityType: "Login",
      activityDate: "2025-12-05T09:15:00Z",
      details: "User logged in successfully",
      ipAddress: "192.168.1.101",
      deviceInfo: "Safari 17 on macOS"
    }
  ]
};

// Mock storage data
export const mockStorageData = {
  101: {
    totalStorageUsed: 2048000,
    storageLimit: 10485760,
    lastUpdated: "2025-12-05T10:00:00Z"
  },
  102: {
    totalStorageUsed: 512000,
    storageLimit: 10485760,
    lastUpdated: "2025-12-05T10:00:00Z"
  },
  103: {
    totalStorageUsed: 256000,
    storageLimit: 10485760,
    lastUpdated: "2025-12-05T10:00:00Z"
  },
  104: {
    totalStorageUsed: 2048000,
    storageLimit: 10485760,
    lastUpdated: "2025-12-05T10:00:00Z"
  },
  105: {
    totalStorageUsed: 768000,
    storageLimit: 10485760,
    lastUpdated: "2025-12-05T10:00:00Z"
  },
  106: {
    totalStorageUsed: 5120000,
    storageLimit: 10485760,
    lastUpdated: "2025-12-05T10:00:00Z"
  },
  107: {
    totalStorageUsed: 1536000,
    storageLimit: 10485760,
    lastUpdated: "2025-12-05T10:00:00Z"
  },
  108: {
    totalStorageUsed: 384000,
    storageLimit: 10485760,
    lastUpdated: "2025-12-05T10:00:00Z"
  }
};



