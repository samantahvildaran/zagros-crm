export interface DoctorReview {
  id: string;
  rating: number;
  quote: string;
  author: string;
  date: string;
}

export const DOCTOR_REVIEWS: DoctorReview[] = [
  {
    id: "review-1",
    rating: 5,
    quote: "Dr. Chen took the time to explain every step of my procedure. Exceptional bedside manner.",
    author: "Anonymous Patient",
    date: "Jul 18, 2026",
  },
  {
    id: "review-2",
    rating: 4,
    quote: "Very knowledgeable, though wait times can be long.",
    author: "Anonymous Patient",
    date: "Jul 10, 2026",
  },
  {
    id: "review-3",
    rating: 5,
    quote: "Best cardiologist I've seen. Caught an issue my previous doctor missed.",
    author: "Anonymous Patient",
    date: "Jul 5, 2026",
  },
  {
    id: "review-4",
    rating: 5,
    quote: "Professional, courteous, and answered all of my questions.",
    author: "Anonymous Patient",
    date: "Jun 28, 2026",
  },
  {
    id: "review-5",
    rating: 4,
    quote: "Great care overall, front desk scheduling could be smoother.",
    author: "Anonymous Patient",
    date: "Jun 20, 2026",
  },
  {
    id: "review-6",
    rating: 5,
    quote: "Dr. Chen is patient and thorough. Highly recommend.",
    author: "Anonymous Patient",
    date: "Jun 14, 2026",
  },
  {
    id: "review-7",
    rating: 5,
    quote: "Explained my diagnosis clearly and gave me options I understood.",
    author: "Anonymous Patient",
    date: "Jun 8, 2026",
  },
  {
    id: "review-8",
    rating: 4,
    quote: "Very thorough follow-up after my procedure.",
    author: "Anonymous Patient",
    date: "May 30, 2026",
  },
  {
    id: "review-9",
    rating: 5,
    quote: "Calm, reassuring, and clearly an expert in her field.",
    author: "Anonymous Patient",
    date: "May 22, 2026",
  },
];
