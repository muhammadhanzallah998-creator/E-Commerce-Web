export default function StatCard({label,value,icon}) { return <div className="stat-card"><div className="stat-icon">{icon}</div><p>{label}</p><h2>{value}</h2></div>; }
