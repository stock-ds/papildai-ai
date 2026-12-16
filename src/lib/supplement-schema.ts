import { z } from "astro/zod";

export const isoDate = z.preprocess((value) => {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getUTCFullYear();
    const month = String(value.getUTCMonth() + 1).padStart(2, "0");
    const day = String(value.getUTCDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  return value;
}, z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD"));

const httpUrl = z.url({ protocol: /^https?$/ });

export const citationSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  link: httpUrl,
  accessDate: isoDate,
});

const studySchema = z.object({
  citationId: z.string().min(1),
  finding: z.string().min(1),
  featured: z.boolean().optional(),
});

const sourcedSchema = z.object({
  text: z.string().min(1),
  citationIds: z.array(z.string().min(1)).min(1),
});

export const evidenceStrengthSchema = z.enum([
  "auksta",
  "vidutine",
  "zema",
  "labai-zema",
  "nepakankama",
]);

export const healthClaimStatusSchema = z.enum([
  "authorised",
  "rejected",
  "none",
]);

export const supplementSchema = z
  .object({
    title: z.string().min(1),
    description: z.string().min(1),
    lastReviewed: isoDate,
    summary: z.string().min(1),
    evidenceStrength: evidenceStrengthSchema,
    evidence: z.object({
      systematicReviews: z.array(studySchema),
      rcts: z.array(studySchema),
      weaker: z.array(studySchema),
      healthClaim: z.object({
        status: healthClaimStatusSchema,
        summary: z.string().min(1),
        citationIds: z.array(z.string().min(1)).min(1),
      }),
    }),
    brandClaims: z.array(
      z.object({
        brand: z.string().min(1),
        quote: z.string().min(1),
        link: httpUrl,
        captureDate: isoDate,
        versusStudies: z.string().min(1),
        citationIds: z.array(z.string().min(1)).min(1),
      }),
    ),
    safety: z.object({
      sideEffects: z.array(sourcedSchema),
      interactions: z.array(sourcedSchema),
      avoid: z.array(sourcedSchema),
    }),
    citations: z.array(citationSchema).min(1),
  })
  .superRefine((data, ctx) => {
    const known = new Set<string>();

    data.citations.forEach((citation, index) => {
      if (known.has(citation.id)) {
        ctx.addIssue({
          code: "custom",
          message: `Duplicate citation id "${citation.id}"`,
          path: ["citations", index, "id"],
        });
      }
      known.add(citation.id);
    });

    const requireId = (id: string, path: (string | number)[]) => {
      if (!known.has(id)) {
        ctx.addIssue({
          code: "custom",
          message: `Unknown citation id "${id}"`,
          path,
        });
      }
    };

    const walkStudies = (
      studies: { citationId: string }[],
      key: "systematicReviews" | "rcts" | "weaker",
    ) => {
      studies.forEach((study, index) => {
        requireId(study.citationId, ["evidence", key, index, "citationId"]);
      });
    };

    walkStudies(data.evidence.systematicReviews, "systematicReviews");
    walkStudies(data.evidence.rcts, "rcts");
    walkStudies(data.evidence.weaker, "weaker");

    data.evidence.healthClaim.citationIds.forEach((id, index) => {
      requireId(id, ["evidence", "healthClaim", "citationIds", index]);
    });

    data.brandClaims.forEach((claim, claimIndex) => {
      claim.citationIds.forEach((id, index) => {
        requireId(id, ["brandClaims", claimIndex, "citationIds", index]);
      });
    });

    (["sideEffects", "interactions", "avoid"] as const).forEach((key) => {
      data.safety[key].forEach((item, itemIndex) => {
        item.citationIds.forEach((id, index) => {
          requireId(id, ["safety", key, itemIndex, "citationIds", index]);
        });
      });
    });
  });

export const evidenceStrengthLabels: Record<
  z.infer<typeof evidenceStrengthSchema>,
  string
> = {
  auksta: "Aukšta",
  vidutine: "Vidutinė",
  zema: "Žema",
  "labai-zema": "Labai žema",
  nepakankama: "Nepakankama",
};

export const healthClaimStatusLabels: Record<
  z.infer<typeof healthClaimStatusSchema>,
  string
> = {
  authorised: "Leidžiamas",
  rejected: "Atmestas",
  none: "Nėra",
};

export type Citation = z.infer<typeof citationSchema>;

export const FEATURED_STUDY_LIMIT = 4;

type StudyLike = { citationId: string; finding: string; featured?: boolean };

export function selectFeaturedStudies<T extends StudyLike>(evidence: {
  systematicReviews: T[];
  rcts: T[];
  weaker: T[];
}): {
  featured: T[];
  restSystematic: T[];
  restRcts: T[];
  restWeaker: T[];
} {
  const marked = [
    ...evidence.systematicReviews,
    ...evidence.rcts,
    ...evidence.weaker,
  ].some((study) => study.featured === true);

  if (marked) {
    const picked = (studies: T[]) => studies.filter((study) => study.featured === true);
    const rest = (studies: T[]) => studies.filter((study) => study.featured !== true);
    return {
      featured: [
        ...picked(evidence.systematicReviews),
        ...picked(evidence.rcts),
        ...picked(evidence.weaker),
      ],
      restSystematic: rest(evidence.systematicReviews),
      restRcts: rest(evidence.rcts),
      restWeaker: rest(evidence.weaker),
    };
  }

  return {
    featured: evidence.systematicReviews.slice(0, FEATURED_STUDY_LIMIT),
    restSystematic: evidence.systematicReviews.slice(FEATURED_STUDY_LIMIT),
    restRcts: evidence.rcts,
    restWeaker: evidence.weaker,
  };
}

export function citationSequence(groups: string[][], allIds: string[]): string[] {
  const order: string[] = [];
  const seen = new Set<string>();
  const add = (id: string) => {
    if (seen.has(id)) return;
    seen.add(id);
    order.push(id);
  };
  for (const group of groups) {
    for (const id of group) add(id);
  }
  for (const id of allIds) add(id);
  return order;
}

export function studyLabel(title: string): string {
  const year = title.match(/\b(?:19|20)\d{2}\b/)?.[0];
  let head = title.split(".")[0]?.trim() || title.trim();
  if (/(?:^|\s)(?:ir kt|et al)$/i.test(head)) head += ".";
  const clipped = head.length > 90 ? `${head.slice(0, 87).trimEnd()}…` : head;
  if (!year || clipped.includes(year)) return clipped;
  return `${clipped}, ${year}`;
}

export function studyScope(finding: string): string {
  for (const match of finding.matchAll(/\(([^()]{1,240})\)/g)) {
    const inner = match[1].trim();
    if (!/tyrim|dalyv/i.test(inner)) continue;
    return inner.replace(/^(?:19|20)\d{2}\s*m\.\s*,\s*/, "").trim();
  }
  return "";
}
