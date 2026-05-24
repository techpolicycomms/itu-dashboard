import { useState, useMemo } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

const ALL = [{"id":"GOV-001","pillar":"Governance","name":"Accountability framework & delegation of authority","status":"In Progress","pct":25,"grade":"C","score":55.6,"kpis":true,"kpiCount":1,"risks":false,"drift":false,"owner":"SGO","transferred":false,"newOwner":"","gap":"Timeline"},{"id":"GOV-002","pillar":"Governance","name":"Audit and oversight","status":"Completed","pct":null,"grade":"B","score":66.7,"kpis":true,"kpiCount":3,"risks":false,"drift":true,"owner":"OU","transferred":false,"newOwner":"","gap":"Budget"},{"id":"GOV-003","pillar":"Governance","name":"Risk management and compliance","status":"In Progress","pct":null,"grade":"B","score":77.8,"kpis":false,"kpiCount":0,"risks":true,"drift":true,"owner":"ISD","transferred":false,"newOwner":"","gap":"KPIs"},{"id":"GOV-004","pillar":"Governance","name":"Strategic prioritization & financial alignment","status":"In Progress","pct":null,"grade":"D","score":22.2,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"FRMD","transferred":false,"newOwner":"","gap":"Actions"},{"id":"GOV-005","pillar":"Governance","name":"Corporate governance decision-making","status":"In Progress","pct":null,"grade":"D","score":33.3,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"A&F","transferred":false,"newOwner":"","gap":"Actions"},{"id":"GOV-006","pillar":"Governance","name":"Results-based framework","status":"In Progress","pct":null,"grade":"D","score":22.2,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"A&F","transferred":false,"newOwner":"","gap":"Actions"},{"id":"GOV-007","pillar":"Governance","name":"Internal control framework","status":"Transferred Out","pct":null,"grade":"C","score":44.4,"kpis":false,"kpiCount":0,"risks":true,"drift":true,"owner":"ISD","transferred":true,"newOwner":"ISD","gap":"Deliverables"},{"id":"SPT-001","pillar":"Systems, processes & tools","name":"AI implementation","status":"Transferred Out","pct":25,"grade":"B","score":77.8,"kpis":true,"kpiCount":4,"risks":true,"drift":true,"owner":"ISD","transferred":true,"newOwner":"ISD","gap":"Timeline"},{"id":"SPT-002","pillar":"Systems, processes & tools","name":"Information & Data governance","status":"Transferred Out","pct":null,"grade":"B","score":66.7,"kpis":true,"kpiCount":1,"risks":false,"drift":true,"owner":"ISD","transferred":true,"newOwner":"ISD","gap":"Timeline"},{"id":"SPT-003","pillar":"Systems, processes & tools","name":"Document management","status":"Transferred Out","pct":null,"grade":"B","score":66.7,"kpis":true,"kpiCount":2,"risks":false,"drift":true,"owner":"ISD","transferred":true,"newOwner":"ISD","gap":"Timeline"},{"id":"SPT-004","pillar":"Systems, processes & tools","name":"Target operating model","status":"In Progress","pct":null,"grade":"D","score":22.2,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"A&F","transferred":false,"newOwner":"","gap":"Actions"},{"id":"SPT-005","pillar":"Systems, processes & tools","name":"Lean & continuous process improvement","status":"Transferred Out","pct":null,"grade":"C","score":44.4,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"ISD","transferred":true,"newOwner":"ISD","gap":"KPIs"},{"id":"SPT-006","pillar":"Systems, processes & tools","name":"Enterprise architecture","status":"Transferred Out","pct":null,"grade":"C","score":55.6,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"ISD","transferred":true,"newOwner":"ISD","gap":"KPIs"},{"id":"SPT-007","pillar":"Systems, processes & tools","name":"Data strategy and management","status":"Transferred Out","pct":null,"grade":"C","score":55.6,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"ISD","transferred":true,"newOwner":"ISD","gap":"KPIs"},{"id":"SPT-008","pillar":"Systems, processes & tools","name":"Technology platform review","status":"Transferred Out","pct":null,"grade":"C","score":55.6,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"ISD","transferred":true,"newOwner":"ISD","gap":"KPIs"},{"id":"SPT-009","pillar":"Systems, processes & tools","name":"IT service delivery model","status":"Transferred Out","pct":null,"grade":"B","score":66.7,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"ISD","transferred":true,"newOwner":"ISD","gap":"KPIs"},{"id":"PPC-001","pillar":"People & culture","name":"Leadership Culture","status":"In Progress","pct":100,"grade":"A","score":88.9,"kpis":true,"kpiCount":4,"risks":true,"drift":false,"owner":"HRMD","transferred":false,"newOwner":"","gap":"Baseline"},{"id":"PPC-002","pillar":"People & culture","name":"Recruitment","status":"In Progress","pct":25,"grade":"B","score":66.7,"kpis":true,"kpiCount":2,"risks":false,"drift":false,"owner":"HRMD","transferred":false,"newOwner":"","gap":"Budget"},{"id":"PPC-003","pillar":"People & culture","name":"Performance Management","status":"In Progress","pct":75,"grade":"B","score":77.8,"kpis":true,"kpiCount":3,"risks":false,"drift":false,"owner":"HRMD","transferred":false,"newOwner":"","gap":"Risk Assessment"},{"id":"PPC-004","pillar":"People & culture","name":"Mobility","status":"Not Started","pct":0,"grade":"C","score":55.6,"kpis":true,"kpiCount":1,"risks":false,"drift":true,"owner":"HRMD","transferred":false,"newOwner":"","gap":"Timeline"},{"id":"PPC-005","pillar":"People & culture","name":"Staff engagement","status":"In Progress","pct":50,"grade":"B","score":66.7,"kpis":false,"kpiCount":0,"risks":false,"drift":false,"owner":"HRMD","transferred":false,"newOwner":"","gap":"KPIs"},{"id":"PPC-006","pillar":"People & culture","name":"Skills & talent development","status":"In Progress","pct":25,"grade":"C","score":44.4,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"HRMD","transferred":false,"newOwner":"","gap":"KPIs"},{"id":"PPC-007","pillar":"People & culture","name":"HR service delivery model","status":"Transferred Out","pct":null,"grade":"C","score":55.6,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"HRMD","transferred":true,"newOwner":"HRMD","gap":"KPIs"},{"id":"PPC-008","pillar":"People & culture","name":"Staff administration","status":"Transferred Out","pct":null,"grade":"C","score":55.6,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"HRMD","transferred":true,"newOwner":"HRMD","gap":"KPIs"},{"id":"PPC-009","pillar":"People & culture","name":"Payroll","status":"Transferred Out","pct":null,"grade":"C","score":44.4,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"HRMD","transferred":true,"newOwner":"HRMD","gap":"KPIs"},{"id":"PPC-010","pillar":"People & culture","name":"Succession Planning","status":"Not Started","pct":25,"grade":"B","score":66.7,"kpis":false,"kpiCount":0,"risks":false,"drift":false,"owner":"HRMD","transferred":false,"newOwner":"","gap":"KPIs"},{"id":"PPC-011","pillar":"People & culture","name":"Gender parity","status":"In Progress","pct":25,"grade":"C","score":55.6,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"SGO/GYO","transferred":false,"newOwner":"","gap":"KPIs"},{"id":"PPC-012","pillar":"People & culture","name":"ERP System (HR)","status":"Transferred Out","pct":null,"grade":"C","score":55.6,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"ISD","transferred":true,"newOwner":"ISD","gap":"KPIs"},{"id":"RES-001","pillar":"Resource optimization","name":"Travel & Expense Management","status":"Transferred Out","pct":25,"grade":"B","score":77.8,"kpis":true,"kpiCount":4,"risks":true,"drift":true,"owner":"FRMD/ISD","transferred":true,"newOwner":"FRMD/ISD","gap":"Timeline"},{"id":"RES-002","pillar":"Resource optimization","name":"Extrabudgetary Fund Management","status":"Completed","pct":null,"grade":"C","score":55.6,"kpis":true,"kpiCount":2,"risks":false,"drift":true,"owner":"FRMD","transferred":false,"newOwner":"","gap":"Deliverables"},{"id":"RES-003","pillar":"Resource optimization","name":"Budget allocation management","status":"Completed","pct":null,"grade":"B","score":66.7,"kpis":true,"kpiCount":2,"risks":false,"drift":false,"owner":"FRMD","transferred":false,"newOwner":"","gap":"Deliverables"},{"id":"RES-004","pillar":"Resource optimization","name":"Financial regulation and rules","status":"Completed","pct":null,"grade":"C","score":44.4,"kpis":true,"kpiCount":2,"risks":false,"drift":false,"owner":"FRMD","transferred":false,"newOwner":"","gap":"Deliverables"},{"id":"RES-005","pillar":"Resource optimization","name":"Treasury management","status":"Completed","pct":null,"grade":"B","score":66.7,"kpis":true,"kpiCount":2,"risks":true,"drift":false,"owner":"FRMD","transferred":false,"newOwner":"","gap":"Deliverables"},{"id":"RES-006","pillar":"Resource optimization","name":"Planning and budgeting","status":"Not Started","pct":null,"grade":"D","score":22.2,"kpis":false,"kpiCount":0,"risks":false,"drift":false,"owner":"A&F","transferred":false,"newOwner":"","gap":"Actions"},{"id":"RES-007","pillar":"Resource optimization","name":"Procurement & contracts management","status":"Not Started","pct":0,"grade":"C","score":55.6,"kpis":false,"kpiCount":0,"risks":false,"drift":false,"owner":"FRMD/PROC","transferred":false,"newOwner":"","gap":"KPIs"},{"id":"RES-008","pillar":"Resource optimization","name":"Financial Accounting & Reporting","status":"In Progress","pct":null,"grade":"D","score":22.2,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"FRMD","transferred":false,"newOwner":"","gap":"Actions"},{"id":"RES-009","pillar":"Resource optimization","name":"ERP System (Finance)","status":"Transferred Out","pct":null,"grade":"C","score":55.6,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"FRMD/ISD","transferred":true,"newOwner":"FRMD/ISD","gap":"KPIs"},{"id":"MEM-001","pillar":"Members & partners","name":"Engagement with UN / digital ecosystem","status":"Transferred Out","pct":null,"grade":"C","score":55.6,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"SPM/ISD","transferred":true,"newOwner":"SPM/ISD","gap":"KPIs"},{"id":"MEM-002","pillar":"Members & partners","name":"Website & digital engagement platform","status":"Transferred Out","pct":50,"grade":"B","score":66.7,"kpis":true,"kpiCount":1,"risks":false,"drift":true,"owner":"SPM/ISD","transferred":true,"newOwner":"SPM/ISD","gap":"Timeline"},{"id":"MEM-003","pillar":"Members & partners","name":"Resource mobilization","status":"In Progress","pct":50,"grade":"C","score":55.6,"kpis":false,"kpiCount":0,"risks":false,"drift":false,"owner":"SPM","transferred":false,"newOwner":"","gap":"KPIs"},{"id":"MEM-004","pillar":"Members & partners","name":"Conference & event management","status":"Transferred Out","pct":50,"grade":"C","score":55.6,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"ISD/C&P","transferred":true,"newOwner":"ISD/C&P","gap":"KPIs"},{"id":"MEM-005","pillar":"Members & partners","name":"Communications and Media","status":"In Progress","pct":25,"grade":"C","score":55.6,"kpis":true,"kpiCount":5,"risks":false,"drift":false,"owner":"SPM/ISD","transferred":false,"newOwner":"","gap":"Timeline"},{"id":"MEM-006","pillar":"Members & partners","name":"CRM System","status":"Transferred Out","pct":null,"grade":"B","score":66.7,"kpis":true,"kpiCount":3,"risks":false,"drift":true,"owner":"ISD/C&P","transferred":true,"newOwner":"ISD/C&P","gap":"Timeline"},{"id":"MEM-007","pillar":"Members & partners","name":"Service delivery model","status":"Not Started","pct":null,"grade":"C","score":55.6,"kpis":false,"kpiCount":0,"risks":false,"drift":false,"owner":"A&F/ISD","transferred":false,"newOwner":"","gap":"KPIs"},{"id":"MEM-008","pillar":"Members & partners","name":"Member engagement","status":"Transferred Out","pct":null,"grade":"C","score":44.4,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"SPM/ISD","transferred":true,"newOwner":"SPM/ISD","gap":"Deliverables"},{"id":"MEM-009","pillar":"Members & partners","name":"Modern products and services","status":"Transferred Out","pct":null,"grade":"C","score":44.4,"kpis":false,"kpiCount":0,"risks":false,"drift":true,"owner":"A&F/ISD","transferred":true,"newOwner":"A&F/ISD","gap":"KPIs"}];

