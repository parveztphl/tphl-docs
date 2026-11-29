"use client";

import dynamic from "next/dynamic";

const SwaggerUI = dynamic(() => import("swagger-ui-react"), {
  ssr: false,
});

export default function SwaggerViewer() {
  const basePath =
    typeof window !== "undefined"
      ? window.location.pathname.replace(/\/$/, "")
      : "";

  return <SwaggerUI url={`${basePath}/openapi.yaml`} />;
}