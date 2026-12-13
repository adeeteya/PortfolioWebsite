import { projects } from "@/lib/data";

export const dynamic = "force-static";

export function GET() {
  return Response.json(
    projects.map(({ title, description, year, technologies, repoUrl, liveUrl }) => ({
      title,
      description,
      year,
      technologies,
      repoUrl,
      liveUrl,
    })),
  );
}
