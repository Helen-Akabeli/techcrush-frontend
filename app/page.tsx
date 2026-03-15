import HomeContent from "@/src/components/home/HomeContent";
import { Suspense } from "react";

export default function Home() {
  return (
      <Suspense fallback={<div />}>
        <HomeContent/>
      </Suspense>
  );
}
