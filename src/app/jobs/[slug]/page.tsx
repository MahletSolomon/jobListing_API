import { notFound } from "next/navigation";
import JobDetail from "@/components/jobDetail";
import { Opportunity } from "@/types/type";
import { normalizeOpportunity } from "@/utils/normalizeOpportunity";

const API_BASE_URL = "https://akil-backend.onrender.com";

interface JobDetailPageProps {
  params: { slug: string };
}

async function getOpportunityById(id: string): Promise<Opportunity | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/opportunities/${id}`, {
      next: { revalidate: 60 },
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Failed to fetch opportunity: ${response.status}`);
    }

    const payload = await response.json();
    return normalizeOpportunity(payload);
  } catch (error) {
    console.error("Error fetching single opportunity:", error);
    return null;
  }
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { slug } = await params;
    const job = await getOpportunityById(slug);
    console.log("Fetched job:", job);


  if (!job) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 font-sans p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">{job.title}</h1>
        <JobDetail job={job} />
      </div>
    </main>
  );
}
