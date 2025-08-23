import React, { useEffect, useRef, useState } from "react";
export default function WhatsThis({children}) {
  const [open,setOpen]=useState(false);
  const ref=useRef(null);
  useEffect(()=>{function onDoc(e){if(ref.current&&!ref.current.contains(e.target))setOpen(false)}document.addEventListener("click",onDoc);return()=>document.removeEventListener("click",onDoc)},[]);
  return (
    <span className="relative" ref={ref}>
      <button type="button" className="bb-help" onClick={()=>setOpen(o=>!o)}>?</button>
      {open && <div className="bb-pop">{children}</div>}
    </span>
  );
}
