import { useState, useMemo } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";
import { Calculator, FileText, Target, Copy, Check, AlertTriangle, Zap, FlaskConical, Table2, Layers } from "lucide-react";

// ══════════════════════════════════════════════════════════════════
// LOGO ENSAM MEKNÈS — SVG intégré
// ══════════════════════════════════════════════════════════════════
const ENSAMLogo = () => (
  <div className="flex items-center">
    <img
      src="/ensam_logo.png"
      alt="ENSAM Meknès - UMI"
      className="h-14 w-auto object-contain rounded"
      style={{ height: 56, width: 'auto' }}
      onError={(e) => {
        e.target.style.display = 'none';
        e.target.nextSibling.style.display = 'flex';
      }}
    />
    <div style={{ display: 'none' }} className="items-center justify-center px-3 py-2 rounded-lg bg-gradient-to-br from-red-700 to-orange-500 text-white font-bold text-xs">
      ENSAM Meknès
    </div>
  </div>
);

// ══════════════════════════════════════════════════════════════════
// DONNÉES EXPÉRIMENTALES — Lhasnaoui et al. (2021) + Documents ENSAM
// ══════════════════════════════════════════════════════════════════
const EXP_DATA = {
  random:   { 25:{E:4.28,Rm:20.61,Kc:43.76,sf:42.11}, 33:{E:4.75,Rm:15.58,Kc:25.99,sf:50.65}, 40:{E:5.83,Rm:17.14,Kc:31.83,sf:46.72}, 50:{E:6.39,Rm:13.87,Kc:14.98,sf:29.67} },
  "<90":    { 25:{E:4.34,Rm:25.28,Kc:67.32,sf:58.39}, 33:{E:4.54,Rm:20.55,Kc:50.91,sf:91.60}, 40:{E:4.79,Rm:21.44,Kc:49.91,sf:65.63}, 50:{E:6.27,Rm:21.17,Kc:35.27,sf:83.77} },
  "90-250": { 25:{E:3.71,Rm:22.27,Kc:71.58,sf:56.57}, 33:{E:4.37,Rm:23.87,Kc:60.59,sf:76.33}, 40:{E:4.82,Rm:25.22,Kc:63.98,sf:57.03}, 50:{E:7.83,Rm:19.67,Kc:24.46,sf:128.57} },
  "250-710":{ 25:{E:4.11,Rm:19.21,Kc:43.52,sf:50.65}, 33:{E:5.23,Rm:17.14,Kc:28.32,sf:66.68}, 40:{E:4.80,Rm:16.34,Kc:31.74,sf:52.71}, 50:{E:4.93,Rm:21.83,Kc:40.72,sf:50.84} },
};

const TAGUCHI_L16 = [
  {id:1, label:"FMA1", granulo:"Aléatoire", ratio:"1:3", pct:25, M:20.95, mR:15.71, mPM:1.31, mFA:3.93, mC:0.047, mP:0.31},
  {id:2, label:"FMA2", granulo:"Aléatoire", ratio:"2:3", pct:33, M:21.88, mR:14.66, mPM:2.89, mFA:4.33, mC:0.044, mP:0.29},
  {id:3, label:"FMA3", granulo:"Aléatoire", ratio:"1:1", pct:40, M:22.89, mR:13.74, mPM:4.58, mFA:4.58, mC:0.041, mP:0.27},
  {id:4, label:"FMA4", granulo:"Aléatoire", ratio:"3:1", pct:50, M:26.21, mR:13.11, mPM:9.83, mFA:3.28, mC:0.039, mP:0.26},
  {id:5, label:"FMB1", granulo:"<90µm",     ratio:"1:3", pct:33, M:21.11, mR:14.14, mPM:1.74, mFA:5.22, mC:0.042, mP:0.28},
  {id:6, label:"FMB2", granulo:"<90µm",     ratio:"2:3", pct:25, M:21.52, mR:16.14, mPM:2.15, mFA:3.23, mC:0.048, mP:0.32},
  {id:7, label:"FMB3", granulo:"<90µm",     ratio:"1:1", pct:50, M:23.59, mR:11.80, mPM:5.90, mFA:5.90, mC:0.035, mP:0.24},
  {id:8, label:"FMB4", granulo:"<90µm",     ratio:"3:1", pct:40, M:24.82, mR:14.89, mPM:7.45, mFA:2.48, mC:0.045, mP:0.30},
  {id:9, label:"FMC1", granulo:"90-250µm",  ratio:"1:3", pct:40, M:21.25, mR:12.75, mPM:2.12, mFA:6.37, mC:0.038, mP:0.26},
  {id:10,label:"FMC2", granulo:"90-250µm",  ratio:"2:3", pct:50, M:22.69, mR:11.34, mPM:4.54, mFA:6.81, mC:0.034, mP:0.23},
  {id:11,label:"FMC3", granulo:"90-250µm",  ratio:"1:1", pct:25, M:21.92, mR:16.44, mPM:2.74, mFA:2.74, mC:0.049, mP:0.33},
  {id:12,label:"FMC4", granulo:"90-250µm",  ratio:"3:1", pct:33, M:23.93, mR:16.03, mPM:5.92, mFA:1.97, mC:0.048, mP:0.32},
  {id:13,label:"FMD1", granulo:"250-710µm", ratio:"1:3", pct:50, M:21.45, mR:10.72, mPM:2.68, mFA:8.04, mC:0.032, mP:0.21},
  {id:14,label:"FMD2", granulo:"250-710µm", ratio:"2:3", pct:40, M:22.21, mR:13.33, mPM:3.55, mFA:5.33, mC:0.040, mP:0.27},
  {id:15,label:"FMD3", granulo:"250-710µm", ratio:"1:1", pct:33, M:22.43, mR:15.03, mPM:3.70, mFA:3.70, mC:0.045, mP:0.30},
  {id:16,label:"FMD4", granulo:"250-710µm", ratio:"3:1", pct:25, M:22.99, mR:17.24, mPM:4.31, mFA:1.44, mC:0.052, mP:0.34},
];

// ══════════════════════════════════════════════════════════════════
// FONCTIONS DE CALCUL PHYSIQUE
// ══════════════════════════════════════════════════════════════════
// Densité du composite par loi des mélanges inverse (masse)
const calcRhoComp = (C, r1, r2, rho) => {
  const wR = (100-C)/100, wPM = C/100*r1/(r1+r2), wFA = C/100*r2/(r1+r2);
  return 1 / (wR/rho.resin + wPM/rho.PM + wFA/rho.FA);
};

// Calcul de toutes les masses pour un essai
const calcMasses = (Vt, C, r1, r2, rho) => {
  const rhoC = calcRhoComp(C, r1, r2, rho);
  const M = Vt * rhoC;
  const mRes = M*(100-C)/100;
  const mPM  = M*(C/100)*(r1/(r1+r2));
  const mFA  = M*(C/100)*(r2/(r1+r2));
  return { M, mRes, mPM, mFA, mCob:0.003*mRes, mPMEC:0.02*mRes, rhoC };
};

// Interpolation linéaire des propriétés mécaniques
const interpProp = (g, pct, prop) => {
  const d = EXP_DATA[g]; const keys=[25,33,40,50];
  if (pct<=25) return d[25][prop]; if (pct>=50) return d[50][prop];
  for (let i=0;i<keys.length-1;i++) {
    if (pct>=keys[i]&&pct<=keys[i+1]) {
      const t=(pct-keys[i])/(keys[i+1]-keys[i]);
      return d[keys[i]][prop]+t*(d[keys[i+1]][prop]-d[keys[i]][prop]);
    }
  }
};

// Estimation propriétés composites PM+FA
// Correction FA: particules sphériques (meilleure dispersion) mais moins rigides que CaCO3
// Source: principes physiques décrits dans la thèse de référence
const estimateProps = (g, C, r1, r2) => {
  const fa = r2/(r1+r2); // fraction FA dans les charges
  return {
    E:  Math.max(0, interpProp(g,C,"E")  * (1 - 0.15*fa)), // FA moins rigide que PM
    Rm: Math.max(0, interpProp(g,C,"Rm") * (1 + 0.10*fa)), // FA sphérique → meilleure adhésion
    Kc: Math.max(0, interpProp(g,C,"Kc") * (1 + 0.12*fa)), // FA → meilleure absorption énergie
    sf: Math.max(0, interpProp(g,C,"sf") * (1 + 0.05*fa)), // légère amélioration
  };
};

