export type RsvpStats = {
  /** Total number of seats confirmed (sum of guests for positive replies). */
  guests: number;
  /** Total number of replies received. */
  replies: number;
};

export type WishItem = {
  id: number;
  name: string;
  message: string;
  createdAt: string;
};
