import { Candidate } from "./types";

export const candidates: Candidate[] = [
  { id:"1", code:"TF-1001", firstName:"أحمد", city:"الرياض", jobTitle:"مهندس برمجيات", workType:"دوام كامل", gender:"ذكر", experienceYears:5, degree:"بكالوريوس حاسبات", expectedSalary:15000, skills:["React","Next.js","TypeScript","Node.js","PostgreSQL"], languages:["العربية","الإنجليزية"], email:"ahmed@example.com", phone:"+966500000001", status:"متاح", updatedAt:"2026-08-01" },
  { id:"2", code:"TF-1002", firstName:"سارة", city:"جدة", jobTitle:"مصممة UX/UI", workType:"عن بعد", gender:"أنثى", experienceYears:4, degree:"بكالوريوس تصميم", expectedSalary:12000, skills:["Figma","UX Research","Design Systems","Prototyping"], languages:["العربية","الإنجليزية"], email:"sara@example.com", phone:"+966500000002", status:"متاح", updatedAt:"2026-07-29" },
  { id:"3", code:"TF-1003", firstName:"خالد", city:"الرياض", jobTitle:"محلل بيانات", workType:"دوام كامل", gender:"ذكر", experienceYears:6, degree:"ماجستير علوم بيانات", expectedSalary:18000, skills:["Python","SQL","Power BI","Machine Learning","Excel"], languages:["العربية","الإنجليزية"], email:"khaled@example.com", phone:"+966500000003", status:"متاح", updatedAt:"2026-08-03" },
  { id:"4", code:"TF-1004", firstName:"نور", city:"الدمام", jobTitle:"أخصائية موارد بشرية", workType:"دوام كامل", gender:"أنثى", experienceYears:7, degree:"بكالوريوس إدارة أعمال", expectedSalary:14000, skills:["Recruitment","HR Operations","ATS","Onboarding","Excel"], languages:["العربية","الإنجليزية"], email:"nour@example.com", phone:"+966500000004", status:"قيد المراجعة", updatedAt:"2026-07-25" },
  { id:"5", code:"TF-1005", firstName:"محمد", city:"الرياض", jobTitle:"مهندس ذكاء اصطناعي", workType:"عن بعد", gender:"ذكر", experienceYears:3, degree:"بكالوريوس هندسة", expectedSalary:17000, skills:["Python","PyTorch","NLP","FastAPI","Docker"], languages:["العربية","الإنجليزية"], email:"mohamed@example.com", phone:"+966500000005", status:"متاح", updatedAt:"2026-08-04" },
  { id:"6", code:"TF-1006", firstName:"ريم", city:"جدة", jobTitle:"مسوقة رقمية", workType:"دوام جزئي", gender:"أنثى", experienceYears:5, degree:"بكالوريوس تسويق", expectedSalary:9000, skills:["Google Ads","Meta Ads","SEO","Content Strategy","Analytics"], languages:["العربية","الإنجليزية"], email:"reem@example.com", phone:"+966500000006", status:"متاح", updatedAt:"2026-08-02" }
];

export const jobs = ["مهندس برمجيات","مصممة UX/UI","محلل بيانات","أخصائية موارد بشرية","مهندس ذكاء اصطناعي","مسوقة رقمية"];
export const cities = ["الرياض","جدة","الدمام","الخبر","مكة","المدينة","عن بعد"];
