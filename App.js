import React, { useRef } from 'react';

export default function GraphicalAbstract() {
  const colors = {
    navy: '#1a3a5c',
    teal: '#00897b',
    lightGray: '#f0f2f5',
    red: '#e53935',
    white: '#ffffff',
    darkGray: '#555555',
    mediumGray: '#999999',
    orange: '#ff9800',
    yellow: '#ffc107',
    green: '#43a047'
  };

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '1920px',
        margin: '0 auto',
        background: '#ffffff',
        aspectRatio: '16 / 9'
      }}
    >
      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}
      >

        {/* Main architecture container (left side) */}
        <g id="architecture">
          {/* ========== TOP TIER: NON-RT RIC / SMO ========== */}
          {/* ========== TOP TIER: NON-RT RIC / SMO ========== */}
<rect
  x="200"
  y="190"
  width="940"
  height="300"
  fill="none"
  stroke={colors.navy}
  strokeWidth="3"
  rx="8"
/>
<text x="215" y="215" fill={colors.navy} fontSize="16" fontWeight="bold">
  NON-RT RIC / SMO
</text>

{/* Database */}
<rect
  x="220"
  y="235"
  width="210"
  height="100"
  fill={colors.lightGray}
  stroke={colors.navy}
  strokeWidth="1.5"
  rx="4"
/>
<text x="325" y="259" textAnchor="middle" fill={colors.navy} fontSize="18" fontWeight="bold">
  Database 
</text>
<text x="325" y="320" textAnchor="middle" fill={colors.navy} fontSize="13">
  Store Explanations
</text>


<g transform="translate(305, 280)">
  <ellipse cx="20" cy="0" rx="18" ry="6" fill="none" stroke={colors.navy} strokeWidth="2" />
  <line x1="2" y1="0" x2="2" y2="16" stroke={colors.navy} strokeWidth="2" />
  <line x1="38" y1="0" x2="38" y2="16" stroke={colors.navy} strokeWidth="2" />
  <ellipse cx="20" cy="16" rx="18" ry="6" fill="none" stroke={colors.navy} strokeWidth="2" />
</g>

{/* Offline Model Training */}
<rect
  x="220"
  y="350"
  width="210"
  height="110"
  fill={colors.lightGray}
  stroke={colors.navy}
  strokeWidth="1.5"
  rx="4"
/>
<text x="325" y="372" textAnchor="middle" fill={colors.navy} fontSize="13" fontWeight="bold">
  Offline Model
</text>
<text x="325" y="388" textAnchor="middle" fill={colors.navy} fontSize="13" fontWeight="bold">
  Training
</text>

