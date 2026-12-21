"use client";
import { Printer } from "lucide-react";
export function PrintButton(){
 return <button className="solid" onClick={()=>window.print()}><Printer size={16}/> Print / Save CV</button>
}
