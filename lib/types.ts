export interface PredictRequest {
  Contract: "Month-to-Month" | "One Year" | "Two Year";
  "Tenure.in.Months": number;
  "Total.Long.Distance.Charges": number;
  "Online.Security": "No" | "Yes" | "No internet service";
  "Premium.Tech.Support": "No" | "Yes" | "No internet service";
  "Number.of.Referrals": number;
  "Internet.Type": "DSL" | "Fiber Optic" | "No internet service";
  "Monthly.Charge": number;
  Age: number;
  "Total.Charges": number;
  "Avg.Monthly.GB.Download": number;
  "Online.Backup": "No" | "Yes" | "No internet service";
  Married: "No" | "Yes";
  "Avg.Monthly.Long.Distance.Charges": number;
  "Number.of.Dependents": number;
  Offer: "Offer A" | "Offer B" | "Offer C" | "Offer D" | "Offer E";
  "Payment.Method": "Electronic Check" | "Mailed Check" | "Bank Transfer" | "Credit Card";
  "Phone.Service": "No" | "Yes";
  "Total.Extra.Data.Charges": number;
  "Internet.Service": "No" | "Yes";
}

export interface PredictResponse {
  probability: number[];
  cutoff: number;
  predicted_class: string[];
}

