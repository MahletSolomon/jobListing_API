import React from "react";
import { Opportunity } from "@/types/type";
import {
  CheckCircleIcon,
  MapPinIcon,
  CalendarIcon,
  FireIcon,
  PlusCircleIcon,
} from "./Icons";
import { formatDate } from "@/utils/normalizeOpportunity";

interface JobDetailProps {
  job: Opportunity | null;
}

const InfoRow = ({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value?: string;
}) => (
  <div className="flex items-start gap-3">
    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
      <Icon className="!w-4 !h-4 !text-blue-500 !mr-0" />
    </div>
    <div>
      <p className="text-xs text-gray-400 font-medium">{label}</p>
      <p className="text-sm font-semibold text-slate-800">{value || "—"}</p>
    </div>
  </div>
);
  
const JobDetail: React.FC<JobDetailProps> = ({ job }) => {
  if (!job)
    return (
      <div className="text-center text-gray-400 py-20">
        Select a job to view details
      </div>
    );

  const hasResponsibilities = job.responsibilities.length > 0;
  const hasRequirements = job.requirements.length > 0;
  const hasIdealCandidate = job.idealCandidate.length > 0;
  const categories = job.categories.length ? job.categories : [job.opType].filter(Boolean);
  const primaryLocation = job.location.filter(Boolean).join(", ");
  const locationDisplay = primaryLocation || job.whenAndWhere || "";
  const perks = job.perksAndBenefits;
  const questions = job.questions ?? [];
  const hasPerks = perks.length > 0;
  const hasQuestions = questions.length > 0;
  const formattedOpType = job.opType
    ? job.opType.replace(/([A-Z])/g, " $1").trim()
    : "";
  const summaryBadges = [
    formattedOpType,
    job.engagementType,
    job.status,
    job.isPaid ? "Paid" : "Volunteer",
    job.isRolling ? "Rolling" : "",
  ].filter(Boolean) as string[];
  const paymentDisplay = job.isPaid
    ? [
        job.paymentOption.paymentType || "Paid role",
        job.paymentOption.currency?.toUpperCase(),
      ]
        .filter(Boolean)
        .join(" • ")
    : "Volunteer / Unpaid";
  const ratingDisplay = job.totalReviews
    ? `${job.averageRating.toFixed(1)} (${job.totalReviews} reviews)`
    : "No reviews yet";
  const stats = [
    { label: "Applicants", value: job.applicantsCount.toString() },
    { label: "Views", value: job.viewsCount.toString() },
    { label: "Rating", value: ratingDisplay },
    { label: "Payment", value: paymentDisplay },
  ].filter((stat) => stat.value && stat.value.length);
  const detailRows = [
    { label: "Opportunity ID", value: job.id },
    { label: "Organizer", value: job.orgName || job.createdBy },
    { label: "Engagement Type", value: job.engagementType || formattedOpType },
    { label: "Status", value: job.status || "—" },
    { label: "Rolling Applications", value: job.isRolling ? "Yes" : "No" },
    { label: "Bookmarked", value: job.isBookmarked ? "Yes" : "No" },
  ].filter((item) => item.value && item.value.length);
  const contactItems = [
    job.orgEmail && {
      label: "Email",
      value: job.orgEmail,
      href: `mailto:${job.orgEmail}`,
    },
    job.orgPrimaryPhone && {
      label: "Phone",
      value: job.orgPrimaryPhone,
      href: `tel:${job.orgPrimaryPhone}`,
    },
  ].filter(Boolean) as { label: string; value: string; href: string }[];

  return (
    <div className="bg-white rounded-[24px] p-8 border border-gray-100 shadow-lg">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Description
            </h2>
            <p className="text-slate-600 leading-relaxed text-base">
              {job.description || "No description available."}
            </p>
            {summaryBadges.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {summaryBadges.map((badge) => (
                  <span
                    key={badge}
                    className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-semibold tracking-wide uppercase"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}
          </section>

          {hasResponsibilities && (
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Responsibilities
              </h2>
              <ul className="space-y-3">
                {job.responsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start text-base">
                    <CheckCircleIcon />
                    <span className="text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {hasRequirements && (
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Requirements
              </h2>
              <ul className="space-y-3">
                {job.requirements.map((item, idx) => (
                  <li key={idx} className="flex items-start text-base">
                    <CheckCircleIcon />
                    <span className="text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {hasIdealCandidate && (
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Ideal Candidate
              </h2>
              <ul className="space-y-4">
                {job.idealCandidate.map((trait, idx) => (
                  <li key={idx} className="text-base text-slate-600">
                    {trait}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              When & Where
            </h2>
            <div className="flex items-center gap-2">
              <MapPinIcon className="!text-blue-500 !w-5 !h-5 !mr-0" />
              <span className="text-slate-600 text-base">
                {job.whenAndWhere || locationDisplay || "Details coming soon"}
              </span>
            </div>
          </section>

          {hasPerks && (
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Perks & Benefits
              </h2>
              <ul className="space-y-2">
                {perks.map((perk, idx) => (
                  <li key={idx} className="text-slate-600 text-base">
                    {perk}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {hasQuestions && (
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Application Questions
              </h2>
              <ul className="space-y-2">
                {questions.map((question, idx) => (
                  <li key={idx} className="text-slate-600 text-base">
                    {question}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="space-y-8 lg:col-span-1">
          <div className="pb-6">
            <h3 className="text-xl font-bold text-slate-900 mb-6">About</h3>
            <div className="space-y-5">
              <InfoRow
                icon={PlusCircleIcon}
                label="Posted On"
                value={formatDate(job.datePosted)}
              />
              <InfoRow
                icon={FireIcon}
                label="Deadline"
                value={formatDate(job.deadline)}
              />
              <InfoRow
                icon={MapPinIcon}
                label="Location"
                value={locationDisplay || "TBD"}
              />
              <InfoRow
                icon={CalendarIcon}
                label="Start Date"
                value={formatDate(job.startDate)}
              />
              <InfoRow
                icon={CalendarIcon}
                label="End Date"
                value={formatDate(job.endDate)}
              />
            </div>
          </div>

          {stats.length > 0 && (
            <div className="pb-6">
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                Key Stats
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-gray-200 bg-slate-50 p-4"
                  >
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      {stat.label}
                    </p>
                    <p className="text-lg font-semibold text-slate-900">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {detailRows.length > 0 && (
            <div className="pb-6">
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                Opportunity Details
              </h3>
              <div className="space-y-3 text-sm text-slate-600">
                {detailRows.map((detail) => (
                  <div key={detail.label} className="flex justify-between gap-4">
                    <span className="font-medium text-slate-500">
                      {detail.label}
                    </span>
                    <span className="text-slate-900 text-right">
                      {detail.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pb-6">
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1 bg-amber-50 text-amber-600 rounded-lg text-sm font-medium border border-amber-200"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Required Skills
            </h3>
            {job.requiredSkills.length ? (
              <div className="flex flex-wrap gap-2">
                {job.requiredSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-white border border-gray-300 text-slate-600 text-sm font-medium rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">No specific skills listed.</p>
            )}
          </div>

          {contactItems.length > 0 && (
            <div className="pb-6">
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                Contact
              </h3>
              <div className="space-y-2 text-sm text-slate-600">
                {contactItems.map((item) => (
                  <div key={item.label}>
                    <span className="font-semibold text-slate-800">
                      {item.label}:
                    </span>{" "}
                    <a
                      href={item.href}
                      className="text-blue-600 hover:underline break-all"
                    >
                      {item.value}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
