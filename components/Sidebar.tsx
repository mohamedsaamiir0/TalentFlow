"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const client=[["/dashboard","لوحة التحكم","▦"],["/search","البحث عن مرشحين","⌕"],["/requests","طلباتي","▤"],["/notifications","الإشعارات","●"],["/pricing","الباقات","◈"]] as const;
const admin=[["/admin","لوحة الإدارة","▦"],["/admin/candidates","إدارة المرشحين","♙"],["/admin/clients","إدارة العملاء","♟"],["/admin/cv-analysis","تحليل السيرة الذاتية","✦"],["/admin/reports","التقارير","▥"],["/admin/settings","الإعدادات","⚙"]] as const;
export default function Sidebar({role="client"}:{role?:"client"|"admin"}){const path=usePathname();const items=role==="admin"?admin:client;return <aside className="sidebar"><div className="brand">Talent<span>Flow</span></div><div className="role">{role==="admin"?"لوحة الإدارة":"حساب الشركة"}</div><nav>{items.map(([href,label,icon])=><Link key={href} href={href} className={path===href?"active":""}><b>{icon}</b><span>{label}</span></Link>)}</nav><Link href="/login" className="logout">↪ تسجيل الخروج</Link></aside>}