// Courbe contrainte-déformation (comportement fragile linéaire)
const genStressStrain = (E_GPa, Rm_MPa, n=60) => {
  const E_MPa = E_GPa*1000;
  const eps_max = Rm_MPa/E_MPa;
  const pts = Array.from({length:n+1},(_,i)=>({
    eps: +((i/n*eps_max)*100).toFixed(4),
    sigma: +(E_MPa*(i/n*eps_max)).toFixed(3)
  }));
  pts.push({eps: +((eps_max*1.003)*100).toFixed(4), sigma:0});
  return pts;
};

// Optimisation globale sur toutes les combinaisons
const findOptimal = (obj) => {
  const gs=["random","<90","90-250","250-710"], pcts=[25,33,40,50], ratios=[[1,3],[2,3],[1,1],[3,1]];
  let best=null;
  for (const g of gs) for (const p of pcts) for (const [r1,r2] of ratios) {
    const pr=estimateProps(g,p,r1,r2);
    const score = obj==="E"?pr.E : obj==="Rm"?pr.Rm : obj==="Kc"?pr.Kc : obj==="sf"?pr.sf
      : (pr.E/7.83 + pr.Rm/25.28 + pr.Kc/71.58 + pr.sf/128.57)/4;
    if (!best||score>best.score) best={granulo:g,pct:p,r1,r2,props:pr,score};
  }
  return best;
};

// Rapport Signal/Bruit Taguchi (objectif "plus-est-meilleur")
const snRatio = (vals) => {
  const valid = vals.filter(v=>v>0);
  if (!valid.length) return null;
  const mean_inv_sq = valid.reduce((s,v)=>s+1/(v*v),0)/valid.length;
  return +((-10)*Math.log10(mean_inv_sq)).toFixed(3);
};

// ══════════════════════════════════════════════════════════════════
// SOUS-COMPOSANTS UI
// ══════════════════════════════════════════════════════════════════
const Inp = ({label, value, onChange, type="number", min, max, step, unit, className=""}) => (
  <div className={`flex flex-col gap-1 ${className}`}>
    <label className="text-xs text-gray-500 font-mono uppercase tracking-widest">{label}</label>
    <div className="flex items-center gap-1">
      <input type={type} value={value} onChange={e=>onChange(type==="number"?parseFloat(e.target.value)||0:e.target.value)}
        min={min} max={max} step={step}
        className="bg-gray-50 border border-gray-300 rounded px-3 py-2 text-gray-800 font-mono text-sm w-full focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"/>
      {unit&&<span className="text-gray-500 text-xs font-mono whitespace-nowrap">{unit}</span>}
    </div>
  </div>
);

const Sel = ({label, value, onChange, options}) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs text-gray-500 font-mono uppercase tracking-widest">{label}</label>
    <select value={value} onChange={e=>onChange(e.target.value)}
      className="bg-gray-50 border border-gray-300 rounded px-3 py-2 text-gray-800 font-mono text-sm focus:outline-none focus:border-red-500">
      {options.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
    </select>
  </div>
);

const KPI = ({label, value, unit, color="red"}) => {
  const c={red:"border-red-600 text-red-700",amber:"border-amber-500 text-amber-700",emerald:"border-emerald-500 text-emerald-700",rose:"border-rose-500 text-rose-700",orange:"border-orange-500 text-orange-700",cyan:"border-cyan-500 text-cyan-700"}[color]||"border-red-600 text-red-700";
  return (
    <div className={`bg-white border-l-2 ${c} rounded-r px-4 py-3 shadow-sm`}>
      <p className="text-xs text-gray-500 font-mono uppercase tracking-widest mb-1">{label}</p>
      <p className={`text-2xl font-mono font-bold ${c.split(" ")[1]}`}>{typeof value==="number"?value.toFixed(2):value}
        <span className="text-sm font-normal text-gray-400 ml-1">{unit}</span>
      </p>
    </div>
  );
};

const Section = ({title,icon:Icon,children}) => (
  <div className="bg-white rounded-xl border border-gray-200 p-5 mb-4 shadow-sm">
    <h3 className="text-sm font-mono uppercase tracking-widest text-gray-600 flex items-center gap-2 mb-4">
      {Icon&&<Icon size={14} className="text-red-600"/>}{title}
    </h3>
    {children}
  </div>
);

const Warning = ({text}) => (
  <div className="flex items-start gap-2 bg-red-50 border border-red-300 rounded-lg p-3 mb-4">
    <AlertTriangle size={14} className="text-red-600 mt-0.5 shrink-0"/>
    <p className="text-xs text-red-700 font-mono">{text}</p>
  </div>
);

