import { CardDescription } from "@/components/ui/card";

export function JourneyPreview({ description }: { description?: string }) {
  const preview = description?.split(/\r?\n/, 1)[0];

  return (
    <>
      {preview && <CardDescription className="text-sm">{preview}</CardDescription>}
      <span className="mt-2 block text-sm font-medium text-primary dark:text-accent">
        View details
      </span>
    </>
  );
}