const PC = {"Governance":"#1B4F72","Systems, processes & tools":"#148F77","People & culture":"#7D3C98","Resource optimization":"#B9770E","Members & partners":"#C0392B"};
const SC = {"Completed":"#27AE60","In Progress":"#F39C12","Transferred Out":"#7F8C8D","Not Started":"#95A5A6","Blocked":"#E74C3C"};
const GC = {A:"#27AE60",B:"#2ECC71",C:"#F1C40F",D:"#E74C3C"};

const KPI = ({label,value,sub,color="#009CD5"}) => (<div style={{background:"rgba(255,255,255,0.04)",borderRadius:12,padding:"16px 18px",borderLeft:`4px solid ${color}`,minWidth:130}}><div style={{fontSize:10,color:"#8899AA",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:5}}>{label}</div><div style={{fontSize:28,fontWeight:700,color,lineHeight:1}}>{value}</div>{sub && <div style={{fontSize:11,color:"#667788",marginTop:4}}>{sub}</div>}</div>);
const Bdg = ({text,color}) => (<span style={{background:color+"22",color,padding:"2px 9px",borderRadius:20,fontSize:10,fontWeight:600,whiteSpace:"nowrap"}}>{text}</span>);

const TABS = ["Overview","Active Program","Transferred Out","Full Table","Quality Gaps"];