// ══════════════════════════════════════════════════════════════════
// ONGLET 1 — CALCULATEUR DE DOSAGE
// ══════════════════════════════════════════════════════════════════
function DosageTab() {
  const [Vt,setVt]=useState(19.5); const [C,setC]=useState(40);
  const [r1,setR1]=useState(1); const [r2,setR2]=useState(1);
  const [rhoRes,setRhoRes]=useState(1.05); const [rhoPM,setRhoPM]=useState(2.70); const [rhoFA,setRhoFA]=useState(0.97);
  const res = useMemo(()=>calcMasses(Vt,C,r1,r2,{resin:rhoRes,PM:rhoPM,FA:rhoFA}),[Vt,C,r1,r2,rhoRes,rhoPM,rhoFA]);
  const pieData = [
    {name:"Résine",v:+res.mRes.toFixed(3),fill:"#dc2626"},
    {name:"PM",v:+res.mPM.toFixed(3),fill:"#f97316"},
    {name:"FA",v:+res.mFA.toFixed(3),fill:"#eab308"},
    {name:"Cobalt",v:+res.mCob.toFixed(3),fill:"#a855f7"},
    {name:"PMEC",v:+res.mPMEC.toFixed(3),fill:"#f87171"},
  ].filter(d=>d.v>0);
  return (
    <div className="grid grid-cols-2 gap-4">
      <div>
        <Section title="Paramètres d'élaboration" icon={Calculator}>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <Inp label="Volume éprouvette (Vt)" value={Vt} onChange={setVt} min={1} step={0.5} unit="cm³"/>
            <Inp label="Taux de charge global (C)" value={C} onChange={setC} min={0} max={80} step={1} unit="% mass."/>
            <Inp label="Ratio PM (r₁)" value={r1} onChange={setR1} min={0} step={1}/>
            <Inp label="Ratio FA (r₂)" value={r2} onChange={setR2} min={0} step={1}/>
          </div>
          <h4 className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">Densités (g/cm³)</h4>
          <div className="grid grid-cols-3 gap-3">
            <Inp label="ρ Résine UPR" value={rhoRes} onChange={setRhoRes} step={0.01}/>
            <Inp label="ρ PM (CaCO₃)" value={rhoPM} onChange={setRhoPM} step={0.01}/>
            <Inp label="ρ FA" value={rhoFA} onChange={setRhoFA} step={0.01}/>
          </div>
        </Section>
        <Warning text="SÉCURITÉ : Ne jamais mettre en contact direct l'octoate de cobalt et le PMEC pur. Toujours disperser l'accélérateur dans la résine AVANT l'ajout du catalyseur. Risque de réaction exothermique violente."/>
        <div className="bg-gray-50 rounded-lg border border-gray-200 p-4 font-mono text-xs">
          <p className="text-gray-500 mb-2">Formules appliquées :</p>
          <p className="text-red-700">ρ⁻¹ = w<sub>rés</sub>/ρ<sub>rés</sub> + w<sub>PM</sub>/ρ<sub>PM</sub> + w<sub>FA</sub>/ρ<sub>FA</sub></p>
          <p className="text-red-700">M = V<sub>t</sub> × ρ<sub>composite</sub></p>
          <p className="text-gray-400 mt-1">Cobalt = 0.3% × m<sub>résine</sub> | PMEC = 2% × m<sub>résine</sub></p>
        </div>
      </div>
      <div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <KPI label="Masse totale M" value={res.M} unit="g" color="red"/>
          <KPI label="ρ composite" value={res.rhoC} unit="g/cm³" color="amber"/>
          <KPI label="Masse résine" value={res.mRes} unit="g" color="orange"/>
          <KPI label="Masse PM" value={res.mPM} unit="g" color="red"/>
          <KPI label="Masse FA" value={res.mFA} unit="g" color="orange"/>
          <KPI label="Cobalt (Co)" value={res.mCob} unit="g" color="amber"/>
          <KPI label="PMEC (initiateur)" value={res.mPMEC} unit="g" color="rose"/>
          <KPI label="Ratio PM:FA" value={`${r1}:${r2}`} unit="" color="red"/>
        </div>
        <Section title="Répartition massique">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={pieData} layout="vertical" margin={{left:10,right:20,top:0,bottom:0}}>
              <XAxis type="number" tick={{fontSize:10,fill:"#6b7280",fontFamily:"monospace"}} unit=" g"/>
              <YAxis dataKey="name" type="category" tick={{fontSize:11,fill:"#6b7280",fontFamily:"monospace"}} width={50}/>
              <Tooltip contentStyle={{background:"#ffffff",border:"1px solid #e5e7eb",fontFamily:"monospace",fontSize:12,color:"#374151"}} formatter={v=>[`${v.toFixed(3)} g`]}/>
              <Bar dataKey="v" radius={[0,3,3,0]}>
                {pieData.map((d,i)=><rect key={i} fill={d.fill}/>)}
                {pieData.map((entry,index)=>(
                  <rect key={index} fill={entry.fill}/>
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {pieData.map(d=>(
              <span key={d.name} className="text-xs font-mono px-2 py-0.5 rounded" style={{background:d.fill+"22",color:d.fill,border:`1px solid ${d.fill}44`}}>
                {d.name}: {d.v.toFixed(3)} g ({(d.v/res.M*100).toFixed(1)}%)
              </span>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}



// ══════════════════════════════════════════════════════════════════
// ONGLET 3 — SIMULATION ESSAI DE FLEXION 3 POINTS
// ══════════════════════════════════════════════════════════════════
// Génère une courbe charge-déplacement pour un essai de flexion 3 points
const genFlexionCurve = (sf_MPa, E_GPa, L=80, b=10, h=4, n=60) => {
  // L=portée (mm), b=largeur (mm), h=épaisseur (mm)
  const I = b * Math.pow(h, 3) / 12; // moment d'inertie (mm⁴)
  const E_MPa = E_GPa * 1000;
  // Force max: σf = 3·F·L / (2·b·h²)  →  F_max = 2·σf·b·h² / (3·L)
  const F_max = (2 * sf_MPa * b * h * h) / (3 * L);
  // Déplacement max: δ = F·L³ / (48·E·I)
  const delta_max = (F_max * Math.pow(L, 3)) / (48 * E_MPa * I);
  const pts = Array.from({length: n + 1}, (_, i) => {
    const ratio = i / n;
    return {
      delta: +(ratio * delta_max).toFixed(4),
      F: +(ratio * F_max).toFixed(3),
      sigma: +(ratio * sf_MPa).toFixed(3),
    };
  });
  // Rupture brutale
  pts.push({delta: +((delta_max * 1.003)).toFixed(4), F: 0, sigma: 0});
  return pts;
};

function FlexionTab() {
  const [subTab, setSubTab] = useState("results"); // default to results to show the user's data first
  const [sf, setSf] = useState(57.03);
  const [E, setE] = useState(4.82);
  const [L, setL] = useState(80);
  const [b, setB] = useState(10);
  const [h, setH] = useState(4);
  const [compare, setCompare] = useState(false);
  const [sf2, setSf2] = useState(42.11);
  const [E2, setE2] = useState(4.28);

  const curve1 = useMemo(() => genFlexionCurve(sf, E, L, b, h), [sf, E, L, b, h]);
  const curve2 = useMemo(() => compare ? genFlexionCurve(sf2, E2, L, b, h) : [], [sf2, E2, L, b, h, compare]);

  const merged = useMemo(() => {
    const allDeltas = new Set([...curve1.map(p => p.delta), ...curve2.map(p => p.delta)]);
    return Array.from(allDeltas).sort((a, b) => a - b).map(delta => ({
      delta,
      sig1: curve1.find(p => p.delta === delta)?.sigma ?? null,
      F1: curve1.find(p => p.delta === delta)?.F ?? null,
      sig2: compare ? (curve2.find(p => p.delta === delta)?.sigma ?? null) : undefined,
      F2: compare ? (curve2.find(p => p.delta === delta)?.F ?? null) : undefined,
    }));
  }, [curve1, curve2, compare]);

  const I = b * Math.pow(h, 3) / 12;
  const F_max = (2 * sf * b * h * h) / (3 * L);
  const delta_max = (F_max * Math.pow(L, 3)) / (48 * E * 1000 * I);

  // Données de l'essai de flexion (Figure 6)
  const expFlexData = [
    { name: "25%", "Aléatoire": 42.11, "g.s < 90 µm": 58.39, "90 - 250 µm": 56.57, "250 - 710 µm": 50.65 },
    { name: "33%", "Aléatoire": 50.65, "g.s < 90 µm": 91.60, "90 - 250 µm": 76.33, "250 - 710 µm": 66.68 },
    { name: "40%", "Aléatoire": 46.72, "g.s < 90 µm": 65.63, "90 - 250 µm": 57.03, "250 - 710 µm": 52.71 },
    { name: "50%", "Aléatoire": 29.67, "g.s < 90 µm": 83.77, "90 - 250 µm": 128.57, "250 - 710 µm": 50.84 }
  ];

  return (
    <div className="space-y-4">
      {/* SUB-TABS NAVIGATION */}
      <div className="flex gap-2 border-b border-gray-200 pb-2">
        <button
          onClick={() => setSubTab("results")}
          className={`px-4 py-2 font-mono text-xs font-bold rounded transition-all ${
            subTab === "results"
              ? "bg-red-100 text-red-700 border border-red-300"
              : "bg-white text-gray-500 hover:text-gray-800"
          }`}
        >
          📊 Résultats Expérimentaux (Figure 6)
        </button>
        <button
          onClick={() => setSubTab("sim")}
          className={`px-4 py-2 font-mono text-xs font-bold rounded transition-all ${
            subTab === "sim"
              ? "bg-red-100 text-red-700 border border-red-300"
              : "bg-white text-gray-500 hover:text-gray-800"
          }`}
        >
          🔧 Simulateur d'Essai (ISO 178)
        </button>
      </div>

      {subTab === "results" ? (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Chart Section */}
          <div className="md:col-span-3">
            <Section title="Figure 6. Contrainte maximale de flexion (MPa) vs % MP" icon={Layers}>
              <div className="h-[320px] w-full mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={expFlexData} margin={{ top: 20, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fontFamily: "monospace", fill: "#4b5563" }} label={{ value: "Taux de Poudre de Marbre (MP %)", position: "insideBottom", offset: -5, fontSize: 11, fontFamily: "monospace" }} />
                    <YAxis tick={{ fontSize: 11, fontFamily: "monospace", fill: "#4b5563" }} label={{ value: "Contrainte (MPa)", angle: -90, position: "insideLeft", offset: 5, fontSize: 11, fontFamily: "monospace" }} />
                    <Tooltip contentStyle={{ backgroundColor: "#ffffff", border: "1px solid #e5e7eb", fontFamily: "monospace", fontSize: 11 }} />
                    <Legend wrapperStyle={{ fontFamily: "monospace", fontSize: 10, paddingTop: 10 }} />
                    <Bar dataKey="Aléatoire" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Aléatoire" />
                    <Bar dataKey="g.s < 90 µm" fill="#ef4444" radius={[3, 3, 0, 0]} name="g.s < 90 µm" />
                    <Bar dataKey="90 - 250 µm" fill="#10b981" radius={[3, 3, 0, 0]} name="90 - 250 µm" />
                    <Bar dataKey="250 - 710 µm" fill="#8b5cf6" radius={[3, 3, 0, 0]} name="250 - 710 µm" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Section>
          </div>

          {/* Table & Text Section */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <Section title="Valeurs Expérimentales de σf (MPa)" icon={Table2}>
              <div className="overflow-x-auto">
                <table className="w-full text-xs font-mono">
                  <thead>
                    <tr className="border-b border-gray-200 text-gray-500">
                      <th className="text-left py-2 px-1">% MP</th>
                      <th className="text-center py-2 px-1 text-blue-600">Aléat.</th>
                      <th className="text-center py-2 px-1 text-red-600">&lt;90µm</th>
                      <th className="text-center py-2 px-1 text-emerald-600">90-250µm</th>
                      <th className="text-center py-2 px-1 text-purple-600">250-710µm</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expFlexData.map((row) => (
                      <tr key={row.name} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-2 px-1 font-bold text-gray-700">{row.name}</td>
                        <td className="py-2 px-1 text-center text-gray-600">{row["Aléatoire"].toFixed(2)}</td>
                        <td className={`py-2 px-1 text-center font-semibold ${row.name === "33%" ? "text-red-700 bg-red-50 rounded" : "text-gray-600"}`}>
                          {row["g.s < 90 µm"].toFixed(2)}
                        </td>
                        <td className={`py-2 px-1 text-center font-bold ${row.name === "50%" ? "text-emerald-700 bg-emerald-50 rounded" : "text-gray-600"}`}>
                          {row["90 - 250 µm"].toFixed(2)}
                        </td>
                        <td className="py-2 px-1 text-center text-gray-600">{row["250 - 710 µm"].toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>

            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm font-mono text-xs text-gray-700 space-y-2">
              <h4 className="font-bold text-gray-800 uppercase tracking-wider text-xs border-b pb-1">Analyse & Observations</h4>
              <p>
                • La contrainte maximale de flexion est de <strong className="text-emerald-600">128,57 MPa</strong> obtenue à <strong className="text-emerald-600">50% MP</strong> avec une granulométrie de <strong className="text-emerald-600">90 à 250 µm</strong>.
              </p>
              <p>
                • Pour les taux faibles et moyens (<strong className="text-red-600">25% et 33%</strong>), les meilleures performances sont obtenues avec la granulométrie fine (<strong className="text-red-600">&lt;90 µm</strong>) atteignant un maximum de <strong className="text-red-600">91,6 MPa</strong> à 33% MP.
              </p>
              <p>
                • Pour des taux plus élevés (<strong className="text-emerald-600">40% et 50%</strong>), l'optimum se déplace vers la granulométrie intermédiaire (<strong className="text-emerald-600">90-250 µm</strong>).
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Section title="Paramètres essai de flexion 3 points" icon={Layers}>
              <div className="grid grid-cols-2 gap-3">
                <Inp label="Résistance flexion σf" value={sf} onChange={setSf} step={0.1} unit="MPa"/>
                <Inp label="Module de Young E" value={E} onChange={setE} step={0.01} unit="GPa"/>
              </div>
              <h4 className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2 mt-3">Géométrie éprouvette</h4>
              <div className="grid grid-cols-3 gap-3">
                <Inp label="Portée L" value={L} onChange={setL} step={1} unit="mm"/>
                <Inp label="Largeur b" value={b} onChange={setB} step={0.5} unit="mm"/>
                <Inp label="Épaisseur h" value={h} onChange={setH} step={0.5} unit="mm"/>
              </div>
            </Section>
            <div className="flex items-center gap-2 mb-3">
              <input type="checkbox" id="cmp-flex" checked={compare} onChange={e => setCompare(e.target.checked)} className="accent-red-600"/>
              <label htmlFor="cmp-flex" className="text-xs text-gray-600 font-mono">Comparer avec une 2ème formulation</label>
            </div>
            {compare && (
              <Section title="Formulation 2 (comparaison)">
                <Inp label="σf₂" value={sf2} onChange={setSf2} step={0.1} unit="MPa"/>
                <div className="mt-3"><Inp label="E₂" value={E2} onChange={setE2} step={0.01} unit="GPa"/></div>
              </Section>
            )}
            <div className="grid grid-cols-2 gap-3 mt-3">
              <KPI label="Force max (F)" value={F_max} unit="N" color="red"/>
              <KPI label="Flèche max (δ)" value={delta_max} unit="mm" color="amber"/>
              <KPI label="Inertie I" value={I} unit="mm⁴" color="orange"/>
              <KPI label="σf" value={sf} unit="MPa" color="rose"/>
            </div>
            <div className="mt-3 text-xs text-gray-700 font-mono bg-gray-50 border border-gray-200 rounded p-3">
              <p className="text-gray-500 mb-1">Modèle — Flexion 3 points (ISO 178) :</p>
              <p>σf = 3·F·L / (2·b·h²)</p>
              <p>δ = F·L³ / (48·E·I)</p>
              <p>I = b·h³ / 12</p>
              <p className="text-gray-500 mt-1">Comportement élastique linéaire jusqu'à rupture fragile</p>
            </div>
          </div>
          <div className="space-y-4">
            <Section title="Courbe Contrainte – Déplacement (Flexion)">
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={merged} margin={{top:5,right:20,left:5,bottom:20}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb"/>
                  <XAxis dataKey="delta" tick={{fontSize:10,fill:"#6b7280",fontFamily:"monospace"}}
                    label={{value:"Flèche δ (mm)",position:"insideBottom",offset:-12,fill:"#6b7280",fontSize:11}}/>
                  <YAxis tick={{fontSize:10,fill:"#6b7280",fontFamily:"monospace"}}
                    label={{value:"σf (MPa)",angle:-90,position:"insideLeft",fill:"#6b7280",fontSize:11}}/>
                  <Tooltip contentStyle={{background:"#ffffff",border:"1px solid #e5e7eb",fontFamily:"monospace",fontSize:11,color:"#374151"}}
                    formatter={(v, name) => [v ? `${v.toFixed(2)} MPa` : "0", name]}/>
                  <Legend wrapperStyle={{fontSize:11,fontFamily:"monospace"}}/>
                  <Line dataKey="sig1" stroke="#dc2626" strokeWidth={2.5} dot={false} name={`Formulation 1 (σf=${sf} MPa)`} connectNulls={false}/>
                  {compare && <Line dataKey="sig2" stroke="#f97316" strokeWidth={2} strokeDasharray="6 3" dot={false} name={`Formulation 2 (σf=${sf2} MPa)`} connectNulls={false}/>}
                </LineChart>
              </ResponsiveContainer>
            </Section>
            <Section title="Courbe Force – Déplacement">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={merged} margin={{top:5,right:20,left:5,bottom:20}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb"/>
                  <XAxis dataKey="delta" tick={{fontSize:10,fill:"#6b7280",fontFamily:"monospace"}}
                    label={{value:"Flèche δ (mm)",position:"insideBottom",offset:-12,fill:"#6b7280",fontSize:11}}/>
                  <YAxis tick={{fontSize:10,fill:"#6b7280",fontFamily:"monospace"}}
                    label={{value:"F (N)",angle:-90,position:"insideLeft",fill:"#6b7280",fontSize:11}}/>
                  <Tooltip contentStyle={{background:"#ffffff",border:"1px solid #e5e7eb",fontFamily:"monospace",fontSize:11,color:"#374151"}}
                    formatter={(v, name) => [v ? `${v.toFixed(2)} N` : "0", name]}/>
                  <Legend wrapperStyle={{fontSize:11,fontFamily:"monospace"}}/>
                  <Line dataKey="F1" stroke="#dc2626" strokeWidth={2.5} dot={false} name={`Force 1`} connectNulls={false}/>
                  {compare && <Line dataKey="F2" stroke="#f97316" strokeWidth={2} strokeDasharray="6 3" dot={false} name={`Force 2`} connectNulls={false}/>}
                </LineChart>
              </ResponsiveContainer>
            </Section>
          </div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// ONGLET 4 — PLAN TAGUCHI L16
// ══════════════════════════════════════════════════════════════════
function TaguchiTab() {
  const [results,setResults]=useState({});
  const updateResult=(id,val)=>setResults(p=>({...p,[id]:parseFloat(val)||""}));
  const entries = TAGUCHI_L16.map(e=>({...e, expRm:results[e.id]||""}));
  const validEntries = entries.filter(e=>e.expRm>0);

  const snByGranulo = useMemo(()=>{
    const gs=["Aléatoire","<90µm","90-250µm","250-710µm"];
    return gs.map(g=>{
      const vals=validEntries.filter(e=>e.granulo===g).map(e=>e.expRm);
      return {granulo:g, sn:snRatio(vals)};
    });
  },[validEntries]);

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <Section title="Matrice d'expérimentation L16 — saisie des résultats" icon={Table2}>
          <p className="text-xs text-gray-500 font-mono mb-3">Saisir les Rm expérimentaux (MPa) après essais de flexion</p>
          <div className="overflow-auto max-h-80">
            <table className="w-full text-xs font-mono">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500">
                  <th className="text-left py-1 px-1">N°</th>
                  <th className="text-left py-1 px-1">Label</th>
                  <th className="text-left py-1 px-1">Granulo</th>
                  <th className="text-left py-1 px-1">Ratio</th>
                  <th className="text-left py-1 px-1">C%</th>
                  <th className="text-left py-1 px-1">M(g)</th>
                  <th className="text-left py-1 px-1">Rm exp.</th>
                </tr>
              </thead>
              <tbody>
                {TAGUCHI_L16.map(e=>(
                  <tr key={e.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-1 px-1 text-gray-400">{e.id}</td>
                    <td className="py-1 px-1 text-red-600 font-semibold">{e.label}</td>
                    <td className="py-1 px-1 text-gray-700">{e.granulo}</td>
                    <td className="py-1 px-1 text-gray-700">{e.ratio}</td>
                    <td className="py-1 px-1 text-amber-600">{e.pct}%</td>
                    <td className="py-1 px-1 text-gray-500">{e.M}</td>
                    <td className="py-1 px-1">
                      <input type="number" value={results[e.id]||""} onChange={v=>updateResult(e.id,v.target.value)}
                        placeholder="—" className="w-16 bg-gray-50 border border-gray-300 rounded px-1 py-0.5 text-gray-800 text-xs focus:outline-none focus:border-red-500"/>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
        <div>
          <Section title="Tableau de dosage complet">
            <div className="overflow-auto max-h-80">
              <table className="w-full text-xs font-mono">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    {["#","Label","mRés.","mPM","mFA","mCob","mPMEC"].map(h=>(
                      <th key={h} className="text-left py-1 px-1">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TAGUCHI_L16.map(e=>(
                    <tr key={e.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-1 px-1 text-gray-400">{e.id}</td>
                      <td className="py-1 px-1 text-red-600 font-semibold">{e.label}</td>
                      <td className="py-1 px-1 text-gray-700">{e.mR}</td>
                      <td className="py-1 px-1 text-orange-600">{e.mPM}</td>
                      <td className="py-1 px-1 text-amber-600">{e.mFA}</td>
                      <td className="py-1 px-1 text-amber-600">{e.mC}</td>
                      <td className="py-1 px-1 text-rose-600">{e.mP}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
          {validEntries.length>0&&(
            <Section title={`Rapport S/N (${validEntries.length}/16 essais saisis)`}>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={snByGranulo.filter(d=>d.sn!==null)} margin={{top:0,right:10,left:-20,bottom:0}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb"/>
                  <XAxis dataKey="granulo" tick={{fontSize:9,fill:"#6b7280",fontFamily:"monospace"}}/>
                  <YAxis tick={{fontSize:9,fill:"#6b7280",fontFamily:"monospace"}}/>
                  <Tooltip contentStyle={{background:"#ffffff",border:"1px solid #e5e7eb",fontFamily:"monospace",fontSize:11,color:"#374151"}} formatter={v=>[`${v} dB`,"S/N ratio"]}/>
                  <Bar dataKey="sn" fill="#dc2626" radius={[2,2,0,0]} name="S/N (dB)"/>
                </BarChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-500 font-mono mt-2">S/N = -10·log₁₀(mean(1/y²)) — objectif : maximiser (plus-est-meilleur)</p>
            </Section>
          )}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// ONGLET 5 — OPTIMISEUR
// ══════════════════════════════════════════════════════════════════
function OptimizerTab() {
  const [obj,setObj]=useState("balanced"); const [result,setResult]=useState(null);
  const [showAll,setShowAll]=useState(false);
  const allCombos = useMemo(()=>{
    const gs=["random","<90","90-250","250-710"],pcts=[25,33,40,50],ratios=[[1,3],[2,3],[1,1],[3,1]];
    return gs.flatMap(g=>pcts.flatMap(p=>ratios.map(([r1,r2])=>({granulo:g,pct:p,r1,r2,...estimateProps(g,p,r1,r2)}))));
  },[]);

  const ranked = useMemo(()=>allCombos.map(c=>{
    const score=obj==="E"?c.E:obj==="Rm"?c.Rm:obj==="Kc"?c.Kc:obj==="sf"?c.sf
      :(c.E/7.83+c.Rm/25.28+c.Kc/71.58+c.sf/128.57)/4;
    return {...c,score};
  }).sort((a,b)=>b.score-a.score),[allCombos,obj]);

  const top = ranked[0];
  const radarData = top?[
    {metric:"E (GPa)",optimal:+top.E.toFixed(2),ref:4.28},
    {metric:"Rm (MPa)",optimal:+top.Rm.toFixed(2),ref:20.61},
    {metric:"Kc (J/m²)",optimal:+(top.Kc/10).toFixed(1),ref:43.76/10},
    {metric:"σf (MPa)",optimal:+(top.sf/5).toFixed(1),ref:42.11/5},
  ]:[];

  return (
    <div className="grid grid-cols-2 gap-4">
      <div>
        <Section title="Objectif d'optimisation" icon={Target}>
          <Sel label="Maximiser" value={obj} onChange={setObj} options={[
            {v:"balanced",l:"Score équilibré (E + Rm + Kc + σf)"},
            {v:"E",l:"Module de Young (rigidité max)"},
            {v:"Rm",l:"Résistance à la rupture (Rm max)"},
            {v:"Kc",l:"Ténacité (Kc max)"},
            {v:"sf",l:"Résistance en flexion (σf max)"},
          ]}/>
        </Section>
        {top&&(
          <Section title="Formulation optimale trouvée">
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-gray-50 rounded p-3 text-center border border-gray-200">
                <p className="text-xs text-gray-500 font-mono">Granulométrie PM</p>
                <p className="text-lg font-mono font-bold text-red-700">{top.granulo} µm</p>
              </div>
              <div className="bg-gray-50 rounded p-3 text-center border border-gray-200">
                <p className="text-xs text-gray-500 font-mono">Charge totale C</p>
                <p className="text-lg font-mono font-bold text-amber-700">{top.pct}%</p>
              </div>
              <div className="bg-gray-50 rounded p-3 text-center border border-gray-200">
                <p className="text-xs text-gray-500 font-mono">Ratio PM:FA</p>
                <p className="text-lg font-mono font-bold text-orange-700">{top.r1}:{top.r2}</p>
              </div>
              <div className="bg-gray-50 rounded p-3 text-center border border-gray-200">
                <p className="text-xs text-gray-500 font-mono">Score normalisé</p>
                <p className="text-lg font-mono font-bold text-rose-700">{top.score.toFixed(3)}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <KPI label="E optimal" value={top.E} unit="GPa" color="red"/>
              <KPI label="Rm optimal" value={top.Rm} unit="MPa" color="orange"/>
              <KPI label="Kc optimal" value={top.Kc} unit="J/m²" color="amber"/>
              <KPI label="σf optimal" value={top.sf} unit="MPa" color="rose"/>
            </div>
          </Section>
        )}
      </div>
      <div>
        {top&&(
          <Section title="Top 5 formulations">
            <div className="space-y-2">
              {ranked.slice(0,showAll?16:5).map((c,i)=>(
                <div key={i} className={`flex items-center gap-2 rounded p-2 text-xs font-mono border ${i===0?"border-red-300 bg-red-50":"border-gray-200 bg-gray-50"}`}>
                  <span className={`w-5 h-5 rounded flex items-center justify-center text-xs font-bold ${i===0?"bg-red-600 text-white":"bg-gray-300 text-gray-700"}`}>{i+1}</span>
                  <span className="text-gray-700 w-20">{c.granulo}µm</span>
                  <span className="text-amber-600 w-8">{c.pct}%</span>
                  <span className="text-orange-600 w-10">{c.r1}:{c.r2}</span>
                  <span className="text-red-600">E:{c.E.toFixed(2)}</span>
                  <span className="text-orange-600">Rm:{c.Rm.toFixed(2)}</span>
                  <span className="text-amber-600 ml-auto">S:{c.score.toFixed(3)}</span>
                </div>
              ))}
            </div>
            <button onClick={()=>setShowAll(p=>!p)} className="mt-2 text-xs text-gray-500 hover:text-gray-800 font-mono underline">{showAll?"Afficher moins":"Afficher les 16 combinaisons"}</button>
          </Section>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// ONGLET 6 — RAPPORT SCIENTIFIQUE
// ══════════════════════════════════════════════════════════════════
function RapportTab() {
  const [copied,setCopied]=useState(false);
  const [granulo,setGranulo]=useState("90-250"); const [C,setC]=useState(40); const [r1,setR1]=useState(1); const [r2,setR2]=useState(1);
  const res = useMemo(()=>estimateProps(granulo,C,r1,r2),[granulo,C,r1,r2]);
  const masses = useMemo(()=>calcMasses(19.5,C,r1,r2,{resin:1.05,PM:2.70,FA:0.97}),[C,r1,r2]);

  const rapport = `═══════════════════════════════════════════════════
RAPPORT TECHNIQUE — COMPOSITE UPR/PM/FA
École Nationale Supérieure d'Arts et Métiers, Meknès
Année universitaire 2025/2026
═══════════════════════════════════════════════════

1. MATÉRIAUX ET FORMULATION
────────────────────────────
Matrice : Résine polyester insaturée (UPR) de marque Neste
 • Teneur en styrène : 32% en masse
 • Densité : 1.05 g/cm³

Charge 1 — Poudre de Marbre (PM) :
 • Composition : CaCO₃ à 98.6% (calcite)
 • Granulométrie sélectionnée : ${granulo} µm
 • Densité : 2.70 g/cm³

Charge 2 — Cendres Volantes (FA) :
 • Origine : Centrale thermique de Mohammedia
 • Composition : SiO₂ + Al₂O₃ (morphologie sphérique)
 • Densité : 0.97 g/cm³

Système catalytique :
 • Accélérateur : Octoate de Cobalt (NL-49P, Akzo Nobel) — 0.3% de m_résine
 • Initiateur : PMEC Butanox M-50 (Akzo Nobel) — 2.0% de m_résine

2. DOSAGE (V_éprouvette = 19.5 cm³)
──────────────────────────────────────
 Taux de charge global : C = ${C}%
 Ratio massique PM:FA = ${r1}:${r2}

 Densité composite calculée : ρ = ${masses.rhoC.toFixed(4)} g/cm³
 Masse totale M = ${masses.M.toFixed(3)} g
 • m_résine = ${masses.mRes.toFixed(3)} g  (${(masses.mRes/masses.M*100).toFixed(1)}%)
 • m_PM     = ${masses.mPM.toFixed(3)} g  (${(masses.mPM/masses.M*100).toFixed(1)}%)
 • m_FA     = ${masses.mFA.toFixed(3)} g  (${(masses.mFA/masses.M*100).toFixed(1)}%)
 • m_Cobalt = ${masses.mCob.toFixed(4)} g
 • m_PMEC   = ${masses.mPMEC.toFixed(3)} g

 Formule appliquée : ρ⁻¹ = w_rés/ρ_rés + w_PM/ρ_PM + w_FA/ρ_FA

3. PROCÉDÉ D'ÉLABORATION
─────────────────────────
Étape 1 — Séchage des charges :
 • Poudre de marbre : 80°C / 24h
 • Cendres volantes : 60°C / 24h
 (Objectif : éliminer l'humidité adsorbée qui inhibe la réticulation)

Étape 2 — Activation de la résine :
 • Peser m_résine = ${masses.mRes.toFixed(3)} g d'UPR
 • Ajouter ${masses.mCob.toFixed(4)} g d'octoate de cobalt (0.3%)
 • Agiter doucement jusqu'à homogénéité

Étape 3 — Dispersion des charges (ORDRE IMPÉRATIF) :
 ⚠ SÉCURITÉ : Ne JAMAIS mélanger cobalt et PMEC directement.
 1. Incorporer ${masses.mPM.toFixed(3)} g de PM en pluie fine sous agitation
 2. Incorporer ${masses.mFA.toFixed(3)} g de FA en pluie fine
 3. Agitation mécanique 5 min → bon mouillage des particules

Étape 4 — Initiation et moulage :
 • Ajouter ${masses.mPMEC.toFixed(3)} g de PMEC (déclenchement du pot-life)
 • Couler lentement dans les moules enduits de cire
 • Durcissement à température ambiante : 6 à 24 heures

4. PROPRIÉTÉS MÉCANIQUES ESTIMÉES
───────────────────────────────────
 (Modèle d'interpolation — Lhasnaoui et al. 2021 + correction FA)

 Module de Young (E)         : ${res.E.toFixed(2)} GPa
 Résistance à la rupture (Rm): ${res.Rm.toFixed(2)} MPa
 Ténacité (Kc)               : ${res.Kc.toFixed(1)} J/m²
 Résistance en flexion (σf)  : ${res.sf.toFixed(1)} MPa
 Déformation à rupture (ε)   : ${(res.Rm/(res.E*1000)*100).toFixed(4)} %

5. INTERPRÉTATION ET DISCUSSION
─────────────────────────────────
Le module de Young de ${res.E.toFixed(2)} GPa résulte de l'addition
des particules minérales rigides (CaCO₃, E ~ 80 GPa) dans la
matrice polymère plus souple. La loi de mélange prédit bien cette
tendance : E ↑ avec le taux de charge (Lhasnaoui, 2021).

La résistance Rm = ${res.Rm.toFixed(2)} MPa est conditionnée par
la qualité de l'interface matrice/charge. La granulométrie ${granulo} µm
favorise une surface spécifique ${granulo==="<90"?"élevée → meilleure liaison":"modérée → compromis rigidité/ténacité"}.

Les cendres volantes (FA, fraction ${(r2/(r1+r2)*100).toFixed(0)}%) améliorent
légèrement Rm grâce à leur géométrie sphérique qui limite les
concentrations de contraintes aux interfaces (pas d'arêtes vives).

6. TECHNIQUES DE CARACTÉRISATION RECOMMANDÉES
───────────────────────────────────────────────
 • Traction (norme ISO 527) : E, Rm, εrupture
 • Flexion 3 points (ISO 178) : σf
 • Charpy (ISO 179) : Résilience / Ténacité dynamique
 • MEB : morphologie fracture, distribution des charges
 • DRX : identification des phases (calcite, amorphe)
 • ATG : vérification du taux de charges réel

7. RÉFÉRENCES BIBLIOGRAPHIQUES
────────────────────────────────
[1] Lhasnaoui S. et al. (2021). Effects of powder concentration and 
    marble powder grain size on the performance of unsaturated 
    polyester resin/marble composite structures. Advances in 
    Materials and Processing Technologies. DOI: 10.1080/2374068X.2021.1945262
[2] ENSAM Meknès — Partie Expérimentale : Élaboration et 
    caractérisation d'un composite à matrice polyester renforcé 
    par des charges PM et FA. 2025/2026.
[3] Taguchi G. (1987). System of Experimental Design. 
    Quality Resources, New York.

═══════════════════════════════════════════════════
Généré par CompositeLab — ENSAM Meknès 2025/2026
═══════════════════════════════════════════════════`;

  const copy=()=>{navigator.clipboard.writeText(rapport);setCopied(true);setTimeout(()=>setCopied(false),2000);};

  const printReport = () => {
    const element = document.createElement("div");
    element.style.padding = "10px";
    element.style.backgroundColor = "#ffffff";
    element.innerHTML = `
      <style>
        .pdf-report {
          font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          color: #1f2937;
          line-height: 1.5;
          font-size: 13px;
        }
        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 2px solid #dc2626;
          padding-bottom: 12px;
          margin-bottom: 25px;
        }
        .logo-img {
          height: 50px;
          width: auto;
        }
        .header-title-block {
          text-align: right;
        }
        .header-title-block h1 {
          font-size: 18px;
          color: #dc2626;
          margin: 0;
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
        .header-title-block h2 {
          font-size: 13px;
          color: #4b5563;
          margin: 4px 0 0 0;
          font-weight: 600;
        }
        .header-subtitle {
          font-size: 11px;
          color: #9ca3af;
          margin-top: 3px;
        }
        .section {
          margin-bottom: 20px;
        }
        .section-title {
          font-size: 13px;
          font-weight: 700;
          color: #dc2626;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 4px;
          margin-bottom: 10px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin: 12px 0;
        }
        th, td {
          border: 1px solid #d1d5db;
          padding: 6px 10px;
          text-align: left;
        }
        th {
          background-color: #f9fafb;
          font-weight: 600;
          color: #374151;
        }
        .bold-label {
          font-weight: 600;
        }
        .alert-box {
          background-color: #fef2f2;
          border-left: 3px solid #ef4444;
          padding: 10px;
          font-size: 11px;
          color: #991b1b;
          margin: 15px 0;
          border-radius: 4px;
        }
        .signature-section {
          display: flex;
          justify-content: space-between;
          margin-top: 35px;
        }
        .signature-block {
          border-top: 1px dashed #9ca3af;
          width: 200px;
          text-align: center;
          padding-top: 6px;
          font-size: 11px;
          color: #4b5563;
        }
        .footer {
          margin-top: 40px;
          border-top: 1px solid #e5e7eb;
          padding-top: 10px;
          text-align: center;
          font-size: 10px;
          color: #9ca3af;
        }
        ol, ul {
          margin: 0;
          padding-left: 20px;
        }
        li {
          margin-bottom: 4px;
        }
        .page-break {
          page-break-before: always;
        }
      </style>
      <div class="pdf-report">
        <div class="header-container">
          <img src="/ensam_logo.png" class="logo-img" alt="ENSAM UMI Logo" />
          <div class="header-title-block">
            <h1>Rapport Technique</h1>
            <h2>Caractérisation & Formulation Composite</h2>
            <div class="header-subtitle">ENSAM Meknès • CompositeLab</div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">1. Matériaux et Formulation</div>
          <div style="margin-left: 5px;">
            <p style="margin: 3px 0;"><span class="bold-label">Matrice polymère :</span> Résine polyester insaturée (UPR) de marque Neste (teneur en styrène : 32% en masse, ρ = 1.05 g/cm³).</p>
            <p style="margin: 3px 0;"><span class="bold-label">Charge 1 — Poudre de Marbre (PM) :</span> Calcite CaCO₃ à 98.6%, granulométrie sélectionnée : <span class="bold-label">${granulo} µm</span> (ρ = 2.70 g/cm³).</p>
            <p style="margin: 3px 0;"><span class="bold-label">Charge 2 — Cendres Volantes (FA) :</span> Sphères silico-alumineuses SiO₂ + Al₂O₃ de Mohammedia (ρ = 0.97 g/cm³).</p>
            <p style="margin: 3px 0;"><span class="bold-label">Système catalytique :</span> Accélérateur Octoate de Cobalt (0.3%) & Initiateur PMEC Butanox M-50 (2.0%).</p>
          </div>
        </div>

        <div class="section">
          <div class="section-title">2. Dosage (Volume total = 19.5 cm³)</div>
          <p style="margin: 3px 5px;">Formulation avec un taux global de charge <span class="bold-label">C = ${C}%</span> et un ratio massique PM:FA de <span class="bold-label">${r1}:${r2}</span>.</p>
          <table>
            <thead>
              <tr>
                <th>Composant</th>
                <th>Proportion (%)</th>
                <th>Masse requise (g)</th>
                <th>Description / Rôle</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="bold-label">Résine UPR</td>
                <td>${(100 - C).toFixed(1)} %</td>
                <td class="bold-label">${masses.mRes.toFixed(3)} g</td>
                <td>Matrice polymère structurale</td>
              </tr>
              <tr>
                <td class="bold-label">Poudre de Marbre (PM)</td>
                <td>${(C * r1 / (r1 + r2)).toFixed(1)} %</td>
                <td class="bold-label">${masses.mPM.toFixed(3)} g</td>
                <td>Charge principale (rigidité, CaCO₃)</td>
              </tr>
              <tr>
                <td class="bold-label">Cendres Volantes (FA)</td>
                <td>${(C * r2 / (r1 + r2)).toFixed(1)} %</td>
                <td class="bold-label">${masses.mFA.toFixed(3)} g</td>
                <td>Co-charge (dispersion, ténacité)</td>
              </tr>
              <tr>
                <td class="bold-label">Octoate de Cobalt</td>
                <td>0.3% / résine</td>
                <td class="bold-label">${masses.mCob.toFixed(4)} g</td>
                <td>Accélérateur de réticulation</td>
              </tr>
              <tr>
                <td class="bold-label">PMEC (initiateur)</td>
                <td>2.0% / résine</td>
                <td class="bold-label">${masses.mPMEC.toFixed(3)} g</td>
                <td>Catalyseur de polymérisation (durcisseur)</td>
              </tr>
              <tr style="background-color: #f9fafb; font-weight: 600;">
                <td>Composite total</td>
                <td>100 %</td>
                <td>${masses.M.toFixed(3)} g</td>
                <td>Densité composite : ${masses.rhoC.toFixed(4)} g/cm³</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="alert-box">
          <span class="bold-label">⚠ CONSIGNE DE SÉCURITÉ MAJEURE :</span> Ne jamais mélanger le cobalt (accélérateur) et le PMEC (initiateur) sous forme pure. Toujours diluer l'octoate de cobalt dans la résine avant d'ajouter le PMEC pour éviter toute réaction exothermique explosive.
        </div>

        <div class="section">
          <div class="section-title">3. Procédé d'élaboration</div>
          <ol>
            <li><span class="bold-label">Séchage :</span> Poudre de marbre à 80°C pendant 24h et Cendres volantes à 60°C pendant 24h (élimination complète de l'humidité).</li>
            <li><span class="bold-label">Activation :</span> Homogénéiser les ${masses.mCob.toFixed(4)} g d'octoate de cobalt dans la résine UPR.</li>
            <li><span class="bold-label">Dispersion :</span> Ajouter les charges (PM puis FA) en pluie fine sous agitation mécanique rapide (5 minutes).</li>
            <li><span class="bold-label">Moulage :</span> Ajouter les ${masses.mPMEC.toFixed(3)} g de PMEC, mélanger doucement (1 min) et couler dans des moules enduits de cire. Temps de polymérisation : 24 heures.</li>
          </ol>
        </div>

        <div class="page-break"></div>

        <div class="section" style="margin-top: 15px;">
          <div class="section-title">4. Propriétés mécaniques estimées</div>
          <p style="margin: 3px 5px;">Propriétés calculées d'après les données expérimentales consolidées (Lhasnaoui et al., 2021) :</p>
          <table>
            <thead>
              <tr>
                <th>Propriété Physique & Mécanique</th>
                <th>Valeur estimée</th>
                <th>Unité</th>
                <th>Signification physique</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="bold-label">Module d'élasticité en flexion (E)</td>
                <td class="bold-label">${res.E.toFixed(2)}</td>
                <td>GPa</td>
                <td>Indicateur de rigidité structurelle</td>
              </tr>
              <tr>
                <td class="bold-label">Résistance maximale (Rm)</td>
                <td class="bold-label">${res.Rm.toFixed(2)}</td>
                <td>MPa</td>
                <td>Contrainte maximale avant rupture</td>
              </tr>
              <tr>
                <td class="bold-label">Contrainte limite de flexion (σf)</td>
                <td class="bold-label">${res.sf.toFixed(2)}</td>
                <td>MPa</td>
                <td>Résistance à l'essai de flexion 3 points</td>
              </tr>
              <tr>
                <td class="bold-label">Ténacité mécanique (Kc)</td>
                <td class="bold-label">${res.Kc.toFixed(1)}</td>
                <td>J/m²</td>
                <td>Résistance à la propagation de fissures</td>
              </tr>
              <tr>
                <td class="bold-label">Déformation maximale à la rupture (ε)</td>
                <td class="bold-label">${(res.Rm / (res.E * 1000) * 100).toFixed(4)}</td>
                <td>%</td>
                <td>Capacité de déformation élastique</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="section">
          <div class="section-title">5. Interprétation et discussion technique</div>
          <p style="margin: 5px 0;">Le module d'élasticité de <span class="bold-label">${res.E.toFixed(2)} GPa</span> découle directement de l'ajout des particules de CaCO₃ qui agissent comme phase rigide au sein de la matrice polymère souple (loi des mélanges). La résistance à la flexion obtenue de <span class="bold-label">${res.sf.toFixed(2)} MPa</span> témoigne d'une adhésion interfacial solide renforcée par la granulométrie contrôlée de ${granulo} µm.</p>
          <p style="margin: 5px 0;">La substitution partielle des charges par les cendres volantes (FA) améliore significativement la ténacité du composite (Kc = <span class="bold-label">${res.Kc.toFixed(1)} J/m²</span>) par rapport aux formulations contenant uniquement de la poudre de marbre. Cela est attribué à la morphologie sphérique lisse des cendres volantes qui limite les concentrations locales de contrainte.</p>
        </div>

        <div class="section">
          <div class="section-title">6. Recommandations de caractérisation</div>
          <ul style="margin-top: 5px;">
            <li>Réaliser des essais de flexion 3 points selon la norme <span class="bold-label">ISO 178</span> pour confirmer la valeur de σf.</li>
            <li>Effectuer des essais Charpy (<span class="bold-label">ISO 179</span>) pour corréler la ténacité Kc théorique.</li>
            <li>Observer les faciès de rupture au <span class="bold-label">MEB</span> pour analyser la cohésion matrice/charge.</li>
          </ul>
        </div>

        <div class="signature-section">
          <div class="signature-block">
            <p style="margin: 0 0 30px 0;">Opérateur (Étudiant)</p>
            <p style="margin: 0; font-weight: 600;">Département Matériaux</p>
          </div>
          <div class="signature-block">
            <p style="margin: 0 0 30px 0;">Superviseur (Enseignant-Chercheur)</p>
            <p style="margin: 0; font-weight: 600;">ENSAM Meknès</p>
          </div>
        </div>

        <div class="footer">
          <p>École Nationale Supérieure d'Arts et Métiers de Meknès • Université Moulay Ismaïl</p>
          <p>Généré automatiquement par CompositeLab le ${new Date().toLocaleDateString()}</p>
        </div>
      </div>
    `;

    const opt = {
      margin:       15,
      filename:     `Rapport_Technique_Composite_${C}pct_PM_${granulo}um.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, logging: false },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    if (window.html2pdf) {
      window.html2pdf().set(opt).from(element).save();
    } else {
      const printWindow = window.open("", "_blank");
      printWindow.document.write(element.innerHTML);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 500);
    }
  };

  return (
    <div className="grid grid-cols-5 gap-4">
      <div className="col-span-2">
        <Section title="Paramètres du rapport" icon={FileText}>
          <Sel label="Granulométrie PM" value={granulo} onChange={setGranulo} options={[
            {v:"random",l:"Aléatoire"},{v:"<90",l:"< 90 µm"},{v:"90-250",l:"90-250 µm"},{v:"250-710",l:"250-710 µm"},
          ]}/>
          <div className="grid grid-cols-3 gap-2 mt-3">
            <Inp label="C (%)" value={C} onChange={setC} min={10} max={60}/>
            <Inp label="r₁ (PM)" value={r1} onChange={setR1} min={0}/>
            <Inp label="r₂ (FA)" value={r2} onChange={setR2} min={0}/>
          </div>
        </Section>
        <div className="flex flex-col gap-2 mb-3">
          <button onClick={copy} className="w-full flex items-center justify-center gap-2 bg-white hover:bg-gray-100 border border-gray-300 text-gray-700 font-mono text-xs py-2 px-3 rounded transition-colors">
            {copied?<><Check size={12}/> Copié !</>:<><Copy size={12}/> Copier le texte brut</>}
          </button>
          <button onClick={printReport} className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 border border-red-600 text-white font-mono text-xs py-2 px-3 rounded transition-colors shadow-sm">
            <FileText size={12}/> Télécharger en PDF
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <KPI label="E estimé" value={res.E} unit="GPa" color="red"/>
          <KPI label="Rm estimé" value={res.Rm} unit="MPa" color="orange"/>
        </div>
      </div>
      <div className="col-span-3">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 h-full">
          <pre className="text-xs font-mono text-gray-700 whitespace-pre-wrap overflow-auto max-h-[520px] leading-relaxed">{rapport}</pre>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// COMPOSANT PRINCIPAL
// ══════════════════════════════════════════════════════════════════
const TABS = [
  {id:"dosage", label:"Dosage", Icon:Calculator},
  {id:"flexion",label:"Flexion", Icon:Layers},
  {id:"taguchi",label:"Taguchi L16", Icon:Table2},
  {id:"optim",  label:"Optimiseur", Icon:Target},
  {id:"rapport",label:"Rapport", Icon:FileText},
];

export default function CompositeLab() {
  const [tab,setTab]=useState("dosage");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-4" style={{fontFamily:"'Courier New', Courier, monospace"}}>
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="mb-6 border-b border-gray-200 pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <ENSAMLogo />
              <div>
                <h1 className="text-2xl font-bold tracking-tight font-mono" style={{background:'linear-gradient(90deg, #dc2626, #ea580c, #d97706)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent'}}>
                  CompositeLab
                </h1>
                <p className="text-xs text-gray-500 font-mono mt-1">
                  Élaboration & caractérisation — Composite UPR / Poudre de Marbre / Cendres Volantes
                </p>
                <p className="text-xs text-gray-400 font-mono">
                  ENSAM Meknès · 2025/2026 · Basé sur Lhasnaoui et al. (2021) + Plan Taguchi L16
                </p>
              </div>
            </div>
            <div className="flex gap-2 text-xs font-mono">
              <span className="px-2 py-1 bg-white border border-gray-200 rounded text-gray-600 shadow-sm">ρ_UPR = 1.05</span>
              <span className="px-2 py-1 bg-white border border-gray-200 rounded text-gray-600 shadow-sm">ρ_PM = 2.70</span>
              <span className="px-2 py-1 bg-white border border-gray-200 rounded text-gray-600 shadow-sm">ρ_FA = 0.97</span>
            </div>
          </div>
        </div>
        {/* NAVIGATION */}
        <div className="flex gap-1 mb-6 overflow-x-auto">
          {TABS.map(({id,label,Icon})=>(
            <button key={id} onClick={()=>setTab(id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded font-mono text-xs whitespace-nowrap transition-all ${
                tab===id
                  ?"bg-red-600 border border-red-600 text-white shadow-sm"
                  :"bg-white border border-gray-200 text-gray-600 hover:border-red-300 hover:text-red-600 shadow-sm"
              }`}>
              <Icon size={12}/>{label}
            </button>
          ))}
        </div>
        {/* CONTENU */}
        <div>
          {tab==="dosage"  &&<DosageTab/>}
          {tab==="flexion" &&<FlexionTab/>}
          {tab==="taguchi" &&<TaguchiTab/>}
          {tab==="optim"   &&<OptimizerTab/>}
          {tab==="rapport" &&<RapportTab/>}
        </div>
        {/* FOOTER */}
        <div className="mt-6 pt-3 border-t border-gray-200 text-xs text-gray-400 font-mono flex justify-between">
          <span>Données expérimentales : Lhasnaoui et al., Advances in Materials and Processing Technologies, 2021</span>
          <span>ENSAM Meknès — LEHMOUCH Haitam</span>
        </div>
      </div>
    </div>
  );
}
