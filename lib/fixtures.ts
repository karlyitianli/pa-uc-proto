// Dummy data for the prototype. No real claimant records live here.
export type Claimant = {
  username: string;
  password: string;
  fullName: string;
  claimStatus: string;
};

export const users: Claimant[] = [
  {
    username: "demo",
    password: "uncomplicate",
    fullName: "Karl Li",
    claimStatus: "Active claim - weeks 3 of 26",
  },
];
