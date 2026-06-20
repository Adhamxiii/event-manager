import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { RSVPStatus } from "@/lib/models";

export function countByStatus(rsvps: { status: RSVPStatus }[]) {
  let going = 0;
  let notGoing = 0;
  let maybe = 0;
  for (const rsvp of rsvps) {
    if (rsvp.status === "GOING") {
      going++;
    } else if (rsvp.status === "NOT_GOING") {
      notGoing++;
    } else if (rsvp.status === "MAYBE") {
      maybe++;
    }
  }
  return { going, notGoing, maybe };
}

const DashboardContent = async ({ userId }: { userId: string | undefined }) => {
  await connection();

  const rows = await prisma.event.findMany({
    where: {
      ownerUserId: userId,
    },
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      title: true,
      location: true,
      date: true,
      rsvps: {
        select: {
          status: true,
        },
      },
    },
  });

  const events = rows.map((row) => ({
    id: row.id,
    title: row.title,
    date: row.date ? new Date(row.date).toISOString() : null,
    location: row.location,
    ...countByStatus(row.rsvps),
  }));

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Your Events</h1>
          <p className="text-sm text-foreground">
            Track attendee responses and manage invite links.
          </p>
        </div>

        <Button>
          <Link href="/events/new">Create Event</Link>
        </Button>
      </div>

      {events.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>No events yet</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground">
              Create your first event to get started.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event.id}>
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg">{event.title}</CardTitle>
                  <Button asChild size="sm">
                    <Link href={`/events/${event.id}`}>Open</Link>
                  </Button>
                </div>
                <div className="flex items-center gap-2 flex-wrap text-xs">
                  <Badge>Going: {event.going}</Badge>
                  <Badge variant="secondary">Maybe: {event.maybe}</Badge>
                  <Badge variant="outline">Not Going: {event.notGoing}</Badge>
                </div>
                <p>
                  {event.date
                    ? new Date(event.date).toLocaleDateString()
                    : "No date"}
                  {event.location ? ` - ${event.location}` : ""}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground">{event.date}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardContent;
