"use client";

import { Painting } from "@/lib/types";
import Certificate from "@/components/Certificate";

export default function CertificatePage({ painting }: { painting: Painting }) {
  return <Certificate painting={painting} />;
}
