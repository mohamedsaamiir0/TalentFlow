import { Candidate, MatchResult, SearchCriteria } from "./types";

const normalize = (v:string) => v.trim().toLowerCase();
export function calculateMatch(candidate: Candidate, c: SearchCriteria): MatchResult {
  let score = 0;
  const reasons:string[]=[];
  const gaps:string[]=[];
  const weights = { title:25, skills:25, exp:15, city:10, degree:10, salary:10, work:5 };

  if (!c.jobTitle || normalize(candidate.jobTitle).includes(normalize(c.jobTitle)) || normalize(c.jobTitle).includes(normalize(candidate.jobTitle))) { score += weights.title; reasons.push("المسمى الوظيفي مناسب"); } else gaps.push("اختلاف المسمى الوظيفي");
  const requested = c.skills.map(normalize).filter(Boolean);
  const owned = candidate.skills.map(normalize);
  const matched = requested.filter(s => owned.some(o => o.includes(s) || s.includes(o)));
  const skillRatio = requested.length ? matched.length/requested.length : 1;
  score += weights.skills * skillRatio;
  if (matched.length) reasons.push(`تطابق ${matched.length} من المهارات المطلوبة`);
  if (requested.length && matched.length < requested.length) gaps.push("بعض المهارات المطلوبة غير متوفرة");

  if (candidate.experienceYears >= Number(c.experienceYears||0)) { score += weights.exp; reasons.push("سنوات الخبرة مستوفاة"); } else { score += weights.exp * Math.max(0,candidate.experienceYears/Math.max(1,c.experienceYears)); gaps.push("سنوات الخبرة أقل من المطلوب"); }
  if (!c.city || c.city === "الكل" || candidate.city === c.city || candidate.workType === "عن بعد") { score += weights.city; reasons.push("الموقع مناسب"); } else gaps.push("المدينة مختلفة");
  if (!c.degree || normalize(candidate.degree).includes(normalize(c.degree)) || normalize(c.degree).includes(normalize(candidate.degree))) { score += weights.degree; reasons.push("المؤهل مناسب"); } else gaps.push("المؤهل مختلف");
  if (!c.maxSalary || candidate.expectedSalary <= Number(c.maxSalary)) { score += weights.salary; reasons.push("الراتب داخل النطاق"); } else gaps.push("الراتب أعلى من المحدد");
  if (!c.workType || c.workType === "الكل" || candidate.workType === c.workType) { score += weights.work; reasons.push("نوع العمل مناسب"); } else gaps.push("نوع العمل مختلف");
  if (c.gender && c.gender !== "الكل" && candidate.gender !== c.gender) score = Math.max(0, score-5);
  return {...candidate, score:Math.round(score), reasons, gaps};
}
