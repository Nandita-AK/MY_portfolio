"use client";
import dynamic from 'next/dynamic';

// Dynamically import the heavy WebGL component with SSR completely disabled
const PuppyAgent = dynamic(() => import('./PuppyAgent'), { 
    ssr: false 
});

export default function PuppyAgentWrapper() {
    return <PuppyAgent />;
}
