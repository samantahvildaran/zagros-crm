// data/rewards.ts

export interface Reward {
  id: number;
  title: string;
  fromScore: number;
  toScore: number;
  rewardType: "percent" | "amount";
  rewardValue: number;
  isActive: boolean;
  minPurchaseAmount?: number;
  
}

export const rewardsData: Reward[] = [
  {
    id: 1,
    title: "پاداش برنزی",
    fromScore: 0,
    toScore: 100,
    rewardType: "percent",
    rewardValue: 5,
    isActive: true,
  },
  {
    id: 2,
    title: "پاداش نقره‌ای",
    fromScore: 100,
    toScore: 500,
    rewardType: "percent",
    rewardValue: 10,
    isActive: true,
  },
  {
    id: 3,
    title: "پاداش طلایی",
    fromScore: 500,
    toScore: 1000,
    rewardType: "amount",
    rewardValue: 50000,
    minPurchaseAmount: 200000,
    isActive: false,
  },
  {
    id: 4,
    title: "پاداش پلاتینی",
    fromScore: 1000,
    toScore: 2000,
    rewardType: "amount",
    rewardValue: 100000,
    isActive: true,
  },
];
