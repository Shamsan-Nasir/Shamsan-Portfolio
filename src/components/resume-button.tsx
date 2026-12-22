'use client';
import {useState} from 'react';import {Download} from 'lucide-react';
export function ResumeButton({ready=false}:{ready?:boolean}){const [show,S]=useState(false);return ready?<a className="button button--quiet" href="/resume.pdf" download>Download CV <Download size={17}/></a>:<div><button className="button button--quiet" onClick={()=>S(!show)} aria-expanded={show}>Resume <Download size={17}/></button>{show&&<p role="status" className="muted">Resume PDF is being prepared.</p>}</div>}
