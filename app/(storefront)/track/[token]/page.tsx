import "../../journey.css";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {customerTracking} from "@/lib/kitchen/tracking";
import {TrackingStatus} from "@/components/TrackingStatus";
export const metadata:Metadata={title:"Order tracking · Good Old Days",robots:{index:false,follow:false},referrer:"no-referrer"};
export default async function TrackingPage({params}:{params:Promise<{token:string}>}){
 const {token}=await params;
 const tracking=await customerTracking(token);
 if(!tracking)notFound();
 return <TrackingStatus {...tracking}/>;
}
