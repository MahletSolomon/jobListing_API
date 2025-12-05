import React from "react";
import JobCard from "@/components/jobCard";
import { Opportunity } from "@/types/type";
import { normalizeOpportunity } from "@/utils/normalizeOpportunity";

const API_BASE_URL = "https://akil-backend.onrender.com";

const extractOpportunities = (payload: any): any[] => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  if (Array.isArray(payload?.data?.data)) {
    return payload.data.data;
  }

  if (Array.isArray(payload?.results)) {
    return payload.results;
  }

  return [];
};

async function getOpportunities(): Promise<Opportunity[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/opportunities/search`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.status}`);
    }
    const payload = await response.json();
    const rawList = extractOpportunities(payload);
    return rawList.map((entry: any) => normalizeOpportunity(entry));
  } catch (error) {
    console.error("Error fetching opportunities:", error);
    return [];
  }
}

export default async function JobListPage() {
  const opportunities = await getOpportunities();

  if (opportunities.length === 0) {
    return (
      <main className="min-h-screen bg-slate-50 font-sans p-4 md:p-8">
        <div className="max-w-5xl mx-auto py-20 text-center text-gray-500">
          <h2 className="text-xl font-semibold">
            No job opportunities found or API failed to respond.
          </h2>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 font-sans p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">
          Featured Opportunities
        </h1>

        <div className="space-y-6">
          {opportunities.map((opportunity) => (
            <JobCard
              key={opportunity.id}
              job={opportunity}
              isSelected={false}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