{/* Simple neural network icon */}
{/* Improved neural network icon */}
<g transform="translate(252, 403)">
  {/* Connections: input -> hidden */}
  <line x1="24" y1="8"  x2="64" y2="2"  stroke="#b7c0cb" strokeWidth="1.1" />
  <line x1="24" y1="8"  x2="64" y2="16" stroke="#b7c0cb" strokeWidth="1.1" />
  <line x1="24" y1="8"  x2="64" y2="30" stroke="#b7c0cb" strokeWidth="1.1" />
  <line x1="24" y1="8"  x2="64" y2="44" stroke="#b7c0cb" strokeWidth="1.1" />

  <line x1="24" y1="26" x2="64" y2="2"  stroke="#b7c0cb" strokeWidth="1.1" />
  <line x1="24" y1="26" x2="64" y2="16" stroke="#b7c0cb" strokeWidth="1.1" />
  <line x1="24" y1="26" x2="64" y2="30" stroke="#b7c0cb" strokeWidth="1.1" />
  <line x1="24" y1="26" x2="64" y2="44" stroke="#b7c0cb" strokeWidth="1.1" />

  <line x1="24" y1="44" x2="64" y2="2"  stroke="#b7c0cb" strokeWidth="1.1" />
  <line x1="24" y1="44" x2="64" y2="16" stroke="#b7c0cb" strokeWidth="1.1" />
  <line x1="24" y1="44" x2="64" y2="30" stroke="#b7c0cb" strokeWidth="1.1" />
  <line x1="24" y1="44" x2="64" y2="44" stroke="#b7c0cb" strokeWidth="1.1" />

  {/* Connections: hidden -> output */}
  <line x1="76" y1="2"  x2="116" y2="14" stroke="#b7c0cb" strokeWidth="1.1" />
  <line x1="76" y1="16" x2="116" y2="14" stroke="#b7c0cb" strokeWidth="1.1" />
  <line x1="76" y1="30" x2="116" y2="32" stroke="#b7c0cb" strokeWidth="1.1" />
  <line x1="76" y1="44" x2="116" y2="32" stroke="#b7c0cb" strokeWidth="1.1" />

  {/* Input layer */}
  <circle cx="18" cy="8" r="6" fill={colors.navy} />
  <circle cx="18" cy="26" r="6" fill={colors.navy} />
  <circle cx="18" cy="44" r="6" fill={colors.navy} />

  {/* Hidden layer */}
  <circle cx="70" cy="2" r="6" fill={colors.teal} />
  <circle cx="70" cy="16" r="6" fill={colors.teal} />
  <circle cx="70" cy="30" r="6" fill={colors.teal} />
  <circle cx="70" cy="44" r="6" fill={colors.teal} />

  {/* Output layer */}
  <circle cx="122" cy="14" r="6" fill={colors.navy} />
  <circle cx="122" cy="32" r="6" fill={colors.navy} />

  {/* Small output glow rings substitute with outlines */}
  <circle cx="122" cy="14" r="8.5" fill="none" stroke={colors.navy} strokeWidth="1" opacity="0.28" />
  <circle cx="122" cy="32" r="8.5" fill="none" stroke={colors.navy} strokeWidth="1" opacity="0.28" />
</g>

{/* rApp: XAI + LLM expanded */}
<rect
  x="460"
  y="235"
  width="650"
  height="225"
  fill={colors.white}
  stroke={colors.teal}
  strokeWidth="2.5"
  rx="4"
/>
<text x="475" y="258" fill={colors.teal} fontSize="15" fontWeight="bold">
  rApp: XAI + LLM
</text>

{/* SHAP & LIME box */}
<rect
  x="480"
  y="275"
  width="610"
  height="82"
  fill={colors.lightGray}
  stroke={colors.navy}
  strokeWidth="1.5"
  rx="3"
/>
<circle cx="585" cy="290" r="13" fill={colors.teal} />
          <text x="585" y="296" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">
          5</text>
<text x="785" y="293" textAnchor="middle" fill={colors.navy} fontSize="18" fontWeight="bold">
  Local & Global Explanations — SHAP &amp; LIME
</text>

{/* Bar chart for SHAP */}
<g transform="translate(505, 302)">
  <text x="0" y="10" fill={colors.navy} fontSize="11">
    ul_bitrate
  </text>
  <rect x="95" y="-2" width="350" height="14" fill={colors.red} rx="2" />

  <text x="0" y="30" fill={colors.navy} fontSize="11">
    ul_tx_errors
  </text>
  <rect x="95" y="18" width="220" height="14" fill={colors.orange} rx="2" />

  <text x="0" y="50" fill={colors.navy} fontSize="11">
    cqi
  </text>
  <rect x="95" y="38" width="120" height="14" fill={colors.yellow} rx="2" />
</g>

{/* LLM box */}
<rect
  x="480"
  y="370"
  width="610"
  height="72"
  fill={colors.lightGray}
  stroke={colors.navy}
  strokeWidth="1.5"
  rx="3"
/>
<circle cx="628" cy="384" r="13" fill={colors.teal} />
          <text x="628" y="390" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">
          6</text>
<text x="785" y="389" textAnchor="middle" fill={colors.navy} fontSize="18" fontWeight="bold">
  Natural Language Insights — LLM
</text>

{/* rApp -> Database connection */}
<polyline
  points="480,415 453,415 453,295 430,295"
  fill="none"
  stroke={colors.navy}
  strokeWidth="2"
  strokeLinejoin="round"
  strokeLinecap="round"
  markerEnd="url(#arrowhead-navy)"
