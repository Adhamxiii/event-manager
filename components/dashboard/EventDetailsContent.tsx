import { prisma } from "@/lib/prisma";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import React from "react";
import { countByStatus } from "./DashboardContent";
import Link from "next/link";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { createInviteLinkAction } from "@/lib/action/events";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

const EventDetailsContent = async ({
  eventId,
  userId,
}: {
  eventId: string;
  userId: string | undefined;
}) => {
  await connection();

  const row = await prisma.event.findUnique({
    where: {
      id: eventId,
      ownerUserId: userId,
    },
    select: {
      id: true,
      title: true,
      description: true,
      location: true,
      date: true,
      invite: {
        select: {
          token: true,
        },
      },
      rsvps: {
        select: {
          status: true,
        },
      },
    },
  });

  if (!row) {
    notFound();
  }

  const counts = countByStatus(row.rsvps);

  const event = {
    id: row.id,
    title: row.title,
    description: row.description,
    location: row.location,
    date: row.date ? new Date(row.date).toISOString() : null,
    inviteToken: row.invite?.token ?? null,
    going: counts.going,
    maybe: counts.maybe,
    notGoing: counts.notGoing,
  };

  const rsvpRows = await prisma.rSVP.findMany({
    where: {
      eventId: event.id,
    },
    orderBy: {
      respondedAt: "desc",
    },
    select: {
      id: true,
      name: true,
      email: true,
      status: true,
      respondedAt: true,
    },
  });

  const rsvps = rsvpRows.map((rsvp) => ({
    id: rsvp.id,
    name: rsvp.name,
    email: rsvp.email,
    status: rsvp.status,
    respondedAt: rsvp.respondedAt?.toISOString() ?? null,
  }));

  const createInviteActionForEvent = createInviteLinkAction.bind(
    null,
    event.id
  );

  const inviteUrl = event.inviteToken
    ? `${process.env.NEXT_PUBLIC_APP_URL ?? ""}/invite/${event.inviteToken}`
    : null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div className="space-y-2">
          <h1>{event.title}</h1>
          <p>
            {event.date ? new Date(event.date).toLocaleDateString() : "No date"}
            {event.location ? ` - ${event.location}` : ""}
          </p>
          {event.description && (
            <p className="max-w-2xl text-sm text-foreground">
              {event.description}
            </p>
          )}
        </div>
        <Button asChild variant="outline">
          <Link href={`/dashboard`}>Back</Link>
        </Button>
      </div>

      <div className="flex items-center gap-2 flex-wrap text-xs">
        <Badge>Going: {event.going}</Badge>
        <Badge variant="secondary">Maybe: {event.maybe}</Badge>
        <Badge variant="outline">Not Going: {event.notGoing}</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invite Link</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p>
            Share this link with your guests to allow them to RSVP to the event.
          </p>

          {inviteUrl ? (
            <div className="rounded-md border border-border bg-background p-3 text-sm">
              {inviteUrl}
            </div>
          ) : (
            <p>No invite link generated yet.</p>
          )}

          <form action={createInviteActionForEvent}>
            <Button type="submit">Generate Link</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Attendees</CardTitle>
        </CardHeader>
        <CardContent>
          {rsvps.length === 0 ? (
            <p className="text-sm text-muted-foreground">No attendees yet.</p>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Updated</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rsvps.map((rsvp) => (
                    <TableRow key={rsvp.id}>
                      <TableCell>{rsvp.name}</TableCell>
                      <TableCell>{rsvp.email}</TableCell>
                      <TableCell>{rsvp.status}</TableCell>
                      <TableCell>
                        {rsvp.respondedAt
                          ? new Date(rsvp.respondedAt).toLocaleString()
                          : "Never"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default EventDetailsContent;
