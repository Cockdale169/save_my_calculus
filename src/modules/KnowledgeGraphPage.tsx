import React from 'react';
import { Link } from 'react-router-dom';
import { NODE_MAP, NODE_SUMMARIES } from '../data/curriculumIndex';
import { DecisionFlowchart } from '../components/DecisionFlowchart';
export const KnowledgeGraphPage: React.FC = () => {
const modulesOrder = ['M00', 'M01', 'M02', 'M03', 'M04', 'M05', 'M06', 'M07', 'M08', 'M09', 'M10', 'M11', 'M12'];
const MODULE_NAMES: Record<string, string> = {
M00: '基礎邏輯與代數起點',
M01: '高中核心函數與機率銜接',
M02: '離散動態系統',
M03: '極限與連續性',
M04: '微分與連鎖律',
M05: '導數應用與逼近法',
M06: '積分與體積應用',
M07: '微分方程式與相平面',
M08: '多變數微積分',
M09: '機率與貝氏推論',
M10: '離散隨機變數',
M11: '連續隨機變數',
M12: '跨章節生醫整合',
};
return (
<div>
<div className="card">
<h1 style={{ marginTop: 0 }}>知識依賴圖與先備知識檢視</h1>
<p style={{ color: 'var(--text-muted)', marginBottom: 0 }}>
每個微積分主題都建立在前面的代數或函數基礎上。若某個核心單元卡關，請優先回頭補強它的「前置節點」。
</p>
</div>
<DecisionFlowchart defaultKey="diff" />
{modulesOrder.map((mod) => {
const nodes = NODE_SUMMARIES.filter((n) => n.moduleId === mod);
if (nodes.length === 0) return null;
return (
<div key={mod} className="card">
<h3 style={{ marginTop: 0, color: 'var(--primary)' }}>{MODULE_NAMES[mod] ?? mod}</h3>
<div className="card-grid">
{nodes.map((node) => (
<div key={node.id} style={{ border: '1px solid var(--border)', borderRadius: 14, padding: '0.9rem', background: 'var(--surface-alt)' }}>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', marginBottom: '0.45rem' }}>
{node.contentStatus === 'verified' ? (
<Link to={`/module/${node.id}`} style={{ fontWeight: 700 }}>{node.title}</Link>
) : (
<strong>{node.title}</strong>
)}
{node.contentStatus !== 'verified' && (
<span className={`badge badge-${node.contentStatus}`}>規劃中</span>
)}
</div>
<div style={{ fontSize: '0.84rem' }}>
<strong>先備前置：</strong>
{node.prerequisites.length === 0 ? (
<span>無（起點節點）</span>
) : (
node.prerequisites.map((pid, idx) => {
const pNode = NODE_MAP.get(pid);
return (
<span key={pid}>
{idx > 0 && '、'}
{pNode?.contentStatus === 'verified' ? (
<Link to={`/module/${pid}`}>{pNode.title}</Link>
) : (
pNode?.title ?? pid
)}
</span>
);
})
)}
</div>
{node.hsWeaknessNote && (
<div className="callout warn" style={{ marginTop: '0.6rem', marginBottom: 0, fontSize: '0.82rem', padding: '0.5rem 0.7rem' }}>
<strong>高中弱點阻礙：</strong>{node.hsWeaknessNote}
</div>
)}
</div>
))}
</div>
</div>
);
})}
</div>
);
};