/>

{/* Chat bubble with text */}
<g transform="translate(505, 402)">
<rect x="0" y="0" width="560" height="28" fill="white" stroke={colors.teal} strokeWidth="1.8" rx="6" />
  <text x="10" y="12" fill={colors.navy} fontSize="9.2" fontStyle="italic">
    ⚠ UE2 shows abnormal uplink burst. Likely DDoS.
  </text>
  <text x="10" y="23" fill={colors.navy} fontSize="9.2" fontStyle="italic">
    → Apply rate-limiting on UE2.
  </text>
</g>

          {/* ========== MIDDLE TIER: NEAR-RT RIC ========== */}
          <rect
            x="200"
            y="520"
            width="940"
            height="210"
            fill="none"
            stroke={colors.teal}
            strokeWidth="3"
            rx="8"
          />
          <text x="215" y="545" fill={colors.teal} fontSize="16" fontWeight="bold">
            NEAR-RT RIC
          </text>

          {/* xApp: IDS module */}
          <rect
            x="220"
            y="565"
            width="900"
            height="145"
            fill={colors.white}
            stroke={colors.teal}
            strokeWidth="2"
            rx="4"
          />
          <text x="235" y="588" fill={colors.navy} fontSize="15" fontWeight="bold">
            xApp: IDS
          </text>

          {/* Preprocessing box */}
<rect
  x="240"
  y="605"
  width="400"
  height="90"
  fill={colors.lightGray}
  stroke={colors.navy}
  strokeWidth="1.5"
  rx="3"
/>
<circle cx="365" cy="619" r="13" fill={colors.teal} />
<text x="365" y="623" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">
2</text>
<text x="440" y="623" textAnchor="middle" fill={colors.navy} fontSize="18" fontWeight="bold">
Preprocessing
</text>

{/* Step 1: Raw KPMs */}
<rect x="255" y="635" width="95" height="42" fill="white" stroke={colors.navy} strokeWidth="1.2" rx="3" />
<text x="302.5" y="648" textAnchor="middle" fill={colors.navy} fontSize="11" fontWeight="bold">
  Raw KPMs
</text>
<line x1="270" y1="658" x2="335" y2="658" stroke={colors.mediumGray} strokeWidth="1"/>
<line x1="270" y1="665" x2="335" y2="665" stroke={colors.mediumGray} strokeWidth="1"/>
<line x1="270" y1="673" x2="335" y2="673" stroke={colors.mediumGray} strokeWidth="1"/>

{/* Arrow 1 */}
<line
  x1="350"
  y1="656"
  x2="390"
  y2="656"
  stroke={colors.teal}
  strokeWidth="2"
  markerEnd="url(#arrowhead-teal-small)"
/>

{/* Step 2: Normalize  */}
<rect x="390" y="635" width="100" height="42" fill="white" stroke={colors.navy} strokeWidth="1.2" rx="3" />
<text x="440" y="652" textAnchor="middle" fill={colors.navy} fontSize="10" fontWeight="bold">
  1. Extract Window
</text>
<text x="440" y="665" textAnchor="middle" fill={colors.navy} fontSize="10" fontWeight="bold">
  2. Normalize
</text>


{/* Arrow 2 */}
<line
  x1="490"
  y1="656"
  x2="530"
  y2="656"
  stroke={colors.teal}
  strokeWidth="2"
  markerEnd="url(#arrowhead-teal-small)"
/>

{/* Step 3: Sequence tensor */}
<rect x="530" y="635" width="95" height="42" fill="white" stroke={colors.navy} strokeWidth="1.2" rx="3" />
<text x="577.5" y="648" textAnchor="middle" fill={colors.navy} fontSize="10" fontWeight="bold">
  Sequence Tensor
</text>

