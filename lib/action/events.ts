"use server";

import { redirect } from "next/navigation";
import { getSession } from "../auth/server";
import { prisma } from "../prisma";
import { type RSVPStatus } from "../models";

// import { z } from "zod";
// import { prisma } from "../prisma";
// import { revalidateTag } from "next/cache";
// import { RSVPStatus } from "../models";
// import { getSession } from "../auth/server";

// const eventSchema = z.object({
//   title: z.string().min(1, "Title is required"),
//   description: z.string().min(1, "Description is required"),
//   date: z.string().min(1, "Date is required"),
//   location: z.string().min(1, "Location is required"),
// //   maxAttendees: z.string().optional(),
// //   isPublic: z.string().optional(),
// });

// // eslint-disable-next-line
// export async function createEventAction(_: any, formData: FormData) {
//   try {
//     const session = await getSession();

//     if (!session?.data?.user?.id) {
//       return { success: false, error: "Not authenticated" };
//     }

//     const rawData = {
//       title: formData.get("title"),
//       description: formData.get("description"),
//       date: formData.get("date"),
//       location: formData.get("location"),
//     //   maxAttendees: formData.get("maxAttendees"),
//     //   isPublic: formData.get("isPublic"),
//     };

//     const validatedData = eventSchema.parse(rawData);

//     const event = await prisma.event.create({
//       data: {
//         title: validatedData.title,
//         description: validatedData.description,
//         date: new Date(validatedData.date),
//         location: validatedData.location,
//         // maxAttendees: validatedData.maxAttendees
//         //   ? Number(validatedData.maxAttendees)
//         //   : null,
//         // isPublic: validatedData.isPublic === "on",
//         userId: session.data.user.id,
//       },
//     });

//     return { success: true, eventId: event.id };
//   } catch (error) {
//     if (error instanceof z.ZodError) {
//       return { success: false, error: error.message };
//     }

//     console.error(error);
//     return { success: false, error: "Failed to create event", eventId: null };
//   }
// }

// export async function deleteEvent(eventId: string) {
//   try {
//     const session = await getSession();
//     if (!session?.data?.user?.id) {
//       return { success: false, error: "Not authenticated" };
//     }

//     const existingEvent = await prisma.event.findUnique({
//       where: { id: eventId },
//     });

//     if (!existingEvent) {
//       return { success: false, error: "Event not found" };
//     }

//     if (existingEvent.userId !== session.data.user.id) {
//       return { success: false, error: "Not authorized to delete this event" };
//     }

//     await prisma.event.delete({
//       where: { id: eventId },
//     });

//     revalidateTag("events", "event");
//     return { success: true };
//   } catch (err) {
//     console.error(err);
//     return { success: false, error: "Failed to delete the event" };
//   }
// }

// export async function rsvpToEvent(eventId: string, status: RSVPStatus) {
//   try {
//     const session = await getSession();
//     if (!session?.data?.user?.id) {
//       return { success: false, error: "Not authenticated" };
//     }

//     const existingEvent = await prisma.event.findUnique({
//       where: { id: eventId },
//     });

//     if (!existingEvent) {
//       return { success: false, error: "Event not found" };
//     }

//     // if (!existingEvent.isPublic) {
//     //   return { success: false, error: "Event is not public" };
//     // }

//     const existingRSVP = await prisma.rSVP.findUnique({
//       where: {
//         userId_eventId: {
//           userId: session.data.user.id,
//           eventId,
//         },
//       },
//     });

//     if (existingRSVP) {
//       await prisma.rSVP.update({
//         where: {
//           userId_eventId: {
//             userId: session.data.user.id,
//             eventId,
//           },
//         },
//         data: { status },
//       });
//     } else {
//       await prisma.rSVP.create({
//         data: {
//           userId: session.data.user.id,
//           eventId,
//           status,
//         },
//       });
//     }

//     revalidateTag("events", "event");
//     revalidateTag(`event-${eventId}`, "event");
//     return { success: true };
//   } catch (err) {
//     console.error(err);
//     return { success: false, error: "Failed to RSVP" };
//   }
// }

function parseCreateEvent(formData: FormData) {
  const title = String(formData.get("title")).trim();
  if (title.length < 3 || title.length > 120) {
    throw new Error("Title must be between 3 and 120 characters");
  }

  const description = String(formData.get("description") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const date = String(formData.get("date") ?? "").trim();

  return {
    title,
    description: description.length ? description.slice(0, 2000) : null,
    location: location.length ? location.slice(0, 200) : null,
    date: date ? date : null,
  };
}

const RSVP_STATUS = ["GOING", "NOT_GOING", "MAYBE"] as const;
function isRSVPStatus(status: string): status is RSVPStatus {
  return (RSVP_STATUS as readonly string[]).includes(status);
}

function parseRSVP(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (name.length < 3 || name.length > 120) {
    throw new Error("Name must be between 3 and 120 characters");
  }

  const email = String(formData.get("email") ?? "").trim();
  if (email.length < 3 || email.length > 254 || !email.includes("@")) {
    throw new Error(
      "Email must be between 3 and 254 characters and include an @"
    );
  }

  const status = String(formData.get("status") ?? "GOING").trim();
  if (!isRSVPStatus(status)) {
    throw new Error("Invalid status");
  }

  return { name, email, status };
}

export async function createEventAction(formData: FormData) {
  const session = await getSession();
  const userId = session?.data?.user?.id;
  const input = parseCreateEvent(formData);

  try {
    const created = await prisma.event.create({
      data: {
        ownerUserId: userId!,
        title: input.title,
        description: input.description ?? "",
        date: input.date ? new Date(input.date) : new Date(),
        location: input.location ?? "",
      },
    });

    redirect(`/events/${created.id}`);
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to create event" };
  }
}

export async function createInviteLinkAction(eventId: string) {
  const session = await getSession();
  const userId = session?.data?.user?.id;

  const owns = await prisma.event.findUnique({
    where: {
      id: eventId,
      ownerUserId: userId,
    },
  });

  if (!owns) {
    return { success: false, error: "You are not the owner of this event" };
  }

  const token = crypto.randomUUID().replace(/-/g, "");

  await prisma.eventInvite.upsert({
    where: { eventId },
    create: { eventId, token },
    update: { token },
  });

  return { success: true, token };
}

export async function rsvpToEventAction(token: string, formData: FormData) {
  const input = parseRSVP(formData);

  try {
    const invite = await prisma.eventInvite.findUnique({
      where: {
        token,
      },
      select: {
        id: true,
        event: {
          select: {
            id: true,
          },
        },
      },
    });

    if (!invite) {
      return { success: false, error: "Invalid invite token" };
    }

    const eventId = invite.event.id;
    const emailNormalized = input.email.toLowerCase();

    await prisma.rSVP.upsert({
      where: {
        eventId_emailNormalized: {
          eventId,
          emailNormalized,
        },
      },
      create: {
        eventId,
        inviteId: invite.id,
        name: input.name,
        email: input.email,
        status: input.status as RSVPStatus,
        emailNormalized,
      },
      update: {
        name: input.name,
        status: input.status,
        respondedAt: new Date(),
      },
    });

    redirect(`/events/${eventId}`);
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to RSVP" };
  }
}
