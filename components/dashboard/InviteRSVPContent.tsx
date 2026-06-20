import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Field } from "../ui/field";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { rsvpToEventAction } from "@/lib/action/events";

const InviteRSVPContent = async ({
  token,
  submitted,
}: {
  token: string;
  submitted: boolean;
}) => {
  await connection();

  const row = await prisma.eventInvite.findUnique({
    where: {
      token,
    },
    select: {
      event: {
        select: {
          id: true,
          title: true,
          description: true,
          location: true,
          date: true,
        },
      },
    },
  });

  if (!row) {
    notFound();
  }

  const e = row.event;
  const event = {
    id: e.id,
    title: e.title,
    description: e.description,
    location: e.location,
    date: e.date ? new Date(e.date).toISOString() : null,
  };

  const rsvpAction = rsvpToEventAction.bind(null, token);

  return (
    <div className="mx-auto w-full max-w-2xl">
      <Card>
        <CardHeader className="space-y-3">
          <Badge variant="secondary" className="w-fit">
            RSVP
          </Badge>
          <CardTitle>{event.title}</CardTitle>
          <p className="text-sm text-muted-foreground">
            {event.date ? new Date(event.date).toLocaleDateString() : "No date"}
            {event.location ? ` - ${event.location}` : ""}
          </p>
          {event.description && (
            <p className="text-sm text-muted-foreground">{event.description}</p>
          )}
        </CardHeader>
        <CardContent className="space-y-3">
          <form action={rsvpAction} className="space-y-3">
            <Field>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required placeholder="Your name" />
            </Field>
            <Field>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                required
                placeholder="you@example.com"
              />
            </Field>
            <Field>
              <Label htmlFor="status">Status</Label>
              <select
                name="status"
                id="status"
                required
                defaultValue="GOING"
                className="flex h-10 w-full rounded-md border border-border bg-background px-3"
              >
                <option value="GOING">Going</option>
                <option value="NOT_GOING">Not Going</option>
                <option value="MAYBE">Maybe</option>
              </select>
            </Field>

            <Button type="submit">Submit</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default InviteRSVPContent;
