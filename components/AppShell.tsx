import Sidebar from "./Sidebar";
export default function AppShell({children,role="client"}:{children:React.ReactNode;role?:"client"|"admin"}){return <div className="app-shell"><Sidebar role={role}/><main className="main-content">{children}</main></div>}
