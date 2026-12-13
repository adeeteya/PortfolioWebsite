import {
  isEducationEvent,
  isExperienceEvent,
  isOrganizationEvent,
  journeyEvents,
  type TimelineEvent,
} from "@/lib/data";

export const dynamic = "force-static";

function category(event: TimelineEvent) {
  if (isExperienceEvent(event)) return "experience";
  if (isEducationEvent(event)) return "education";
  if (isOrganizationEvent(event)) return "organization";
  return "volunteering";
}

export function GET() {
  return Response.json(
    journeyEvents.map((event) => ({
      category: category(event),
      ...event,
      startDate: event.startDate.toISOString().slice(0, 10),
      endDate: event.endDate?.toISOString().slice(0, 10) ?? null,
    })),
  );
}
