const PRODUCTION_BRANCH = "main";

export function isPreviewBuild(): boolean {
  const branch = process.env.WORKERS_CI_BRANCH?.trim();
  return Boolean(branch && branch !== PRODUCTION_BRANCH);
}
