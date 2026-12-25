export interface GstRateBreakdownRow {
  id: string;
  slab: string;
  taxableValue: string;
  cgst: string;
  sgst: string;
}

export const GST_RATE_BREAKDOWN: GstRateBreakdownRow[] = [
  {
    id: "slab-18",
    slab: "18%",
    taxableValue: "₹3,84,200",
    cgst: "₹34,578",
    sgst: "₹34,578",
  },
  {
    id: "slab-12",
    slab: "12%",
    taxableValue: "₹62,400",
    cgst: "₹3,744",
    sgst: "₹3,744",
  },
  {
    id: "slab-5",
    slab: "5%",
    taxableValue: "₹18,200",
    cgst: "₹455",
    sgst: "₹455",
  },
];
