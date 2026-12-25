// data/demo-users.ts
export interface DemoUser {
  mobile: string;
  password: string;
  name: string;
  hasPassword: boolean;
  isAdmin: boolean;
}

export const demoUsers: DemoUser[] = [
  {
    mobile: "admin",
    password: "admin",
    name: "admin",
    hasPassword: true,
    isAdmin: true,
  },
  {
    mobile: "09121234567",
    password: "123456",
    name: "رضا کریمی",
    hasPassword: true,
    isAdmin: false,
  },
];

export const DEMO_OTP = "123456";

export function findUserByMobile(mobile: string): DemoUser | undefined {
  return demoUsers.find((user) => user.mobile === mobile);
}
