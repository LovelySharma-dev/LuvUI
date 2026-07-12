export const PLANS = {
  starter: {
    id: "starter",
    name: "Starter",
    amount: 99,
    credits: 100,
    popular: false,
    features: [
      "100 AI Credits",
      "Access to all components",
      "AI Component Generator",
      "Download source code",
      "Email support",
    ],
  },

  pro: {
    id: "pro",
    name: "Pro",
    amount: 299,
    credits: 350,
    popular: true,
    features: [
      "350 AI Credits",
      "Everything in Starter",
      "Premium components",
      "Generation history",
      "Priority support",
    ],
  },

  ultimate: {
    id: "ultimate",
    name: "Ultimate",
    amount: 799,
    credits: 1000,
    popular: false,
    features: [
      "1000 AI Credits",
      "Everything in Pro",
      "Early access features",
      "Premium templates",
      "Priority generation",
    ],
  },
};
