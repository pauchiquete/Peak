import { notFound } from "next/navigation";
import PilatesPreview from "./PilatesPreview";

type PreviewView = "coach" | "cliente" | "editor";

type PilatesPreviewPageProps = {
  searchParams: Promise<{
    vista?: string | string[];
  }>;
};

function getPreviewView(value: string | string[] | undefined): PreviewView {
  const normalized = Array.isArray(value) ? value[0] : value;

  if (
    normalized === "cliente" ||
    normalized === "editor" ||
    normalized === "coach"
  ) {
    return normalized;
  }

  return "coach";
}

export default async function PilatesPreviewPage({
  searchParams,
}: PilatesPreviewPageProps) {
  if (process.env.NODE_ENV !== "development") notFound();

  const params = await searchParams;

  return <PilatesPreview view={getPreviewView(params.vista)} />;
}
