import { Opportunity } from "@/types/type";

const toArray = (value: unknown): string[] => {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value
      .map((entry) => `${entry}`.trim())
      .filter(Boolean);
  }

  return `${value}`
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
};

export const formatDate = (value?: string | null): string => {
  if (!value) {
    return "TBD";
  }

  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) {
    return value;
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export const normalizeOpportunity = (raw: any): Opportunity => {
  const categories = Array.isArray(raw?.categories)
    ? raw.categories
    : toArray(raw?.categories);

  const requiredSkills = Array.isArray(raw?.requiredSkills)
    ? raw.requiredSkills
    : toArray(raw?.requiredSkills);

  const location = Array.isArray(raw?.location)
    ? raw.location
    : toArray(raw?.location);

  const rawQuestions = raw?.questions;
  const questions =
    rawQuestions === null || rawQuestions === undefined
      ? null
      : Array.isArray(rawQuestions)
        ? rawQuestions.map((entry: any) => `${entry}`.trim()).filter(Boolean)
        : toArray(rawQuestions);

  return {
    id: raw?.id ?? raw?._id ?? "",
    title: raw?.title ?? "",
    description: raw?.description ?? "",
    responsibilities: toArray(raw?.responsibilities),
    requirements: toArray(raw?.requirements),
    idealCandidate: toArray(raw?.idealCandidate),
    categories,
    opType: raw?.opType ?? raw?.engagementType ?? "unspecified",
    status: raw?.status ?? "open",
    startDate: raw?.startDate ?? "",
    endDate: raw?.endDate ?? "",
    deadline: raw?.deadline ?? "",
    datePosted: raw?.datePosted ?? raw?.createdAt ?? "",
    location,
    requiredSkills,
    whenAndWhere:
      raw?.whenAndWhere ?? raw?.whenWhere ?? location.join(", ") ?? "",
    createdBy: raw?.createdBy ?? "",
    orgID: raw?.orgID ?? "",
    orgName: raw?.orgName ?? raw?.company ?? "",
    logoUrl: raw?.logoUrl ?? raw?.image ?? "/images/job1.png",
    applicantsCount: raw?.applicantsCount ?? 0,
    viewsCount: raw?.viewsCount ?? 0,
    isBookmarked: raw?.isBookmarked ?? false,
    isRolling: Boolean(raw?.isRolling),
    orgPrimaryPhone: raw?.orgPrimaryPhone ?? "",
    orgEmail: raw?.orgEmail ?? "",
    perksAndBenefits: toArray(raw?.perksAndBenefits),
    questions,
    isPaid: Boolean(raw?.isPaid),
    averageRating: raw?.average_rating ?? 0,
    totalReviews: raw?.total_reviews ?? 0,
    engagementType: raw?.engagementType ?? "",
    paymentOption: {
      currency: raw?.paymentOption?.currency ?? "",
      paymentType: raw?.paymentOption?.paymentType ?? "",
    },
  };
};
