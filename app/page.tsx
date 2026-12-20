'use client';
import { useState } from 'react';

const openers = [
  (n:string)=>`${n} గాడి గురించి మాట్లాడాలంటే ముందు ఒక disclaimer కావాలి…`,
  (n:string)=>`ఒరేయ్ ${n}… నీ confidence కి ఒక నమస్కారం రా!`,
  (n:string)=>`${n} అనే పేరు వినగానే Google కూడా “నాకు తెలియదు” అంటుంది రా!`,
  (n:string)=>`అబ్బా ${n} బాబు… నీ range చూస్తే calculator కూడా hang అవుతుంది!`,
  (n:string)=>`${n} గాడి life ఒక సినిమా అయితే… interval కే audience వెళ్లిపోతారు!`
];
const habitLines = [
  (t:string)=>`నీ ${t} చూసి చూస్తే patience కి కూడా resignation ఇవ్వాలనిపిస్తుంది రా!`,
  (t:string)=>`${t} విషయంలో నీ dedication చూస్తే పనికొచ్చే పనుల్లో కూడా అంతే ఉంటే బాగుండేది!`,
  (t:string)=>`నీ ${t} ఒక talent కాదు రా… society కి నువ్విచ్చిన చిన్న పరీక్ష!`,
  (t:string)=>`${t} చేస్తున్నప్పుడు నీ brain airplane mode లోకి వెళ్తుందా ఏంటి?`,
  (t:string)=>`నీ ${t} కి ఒకే ఒక్క solution ఉంది: restart కొట్టు రా బాబూ!`
];
const endings = [
  "నిన్ను మార్చడం కష్టం కాదు రా… ముందు నీకు update available అని notification రావాలి! 😂",
  "నీ మీద roast చేయడం కూడా workout లాంటిదే… ఇంత content ఎక్కడ దొరుకుతుంది రా! 💀",
  "ఇంతటితో ఆపేస్తున్నా… ఇంకా చెప్తే నీ confidence కి insurance claim పెట్టాలి! 🔥",
  "నువ్వు unique రా… ఎందుకంటే ఇలాంటి sample మళ్లీ తయారు చేయకూడదని nature నిర్ణయించుకుంది! 😂"
];
const fillers = [
  "నీ logic కి ఒక separate operating system కావాలి రా.",
  "నువ్వు entry ఇస్తే background music కాదు… warning sound రావాలి.",
  "నీ planning చూస్తే calendar కూడా dates మార్చుకోవాలనుకుంటుంది.",
  "నీ speed కి snail కూడా overtaking చేసి horn కొడుతుంది.",
  "నీ మాటలు వింటే silence ఎంత విలువైనదో అర్థమవుతుంది.",
  "నీ confidence మాత్రం 5G… performance మాత్రం emergency network.",
  "నీ decisions చూసి coin toss కూడా safe option అనిపిస్తుంది.",
  "నువ్వు serious గా ఉన్నా comedy వస్తుంది… అదే నీ అసలైన gift."
];
const styles = ["మాస్ roast 🔥","ఫ్రెండ్ roast 😂","సావేజ్ roast 💀"];
function shuffle<T,>(a:T[]) { const b=[...a]; for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];} return b; }

export default function Home() {
  const [name,setName] = useState('');
  const [nickname,setNickname] = useState('');
  const [age,setAge] = useState('');
  const [traits,setTraits] = useState('');
  const [photo,setPhoto] = useState('');
  const [style,setStyle] = useState(styles[0]);
  const [roast,setRoast] = useState('');
  const [error,setError] = useState('');

  function choosePhoto(file?:File) {
    if(!file) return;
    if(!file.type.startsWith('image/')) {setError('Image file matrame upload cheyyi.');return;}
    if(file.size>5*1024*1024){setError('Photo 5MB lopu undali.');return;}
    const reader=new FileReader(); reader.onload=()=>setPhoto(String(reader.result)); reader.readAsDataURL(file); setError('');
  }
  function generate() {
    setError(''); setRoast('');
    if(!name.trim()||!traits.trim()){setError('Name and details fill cheyyi.');return;}
    const n=nickname.trim()||name.trim();
    const bits=traits.split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);
    const chosen=shuffle(fillers).slice(0, style===styles[2]?5:3);
    const lines=[
      shuffle(openers)[0](n),
      ...shuffle(bits).slice(0,Math.min(bits.length,3)).map(x=>shuffle(habitLines)[0](x)),
      ...chosen
    ];
    if(age.trim()) lines.push(`${age} years age వచ్చేసింది… కానీ maturity ఇంకా “coming soon” లోనే ఉందా రా?`);
    if(style===styles[2]) lines.push("నీ attitude కి అద్దె కట్టాలి రా… అంత పెద్దగా maintain చేస్తున్నావ్!");
    if(style===styles[1]) lines.push("నువ్వు మా friend రా… అందుకే ఇంకా block చేయకుండా భరిస్తున్నాం! ❤️");
    lines.push(shuffle(endings)[0]);
    setRoast(shuffle([lines[0],...lines.slice(1,-1),lines[lines.length-1]]).join('\\n\\n'));
  }
  return <main className="wrap">
    <header><div className="logo">RR</div><div><p className="eyebrow">100% FREE · NO API · NO BILL</p><h1>ROAST <span>RAJA</span> 🔥</h1><p className="sub">Details ivvu. Photo pettu. Roast ready cheyyi.</p></div></header>
    <section className="panel">
      <div className="sectionhead"><span>01</span><div><h2>Target details</h2><p>Friends madhya consent tho fun kosam maatrame.</p></div></div>
      <div className="grid">
        <label>Name *<input value={name} onChange={e=>setName(e.target.value)} placeholder="E.g. Raju"/></label>
        <label>Nickname<input value={nickname} onChange={e=>setNickname(e.target.value)} placeholder="E.g. Bunty"/></label>
        <label>Age (optional)<input value={age} onChange={e=>setAge(e.target.value)} placeholder="E.g. 22" inputMode="numeric"/></label>
        <label>Roast style<select value={style} onChange={e=>setStyle(e.target.value)}>{styles.map(s=><option key={s}>{s}</option>)}</select></label>
        <label className="wide">Vadi gurinchi details *<textarea value={traits} onChange={e=>setTraits(e.target.value)} placeholder="Example: late ga vastadu, overaction chestadu, gaming addict, prathi daniki buildup…" rows={4}/></label>
      </div>
      <div className="uploadrow">
        <label className="drop"><input type="file" accept="image/*" onChange={e=>choosePhoto(e.target.files?.[0])}/><span className="plus">＋</span><b>Photo upload (optional)</b><small>JPG / PNG / WEBP · max 5MB</small></label>
        {photo && <div className="preview"><img src={photo} alt="Uploaded preview"/><button type="button" onClick={()=>setPhoto('')}>Remove</button></div>}
      </div>
      <p className="privacy">Photo browser lo preview kosam maatrame. Free version photo ni analyze cheyyadu; roast entered details base chesukoni generate chesthundi. Sensitive/personal details vaddu.</p>
      <button className="go" onClick={generate}>🔥 START THE ROAST</button>
      {error && <p className="error">{error}</p>}
    </section>
    {roast && <section className="result"><div className="resulttop"><div><p className="eyebrow">THE VERDICT</p><h2>Idhi nee range aa? 💀</h2></div><button className="copy" onClick={()=>navigator.clipboard.writeText(roast)}>Copy roast</button></div><pre>{roast}</pre><button className="again" onClick={generate}>Malli roast chey 🔁</button></section>}
    <footer>ROAST RAJA · Runs in your browser · ₹0 API cost</footer>
  </main>;
}