{/* tiny matrix icon */}
<rect x="548" y="654" width="58" height="16" fill="none" stroke={colors.navy} strokeWidth="0.8"/>
<line x1="548" y1="659.3" x2="606" y2="659.3" stroke={colors.navy} strokeWidth="0.8"/>
<line x1="548" y1="664.6" x2="606" y2="664.6" stroke={colors.navy} strokeWidth="0.8"/>
<line x1="567.3" y1="654" x2="567.3" y2="670" stroke={colors.navy} strokeWidth="0.8"/>
<line x1="586.6" y1="654" x2="586.6" y2="670" stroke={colors.navy} strokeWidth="0.8"/>


          {/* LSTM box */}
          <rect
            x="680"
            y="605"
            width="400"
            height="90"
            fill={colors.lightGray}
            stroke={colors.navy}
            strokeWidth="1.5"
            rx="3"
          />
          <circle cx="772" cy="619" r="13" fill={colors.teal} />
          <text x="772" y="625" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">
          3</text>
          <text x="910" y="625" textAnchor="middle" fill={colors.navy} fontSize="18" fontWeight="bold">
          Sequence Prediction — LSTM
          </text>

          {/* LSTM chain nodes */}
          <g transform="translate(720, 640)">
            <rect x="0" y="0" width="80" height="40" fill={colors.white} stroke={colors.navy} strokeWidth="1.5" rx="2" />
            <text x="40" y="12" textAnchor="middle" fill={colors.navy} fontSize="13">
              T₋₂
            </text>
            <rect x="10" y="20" width="6" height="15" fill={colors.teal} />
            <rect x="20" y="17" width="6" height="18" fill={colors.teal} />
            <rect x="30" y="23" width="6" height="12" fill={colors.teal} />
            <rect x="40" y="19" width="6" height="16" fill={colors.teal} />
            <rect x="50" y="21" width="6" height="14" fill={colors.teal} />
            <rect x="60" y="18" width="6" height="17" fill={colors.teal} />

            <line x1="80" y1="20" x2="120" y2="20" stroke={colors.navy} strokeWidth="2" markerEnd="url(#arrowhead-navy)" />

            <rect x="120" y="0" width="80" height="40" fill={colors.white} stroke={colors.navy} strokeWidth="1.5" rx="2" />
            <text x="160" y="12" textAnchor="middle" fill={colors.navy} fontSize="13">
              T₋₁
            </text>
            <rect x="130" y="18" width="6" height="17" fill={colors.teal} />
            <rect x="140" y="21" width="6" height="14" fill={colors.teal} />
            <rect x="150" y="19" width="6" height="16" fill={colors.teal} />
            <rect x="160" y="16" width="6" height="19" fill={colors.teal} />
            <rect x="170" y="20" width="6" height="15" fill={colors.teal} />
            <rect x="180" y="22" width="6" height="13" fill={colors.teal} />

            <line x1="200" y1="20" x2="240" y2="20" stroke={colors.navy} strokeWidth="2" markerEnd="url(#arrowhead-navy)" />


            <rect x="240" y="0" width="80" height="40" fill={colors.white} stroke={colors.navy} strokeWidth="1.5" rx="2" />
            <text x="280" y="12" textAnchor="middle" fill={colors.navy} fontSize="13">
              T₀
            </text>
            <rect x="250" y="20" width="6" height="15" fill={colors.teal} />
            <rect x="260" y="17" width="6" height="18" fill={colors.teal} />
            <rect x="270" y="22" width="6" height="13" fill={colors.teal} />
            <rect x="280" y="15" width="6" height="20" fill={colors.teal} />
            <rect x="290" y="19" width="6" height="16" fill={colors.teal} />
            <rect x="300" y="21" width="6" height="14" fill={colors.teal} />
          </g>

          {/* Output badges below LSTM */}
          <rect x="855" y="573" width="150" height="25" fill={colors.red} rx="12" />
          <text x="875" y="590" fill="white" fontSize="12" fontWeight="bold">
            ⚠ DDoS Detected
          </text>

          {/* Downward arrow from top tier */}
          <polyline
            points="330,460 330,500 420,500 420,600"
            fill="none"
            stroke={colors.mediumGray}
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            markerEnd="url(#arrowhead-gray)"
          />
          <circle cx="400" cy="545" r="13" fill={colors.mediumGray} />
          <text x="400" y="550" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">
          0</text>
          <text x="430" y="540" fill={colors.mediumGray} fontSize="18">
             Update Model Weights
          </text>
          <text x="430" y="557" fill={colors.mediumGray} fontSize="18">
          (A1 Interface)
          </text>

          {/* Upward arrow to top tier */}
          <line x1="850" y1="605" x2="850" y2="490" stroke={colors.navy} strokeWidth="3" markerEnd="url(#arrowhead-navy)" />
          <circle cx="825" cy="540" r="13" fill={colors.teal} />
          <text x="825" y="545" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">
          4</text>
          <text x="860" y="540" fill={colors.navy} fontSize="18">
            Prediction Output & Input Data
          </text>
          <text x="860" y="560" fill={colors.navy} fontSize="18" fontStyle="italic">
            (A1 Interface)
          </text>

          {/* ========== BOTTOM TIER: RAN EDGE ========== */}
          <rect x="200" y="750" width="940" height="240" fill={colors.lightGray} stroke="none" rx="4" />
          <text x="215" y="775" fill={colors.navy} fontSize="18" fontWeight="bold">
            RAN EDGE
          </text>

          {/* UE1 */}
          <g transform="translate(245, 770)">
            <rect x="0" y="10" width="30" height="50" fill={colors.navy} stroke={colors.navy} strokeWidth="2" rx="4" />
            <rect x="2" y="13" width="26" height="40" fill="white" rx="1" />
            <rect x="10" y="11" width="10" height="1" fill="white" rx="0.5" />
          </g>
          <text x="290" y="810" fill={colors.navy} fontSize="18" fontWeight="bold">
            UE1
          </text>

          {/* UE2 */}
          <g transform="translate(245, 850)">
            <rect x="0" y="0" width="30" height="50" fill={colors.red} stroke={colors.red} strokeWidth="2" rx="4" />
            <rect x="2" y="3" width="26" height="40" fill="white" rx="1" />
            <rect x="10" y="1" width="10" height="1" fill="white" rx="0.5" />
          </g>
          <text x="280" y="870" fill={colors.red} fontSize="18" fontWeight="bold">
          ⚠ UE2
          </text>

          {/* UE3 */}
          <g transform="translate(245, 930)">
            <rect x="0" y="0" width="30" height="50" fill={colors.navy} stroke={colors.navy} strokeWidth="2" rx="4" />
            <rect x="2" y="3" width="26" height="40" fill="white" rx="1" />
            <circle cx="15" cy="47" r="1.5" fill={colors.navy} />
            <rect x="10" y="1" width="10" height="1" fill="white" rx="0.5" />
          </g>
          <text x="287" y="960" fill={colors.navy} fontSize="18" fontWeight="bold">
            UE3
          </text>

          {/* RU */}
          <rect x="420" y="855" width="80" height="60" fill={colors.darkGray} rx="2" />
          <text x="460" y="892" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">
            RU
          </text>

          {/* Lines from each UE to RU */}
          <line x1="275" y1="802" x2="420" y2="883" stroke={colors.navy} strokeWidth="2" />
          <line x1="275" y1="883" x2="420" y2="883" stroke={colors.red} strokeWidth="2" />
          <line x1="275" y1="950" x2="420" y2="883" stroke={colors.navy} strokeWidth="2" />

          {/* O-FH */}
          <line x1="500" y1="885" x2="582" y2="885" stroke={colors.darkGray} strokeWidth="2" markerEnd="url(#arrowhead-gray)" />
          <text x="541" y="865" textAnchor="middle" fill={colors.mediumGray} fontSize="18" fontStyle="italic">
            O-FH
          </text>

          {/* DU */}
          <rect x="580" y="855" width="80" height="60" fill={colors.darkGray} rx="2" />
          <text x="620" y="892" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">
            DU
          </text>

          {/* F1 */}
          <line x1="660" y1="885" x2="760" y2="885" stroke={colors.darkGray} strokeWidth="2" markerEnd="url(#arrowhead-gray)" />
          <text x="710" y="865" textAnchor="middle" fill={colors.mediumGray} fontSize="18" fontStyle="italic">
            F1
          </text>

          {/* E2 Nodes dashed box */}
          <rect
            x="760"
            y="780"
            width="330"
            height="190"
            fill="none"
            stroke={colors.mediumGray}
            strokeWidth="2"
            strokeDasharray="6,4"
            rx="4"
          />
          <text x="770" y="805" fill={colors.mediumGray} fontSize="20" fontWeight="bold">
            E2 Nodes
          </text>

          {/* CU Box */}
          <rect x="780" y="820" width="290" height="130" fill={colors.navy} stroke="none" rx="3" />
          <text x="925" y="845" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">
            CU — Extract UE KPMs
          </text>

          {/* Mini KPI panel inside CU */}
          <rect
            x="800"
            y="860"
            width="250"
            height="76"
            fill="rgba(255,255,255,0.06)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
            rx="4"
          />

          <text x="808" y="877" fill="white" fontSize="8" opacity="0.85">
            UL bitrate
          </text>
          <text x="808" y="891" fill="white" fontSize="8" opacity="0.85">
            DL bitrate
          </text>
          <text x="808" y="905" fill="white" fontSize="8" opacity="0.85">
            CQI
          </text>
          <text x="808" y="919" fill="white" fontSize="8" opacity="0.85">
            UL tx
          </text>
          <text x="808" y="933" fill="white" fontSize="8" opacity="0.85">
            DL tx
          </text>

          <line x1="870" y1="872" x2="1038" y2="872" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
          <line x1="870" y1="886" x2="1038" y2="886" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
          <line x1="870" y1="900" x2="1038" y2="900" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
          <line x1="870" y1="914" x2="1038" y2="914" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
          <line x1="870" y1="928" x2="1038" y2="928" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />

          <polyline
            points="870,872 885,868 900,875 915,864 930,879 945,866 960,870 975,862 990,876 1005,867 1020,872 1035,869"
            fill="none"
            stroke={colors.red}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="870,886 885,883 900,889 915,881 930,892 945,884 960,887 975,880 990,891 1005,885 1020,888 1035,886"
            fill="none"
            stroke={colors.orange}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="870,900 885,898 900,903 915,896 930,905 945,899 960,901 975,895 990,904 1005,898 1020,902 1035,900"
            fill="none"
            stroke={colors.yellow}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="870,914 885,910 900,917 915,909 930,920 945,912 960,915 975,908 990,918 1005,911 1020,916 1035,913"
            fill="none"
            stroke={colors.teal}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="870,928 885,925 900,931 915,923 930,934 945,926 960,929 975,922 990,932 1005,926 1020,930 1035,928"
            fill="none"
            stroke={colors.green}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Upward arrow from CU with label ① */}
          <polyline
            points="920,820 920,765 450,765 450,710"
            fill="none"
            stroke={colors.teal}
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
            markerEnd="url(#arrowhead-teal)"
          />
          <circle cx="515" cy="780" r="13" fill={colors.teal} />
          <text x="515" y="785" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">
            1
          </text>
          <text x="530" y="785" fill={colors.teal} fontSize="18">
            Send KPMs via E2 interface
          </text>
        </g>

        {/* Vertical separator */}
        <line x1="1200" y1="185" x2="1200" y2="1000" stroke={colors.mediumGray} strokeWidth="1" strokeDasharray="4,4" />

        

        {/* Arrow definitions */}
        <defs>
          <marker id="arrowhead-teal-small" markerWidth="6" markerHeight="6" refX="5" refY="2" orient="auto">
            <polygon points="0 0, 6 2, 0 4" fill={colors.teal} />
          </marker>
          <marker id="arrowhead-navy" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill={colors.navy} />
          </marker>
          <marker id="arrowhead-teal" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill={colors.teal} />
          </marker>
          <marker id="arrowhead-gray" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill={colors.darkGray} />
          </marker>
          <marker id="arrowhead-navy-up" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 6, 10 3, 0 0" fill={colors.navy} />
          </marker>
        </defs>
      </svg>
    </div>
  );
}