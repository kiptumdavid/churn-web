"use client";

import { useState } from "react";
import { predictChurn } from "@/lib/api";
import { PredictRequest, PredictResponse } from "@/lib/types";

const initialFormData: PredictRequest = {
  Contract: "Month-to-Month",
  "Tenure.in.Months": 1,
  "Total.Long.Distance.Charges": 0,
  "Online.Security": "No",
  "Premium.Tech.Support": "No",
  "Number.of.Referrals": 0,
  "Internet.Type": "DSL",
  "Monthly.Charge": 0,
  Age: 30,
  "Total.Charges": 0,
  "Avg.Monthly.GB.Download": 0,
  "Online.Backup": "No",
  Married: "No",
  "Avg.Monthly.Long.Distance.Charges": 0,
  "Number.of.Dependents": 0,
  Offer: "Offer A",
  "Payment.Method": "Electronic Check",
  "Phone.Service": "Yes",
  "Total.Extra.Data.Charges": 0,
  "Internet.Service": "Yes",
};

export default function Home() {
  const [formData, setFormData] = useState<PredictRequest>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await predictChurn(formData);
      setResult(response);
    } catch (err) {
      console.error("Prediction error:", err);
      setError("Failed to predict churn. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden relative">
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-0 w-full h-[600px] overflow-hidden -z-10">
        <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[150%] rounded-full bg-purple-200/30 blur-3xl"></div>
        <div className="absolute top-[10%] -right-[10%] w-[60%] h-[120%] rounded-full bg-blue-200/30 blur-3xl"></div>
        <div className="absolute top-[40%] left-[20%] w-[40%] h-[80%] rounded-full bg-indigo-200/20 blur-3xl"></div>
      </div>

      {/* Navbar Placeholder */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">C</div>
          <span className="font-bold text-xl tracking-tight">ChurnPredict</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-blue-600 transition-colors">Features</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Documentation</a>
          <a href="#" className="hover:text-blue-600 transition-colors">API</a>
        </div>
        <div>
          <button className="text-sm font-medium bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-full transition-colors">
            Sign In
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        {/* Hero Section */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold uppercase tracking-wide mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            AI Powered Analytics
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
            Predict Customer Churn <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Before It Happens.</span>
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Leverage our advanced R-based machine learning model to identify at-risk customers instantly. Input customer metrics and get real-time probabilities.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => document.getElementById('prediction-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-1"
            >
              Start Predicting
            </button>
            <a href="#" className="px-8 py-4 text-slate-700 hover:text-blue-600 font-semibold flex items-center gap-2 group transition-colors">
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Watch Demo
            </a>
          </div>
        </div>

        {/* Main Application Interface */}
        <div id="prediction-form" className="relative mx-auto max-w-5xl">
          {/* Glow Effect behind card */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-20 transition duration-1000 group-hover:opacity-100"></div>
          
          <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
            {/* Fake Browser Header */}
            <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="ml-4 bg-white border border-slate-200 rounded-md px-3 py-1 text-xs text-slate-400 flex-1 max-w-sm">
                churn-model.internal/dashboard
              </div>
            </div>

            <div className="flex flex-col lg:flex-row">
              {/* Sidebar (Visual decoration) */}
              <div className="hidden lg:flex flex-col w-64 bg-slate-50 border-r border-slate-200 p-6 gap-6">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Menu</div>
                  <div className="flex items-center gap-3 px-3 py-2 bg-white shadow-sm rounded-lg text-blue-600 font-medium text-sm border border-slate-200">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                    Predict Churn
                  </div>
                </div>
                
                {result && (
                   <div className={`mt-auto p-4 rounded-xl border ${result.predicted_class[0] === "Churn" ? "bg-red-50 border-red-100" : "bg-green-50 border-green-100"}`}>
                     <div className="text-xs font-semibold uppercase tracking-wider mb-1 text-slate-500">Latest Prediction</div>
                     <div className={`text-2xl font-bold ${result.predicted_class[0] === "Churn" ? "text-red-700" : "text-green-700"}`}>
                       {result.predicted_class[0]}
                     </div>
                     <div className="text-sm text-slate-600 mt-1">
                       Probability: <span className="font-mono font-bold">{(result.probability[0] * 100).toFixed(1)}%</span>
                     </div>
                   </div>
                )}
              </div>

              {/* Form Area */}
              <div className="flex-1 p-8 bg-white">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">New Prediction</h2>
                    <p className="text-sm text-slate-500">Fill in the details below to analyze customer churn risk.</p>
                  </div>
                  {error && (
                    <div className="text-xs text-red-600 bg-red-50 px-3 py-1 rounded-full border border-red-100">
                      {error}
                    </div>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Section 1: Service Details */}
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-4 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs">1</span>
                      Service Configuration
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <SelectField label="Contract Type" name="Contract" value={formData.Contract} onChange={handleChange} options={["Month-to-Month", "One Year", "Two Year"]} />
                      <SelectField label="Internet Type" name="Internet.Type" value={formData["Internet.Type"]} onChange={handleChange} options={["DSL", "Fiber Optic", "No internet service"]} />
                      <SelectField label="Online Security" name="Online.Security" value={formData["Online.Security"]} onChange={handleChange} options={["No", "Yes", "No internet service"]} />
                      <SelectField label="Online Backup" name="Online.Backup" value={formData["Online.Backup"]} onChange={handleChange} options={["No", "Yes", "No internet service"]} />
                      <SelectField label="Tech Support" name="Premium.Tech.Support" value={formData["Premium.Tech.Support"]} onChange={handleChange} options={["No", "Yes", "No internet service"]} />
                      <SelectField label="Internet Service" name="Internet.Service" value={formData["Internet.Service"]} onChange={handleChange} options={["No", "Yes"]} />
                      <SelectField label="Phone Service" name="Phone.Service" value={formData["Phone.Service"]} onChange={handleChange} options={["No", "Yes"]} />
                    </div>
                  </div>

                  {/* Section 2: Customer Profile */}
                  <div className="pt-4 border-t border-slate-100">
                    <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-4 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs">2</span>
                      Customer Profile
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <SelectField label="Marital Status" name="Married" value={formData.Married} onChange={handleChange} options={["No", "Yes"]} />
                      <SelectField label="Current Offer" name="Offer" value={formData.Offer} onChange={handleChange} options={["Offer A", "Offer B", "Offer C", "Offer D", "Offer E"]} />
                      <SelectField label="Payment Method" name="Payment.Method" value={formData["Payment.Method"]} onChange={handleChange} options={["Electronic Check", "Mailed Check", "Bank Transfer", "Credit Card"]} />
                      <NumberField label="Age" name="Age" value={formData.Age} onChange={handleChange} />
                      <NumberField label="Referrals" name="Number.of.Referrals" value={formData["Number.of.Referrals"]} onChange={handleChange} />
                      <NumberField label="Dependents" name="Number.of.Dependents" value={formData["Number.of.Dependents"]} onChange={handleChange} />
                      <NumberField label="Tenure (Months)" name="Tenure.in.Months" value={formData["Tenure.in.Months"]} onChange={handleChange} />
                    </div>
                  </div>

                  {/* Section 3: Billing Metrics */}
                  <div className="pt-4 border-t border-slate-100">
                    <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-4 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs">3</span>
                      Financial Metrics
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                       <NumberField label="Monthly Charge" name="Monthly.Charge" value={formData["Monthly.Charge"]} onChange={handleChange} step="0.01" prefix="$" />
                       <NumberField label="Total Charges" name="Total.Charges" value={formData["Total.Charges"]} onChange={handleChange} step="0.01" prefix="$" />
                       <NumberField label="Total Long Dist." name="Total.Long.Distance.Charges" value={formData["Total.Long.Distance.Charges"]} onChange={handleChange} step="0.01" prefix="$" />
                       <NumberField label="Total Extra Data" name="Total.Extra.Data.Charges" value={formData["Total.Extra.Data.Charges"]} onChange={handleChange} step="0.01" prefix="$" />
                       <NumberField label="Avg Long Dist." name="Avg.Monthly.Long.Distance.Charges" value={formData["Avg.Monthly.Long.Distance.Charges"]} onChange={handleChange} step="0.01" prefix="$" />
                       <NumberField label="Avg GB Download" name="Avg.Monthly.GB.Download" value={formData["Avg.Monthly.GB.Download"]} onChange={handleChange} suffix="GB" />
                    </div>
                  </div>

                  <div className="pt-6 flex items-center justify-end gap-4">
                    <button
                      type="button"
                      className="px-6 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
                      onClick={() => setFormData(initialFormData)}
                    >
                      Reset Form
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {loading ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                          Processing...
                        </>
                      ) : (
                        "Run Prediction"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Components

interface SelectFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
}

function SelectField({ label, name, value, onChange, options }: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="relative">
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block p-2.5 pr-8 transition-shadow"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>
    </div>
  );
}

interface NumberFieldProps {
  label: string;
  name: string;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  step?: string;
  prefix?: string;
  suffix?: string;
}

function NumberField({ label, name, value, onChange, step = "1", prefix, suffix }: NumberFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="relative">
        {prefix && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-slate-400 text-sm">{prefix}</span>
          </div>
        )}
        <input
          type="number"
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          step={step}
          min="0"
          className={`bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 transition-shadow ${prefix ? "pl-7" : ""} ${suffix ? "pr-12" : ""}`}
        />
        {suffix && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="text-slate-400 text-xs uppercase">{suffix}</span>
          </div>
        )}
      </div>
    </div>
  );
}