export default function TransformationDashboard() {
  const [tab,setTab] = useState(0);
  const [pf,setPf] = useState("All");
  const [sf,setSf] = useState("All");
  const [scope,setScope] = useState("All");

  const active = ALL.filter(m => !m.transferred);
  const transferred = ALL.filter(m => m.transferred);
  const pillars = [...new Set(ALL.map(m => m.pillar))];

  const filtered = useMemo(() => ALL.filter(m =>
    (pf === "All" || m.pillar === pf) &&
    (sf === "All" || m.status === sf) &&
    (scope === "All" || (scope === "Active" ? !m.transferred : m.transferred))
  ), [pf, sf, scope]);

  const asd = [{name:"In Progress",value:15},{name:"Completed",value:5},{name:"Not Started",value:5}];
  const agd = ["A","B","C","D"].map(g => ({name:`Grade ${g}`,value:active.filter(m=>m.grade===g).length,grade:g})).filter(d=>d.value>0);
  const apd = pillars.map(p => {const it=active.filter(m=>m.pillar===p);return{name:p.substring(0,16),count:it.length,completed:it.filter(m=>m.status==="Completed").length,inProgress:it.filter(m=>m.status==="In Progress").length,notStarted:it.filter(m=>m.status==="Not Started").length};}).filter(d=>d.count>0);

  const gaps = useMemo(() => {const g={};active.forEach(m=>{g[m.gap]=(g[m.gap]||0)+1;});return Object.entries(g).sort((a,b)=>b[1]-a[1]).map(([n,v])=>({name:n,value:v}));}, []);
  const noKpi = active.filter(m=>!m.kpis).length;
  const avgS = Math.round(active.reduce((s,m)=>s+m.score,0)/active.length*10)/10;

  const ownerGroups = useMemo(() => {const g={};transferred.forEach(m=>{const o=m.newOwner.replace(/\s/g,'')||'Unknown';if(!g[o])g[o]=[];g[o].push(m);});return Object.entries(g).sort((a,b)=>b[1].length-a[1].length);}, []);

  return (
    <div style={{fontFamily:"'DM Sans','Segoe UI',system-ui,sans-serif",background:"#0B1120",color:"#E0E8F0",minHeight:"100vh",padding:"24px 28px"}}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:6}}>
        <div style={{width:40,height:40,background:"linear-gradient(135deg,#009CD5,#0070A0)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:800,color:"#fff"}}>T</div>
        <div><h1 style={{margin:0,fontSize:22,fontWeight:700,color:"#F0F4F8",letterSpacing:"-0.02em"}}>ITU Transformation Dashboard</h1>
        <p style={{margin:0,fontSize:12,color:"#667788"}}>M&E Intelligence • <strong style={{color:"#27AE60"}}>25 Active</strong> + <strong style={{color:"#7F8C8D"}}>21 Transferred Out</strong> = 46 Total</p></div>
      </div>

      <div style={{display:"flex",gap:2,margin:"20px 0 24px",background:"rgba(255,255,255,0.04)",borderRadius:10,padding:3,width:"fit-content",flexWrap:"wrap"}}>
        {TABS.map((t,i) => (<button key={t} onClick={()=>setTab(i)} style={{padding:"8px 16px",borderRadius:8,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,fontFamily:"inherit",background:tab===i?"#009CD5":"transparent",color:tab===i?"#fff":"#8899AA",transition:"all 0.2s"}}>{t}{t==="Transferred Out"?` (21)`:""}</button>))}
      </div>

      {tab === 0 && (<div>
        <div style={{background:"linear-gradient(90deg,rgba(0,156,213,0.1),rgba(0,156,213,0.02))",border:"1px solid rgba(0,156,213,0.2)",borderRadius:12,padding:"14px 20px",marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div><div style={{fontSize:13,fontWeight:600,color:"#009CD5"}}>Program Scope Update</div><div style={{fontSize:12,color:"#8899AA",marginTop:3}}>21 initiatives <strong style={{color:"#7F8C8D"}}>transferred out</strong> to business owners. Dashboard focuses on <strong style={{color:"#27AE60"}}>25 active</strong> initiatives.</div></div>
          <div style={{display:"flex",gap:8}}><div style={{textAlign:"center",padding:"8px 16px",background:"rgba(39,174,96,0.1)",borderRadius:8}}><div style={{fontSize:22,fontWeight:700,color:"#27AE60"}}>25</div><div style={{fontSize:10,color:"#8899AA"}}>Active</div></div><div style={{textAlign:"center",padding:"8px 16px",background:"rgba(127,140,141,0.1)",borderRadius:8}}><div style={{fontSize:22,fontWeight:700,color:"#7F8C8D"}}>21</div><div style={{fontSize:10,color:"#8899AA"}}>Transferred</div></div></div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(140px, 1fr))",gap:10,marginBottom:24}}>
          <KPI label="Active" value={25} sub="under TT scope" /><KPI label="Completed" value={5} sub="of 25 active" color="#27AE60" /><KPI label="In Progress" value={15} color="#F39C12" /><KPI label="Not Started" value={5} color="#95A5A6" /><KPI label="Avg Score" value={`${avgS}%`} sub="completeness" color="#9B59B6" /><KPI label="Missing KPIs" value={noKpi} sub="active inits" color="#E74C3C" />
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,marginBottom:20}}>
          <div style={{background:"rgba(255,255,255,0.03)",borderRadius:14,padding:18}}>
            <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:600,color:"#B0BEC5"}}>Active Status</h3>
            <ResponsiveContainer width="100%" height={180}><PieChart><Pie data={asd} cx="50%" cy="50%" outerRadius={65} innerRadius={35} dataKey="value" stroke="none">{asd.map((e,i)=><Cell key={i} fill={SC[e.name]} />)}</Pie><Tooltip contentStyle={{background:"#1A2332",border:"none",borderRadius:8,color:"#E0E8F0",fontSize:12}} /></PieChart></ResponsiveContainer>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center"}}>{asd.map(s=>(<div key={s.name} style={{display:"flex",alignItems:"center",gap:4,fontSize:11}}><div style={{width:8,height:8,borderRadius:2,background:SC[s.name]}} /><span style={{color:"#8899AA"}}>{s.name} ({s.value})</span></div>))}</div>
          </div>
          <div style={{background:"rgba(255,255,255,0.03)",borderRadius:14,padding:18}}>
            <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:600,color:"#B0BEC5"}}>Completeness Grades</h3>
            <ResponsiveContainer width="100%" height={180}><BarChart data={agd} margin={{left:-15}}><XAxis dataKey="name" tick={{fill:"#8899AA",fontSize:11}} axisLine={false} tickLine={false} /><YAxis tick={{fill:"#667788",fontSize:10}} axisLine={false} tickLine={false} /><Tooltip contentStyle={{background:"#1A2332",border:"none",borderRadius:8,color:"#E0E8F0",fontSize:12}} /><Bar dataKey="value" radius={[6,6,0,0]}>{agd.map((e,i)=><Cell key={i} fill={GC[e.grade]} />)}</Bar></BarChart></ResponsiveContainer>
          </div>
          <div style={{background:"rgba(255,255,255,0.03)",borderRadius:14,padding:18}}>
            <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:600,color:"#B0BEC5"}}>Top Gaps</h3>
            <ResponsiveContainer width="100%" height={180}><BarChart data={gaps} layout="vertical" margin={{left:10}}><XAxis type="number" tick={{fill:"#667788",fontSize:10}} axisLine={false} tickLine={false} /><YAxis dataKey="name" type="category" tick={{fill:"#8899AA",fontSize:11}} axisLine={false} tickLine={false} width={80} /><Tooltip contentStyle={{background:"#1A2332",border:"none",borderRadius:8,color:"#E0E8F0",fontSize:12}} /><Bar dataKey="value" fill="#E74C3C" radius={[0,6,6,0]} barSize={14} /></BarChart></ResponsiveContainer>
          </div>
        </div>
        <div style={{background:"rgba(255,255,255,0.03)",borderRadius:14,padding:18}}>
          <h3 style={{margin:"0 0 14px",fontSize:13,fontWeight:600,color:"#B0BEC5"}}>Active by Pillar</h3>
          <ResponsiveContainer width="100%" height={200}><BarChart data={apd} margin={{left:-10}}><XAxis dataKey="name" tick={{fill:"#8899AA",fontSize:10}} axisLine={false} tickLine={false} interval={0} /><YAxis tick={{fill:"#667788",fontSize:10}} axisLine={false} tickLine={false} /><Tooltip contentStyle={{background:"#1A2332",border:"none",borderRadius:8,color:"#E0E8F0",fontSize:12}} /><Legend wrapperStyle={{fontSize:11}} /><Bar dataKey="completed" name="Completed" fill="#27AE60" stackId="a" /><Bar dataKey="inProgress" name="In Progress" fill="#F39C12" stackId="a" /><Bar dataKey="notStarted" name="Not Started" fill="#95A5A6" stackId="a" radius={[4,4,0,0]} /></BarChart></ResponsiveContainer>
        </div>
      </div>)}

      {tab === 1 && (<div style={{display:"grid",gap:14}}>
        {pillars.map(p => {const items=active.filter(m=>m.pillar===p);if(!items.length)return null;return(
          <div key={p} style={{background:"rgba(255,255,255,0.03)",borderRadius:14,padding:18,borderLeft:`4px solid ${PC[p]}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><h3 style={{margin:0,fontSize:15,fontWeight:700,color:PC[p]}}>{p}</h3><span style={{fontSize:12,color:"#8899AA"}}>{items.length} active</span></div>
            <div style={{height:5,background:"#1A2A3A",borderRadius:3,marginBottom:12,overflow:"hidden"}}><div style={{height:"100%",width:`${Math.round(items.filter(m=>m.status==="Completed").length/items.length*100)}%`,background:PC[p],borderRadius:3}} /></div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))",gap:8}}>
              {items.map(item=>(<div key={item.id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 12px",background:"rgba(255,255,255,0.02)",borderRadius:8}}>
                <div style={{width:28,height:28,borderRadius:6,background:GC[item.grade]+"22",color:GC[item.grade],display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,flexShrink:0}}>{item.grade}</div>
                <div style={{flex:1,minWidth:0}}><div style={{fontSize:12,fontWeight:600,color:"#D0D8E0",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.name}</div>
                  <div style={{display:"flex",gap:5,marginTop:3,flexWrap:"wrap"}}><Bdg text={item.status} color={SC[item.status]} />{item.pct!==null&&<Bdg text={`${item.pct}%`} color="#009CD5" />}{item.risks&&<Bdg text="RISK" color="#E74C3C" />}{!item.kpis&&<Bdg text="NO KPIs" color="#95A5A6" />}</div></div>
                <div style={{fontSize:11,color:"#667788",textAlign:"right",flexShrink:0}}>{item.owner}</div>
              </div>))}
            </div></div>);})}
      </div>)}

      {tab === 2 && (<div>
        <div style={{background:"linear-gradient(90deg,rgba(127,140,141,0.12),rgba(127,140,141,0.02))",border:"1px solid rgba(127,140,141,0.25)",borderRadius:12,padding:"16px 20px",marginBottom:20}}>
          <div style={{fontSize:13,fontWeight:600,color:"#BDC3C7"}}>21 initiatives transferred out of Transformation Team scope</div>
          <div style={{fontSize:12,color:"#8899AA",marginTop:4}}>These will be accommodated under new initiatives with the business owners shown below.</div>
        </div>
        <div style={{display:"grid",gap:14}}>
          {ownerGroups.map(([owner,items])=>(<div key={owner} style={{background:"rgba(255,255,255,0.03)",borderRadius:14,padding:18,borderLeft:"4px solid #7F8C8D"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <div><h3 style={{margin:0,fontSize:15,fontWeight:700,color:"#BDC3C7"}}>New Owner: {owner}</h3><p style={{margin:"3px 0 0",fontSize:11,color:"#667788"}}>{items.length} initiative{items.length>1?"s":""} transferred</p></div>
              <div style={{background:"rgba(127,140,141,0.15)",borderRadius:8,padding:"6px 14px",fontSize:20,fontWeight:700,color:"#7F8C8D"}}>{items.length}</div>
            </div>
            <div style={{display:"grid",gap:5}}>{items.map(item=>(<div key={item.id} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 12px",background:"rgba(127,140,141,0.05)",borderRadius:8}}>
              <span style={{fontSize:12,fontWeight:600,color:"#7F8C8D",width:65,flexShrink:0}}>{item.id}</span>
              <span style={{fontSize:12,color:"#A0AAB4",flex:1}}>{item.name}</span>
              <span style={{fontSize:10,color:PC[item.pillar]}}>{item.pillar.substring(0,16)}</span>
              {item.kpis&&<Bdg text={`${item.kpiCount} KPIs`} color="#3498DB" />}
            </div>))}</div>
          </div>))}
        </div>
      </div>)}

      {tab === 3 && (<div>
        <div style={{display:"flex",gap:10,marginBottom:14,flexWrap:"wrap"}}>
          <select value={scope} onChange={e=>setScope(e.target.value)} style={{background:"#1A2332",color:"#E0E8F0",border:"1px solid #2A3A4A",borderRadius:8,padding:"6px 12px",fontSize:12,fontFamily:"inherit"}}><option value="All">All (Active + Transferred)</option><option value="Active">Active Only</option><option value="Transferred">Transferred Only</option></select>
          <select value={pf} onChange={e=>setPf(e.target.value)} style={{background:"#1A2332",color:"#E0E8F0",border:"1px solid #2A3A4A",borderRadius:8,padding:"6px 12px",fontSize:12,fontFamily:"inherit"}}><option value="All">All Pillars</option>{pillars.map(p=><option key={p} value={p}>{p}</option>)}</select>
          <span style={{fontSize:12,color:"#667788",alignSelf:"center"}}>{filtered.length} of 46</span>
        </div>
        <div style={{overflowX:"auto",borderRadius:12,border:"1px solid #1A2A3A"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
            <thead><tr style={{background:"#009CD5"}}>{["ID","Initiative","Pillar","Scope","Status","Grade","Score","KPIs","Owner","New Owner","Gap"].map(h=><th key={h} style={{padding:"9px 8px",textAlign:"left",color:"#fff",fontWeight:600,fontSize:10,whiteSpace:"nowrap"}}>{h}</th>)}</tr></thead>
            <tbody>{filtered.map((m,i)=>(<tr key={m.id} style={{background:m.transferred?"rgba(127,140,141,0.06)":(i%2===0?"rgba(255,255,255,0.01)":"rgba(255,255,255,0.03)"),borderBottom:"1px solid #1A2332",opacity:m.transferred?0.7:1}}>
              <td style={{padding:"7px 8px",fontWeight:600,color:"#009CD5"}}>{m.id}</td>
              <td style={{padding:"7px 8px",maxWidth:200,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{m.name}</td>
              <td style={{padding:"7px 8px",color:PC[m.pillar],fontSize:10}}>{m.pillar.substring(0,16)}</td>
              <td style={{padding:"7px 8px"}}>{m.transferred?<Bdg text="TRANSFERRED" color="#7F8C8D" />:<Bdg text="ACTIVE" color="#27AE60" />}</td>
              <td style={{padding:"7px 8px"}}><Bdg text={m.status} color={SC[m.status]} /></td>
              <td style={{padding:"7px 8px"}}><span style={{color:GC[m.grade],fontWeight:700}}>{m.grade}</span></td>
              <td style={{padding:"7px 8px"}}>{m.score}%</td>
              <td style={{padding:"7px 8px"}}>{m.kpis?`✓(${m.kpiCount})`:<span style={{color:"#E74C3C"}}>✗</span>}</td>
              <td style={{padding:"7px 8px",fontSize:10}}>{m.owner}</td>
              <td style={{padding:"7px 8px",fontSize:10,fontWeight:m.transferred?600:400,color:m.transferred?"#E67E22":"#556677"}}>{m.newOwner||"—"}</td>
              <td style={{padding:"7px 8px"}}><Bdg text={m.gap} color="#E74C3C" /></td>
            </tr>))}</tbody>
          </table>
        </div>
      </div>)}

      {tab === 4 && (<div style={{display:"grid",gap:14}}>
        <p style={{fontSize:12,color:"#667788",margin:0}}>Scoped to <strong style={{color:"#27AE60"}}>25 active</strong> initiatives.</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <div style={{background:"rgba(255,255,255,0.03)",borderRadius:14,padding:18}}>
            <h3 style={{margin:"0 0 14px",fontSize:14,fontWeight:600,color:"#E74C3C"}}>Grade D — Urgent ({active.filter(m=>m.grade==="D").length})</h3>
            {active.filter(m=>m.grade==="D").map(m=>(<div key={m.id} style={{padding:"9px 12px",background:"rgba(231,76,60,0.08)",borderRadius:8,marginBottom:8,borderLeft:"3px solid #E74C3C"}}><div style={{fontWeight:600,fontSize:12}}>{m.id}: {m.name}</div><div style={{fontSize:11,color:"#8899AA",marginTop:3}}>Score: {m.score}% • Gap: {m.gap} • Owner: {m.owner}</div></div>))}
          </div>
          <div style={{background:"rgba(255,255,255,0.03)",borderRadius:14,padding:18}}>
            <h3 style={{margin:"0 0 14px",fontSize:14,fontWeight:600,color:"#95A5A6"}}>Missing KPIs ({noKpi})</h3>
            {active.filter(m=>!m.kpis).map(m=>(<div key={m.id} style={{fontSize:11,padding:"3px 0",color:"#8899AA"}}><span style={{color:PC[m.pillar],fontWeight:600}}>{m.id}</span> {m.name.substring(0,45)}</div>))}
          </div>
        </div>
        <div style={{background:"rgba(255,255,255,0.03)",borderRadius:14,padding:18}}>
          <h3 style={{margin:"0 0 14px",fontSize:14,fontWeight:600,color:"#009CD5"}}>Recommendations</h3>
          {[{i:"🎯",t:`Define KPIs for ${noKpi} active initiatives missing them — the single biggest gap`},{i:"📝",t:"Add detailed Actions for Grade D initiatives (GOV-004, GOV-005, GOV-006, SPT-004, RES-006, RES-008)"},{i:"🤝",t:"Coordinate handoff with ISD (13 transferred), HRMD (3), SPM/ISD (3), FRMD/ISD (2), ISD/C&P (2), A&F/ISD (1)"},{i:"📊",t:"Establish baselines for existing KPIs — only 1 of 40 scores 5/5 on SMART"},{i:"⏰",t:"Add milestones with dates for initiatives flagged with 'Timeline' gap"}].map((r,i)=>(<div key={i} style={{padding:"9px 0",borderBottom:i<4?"1px solid #1A2A3A":"none",fontSize:12,color:"#B0BEC5"}}><span style={{marginRight:8}}>{r.i}</span>{r.t}</div>))}
        </div>
      </div>)}

      <div style={{marginTop:24,padding:"12px 0",borderTop:"1px solid #1A2A3A",display:"flex",justifyContent:"space-between",fontSize:10,color:"#556677"}}>
        <span>Generated {new Date().toLocaleDateString()} • 25 active + 21 transferred = 46 total</span>
        <span>ITU Innovation Hub — Transformation M&E Dashboard v2.0</span>
      </div>
    </div>
  );
}
