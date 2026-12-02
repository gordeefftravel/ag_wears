"use client";
import { useState } from "react";
export default function Newsletter() {
  const [v, setV] = useState(""); const [ok, setOk] = useState(false);
  return <div><h4 className="label mb-3 text-mute">ВСТУПАЙ В МИР AG / WEARS</h4>
    {ok ? <p>Спасибо.</p> : <><input className="field" type="email" placeholder="Ваш email" value={v} onChange={(e) => setV(e.target.value)} />
    <button className="btn" onClick={() => v.includes("@") && setOk(true)}>Подписаться</button></>}</div>;
}
