import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createEventAction } from "@/lib/action/events";
import Link from "next/link";

const NewEventPage = async () => {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Create Event</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" action={createEventAction}>
            <Field>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                required
                placeholder="Team dinner..."
              />
            </Field>

            <Field>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Optional details about the event"
              />
            </Field>

            <Field>
              <Label htmlFor="loaction">Location</Label>
              <Input
                id="location"
                name="location"
                placeholder="Optional location"
              />
            </Field>

            <Field>
              <Label htmlFor="date">Date and Time</Label>
              <Input id="date" name="date" type="datetime-local" />
              <FieldDescription>
                Optional, you can set this later.
              </FieldDescription>
            </Field>

            <div className="flex justify-end items-center gap-2">
              <Button type="submit">Create Event</Button>
              <Button type="button" variant="outline" asChild>
                <Link href="/dashboard">Cancel</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default NewEventPage;
