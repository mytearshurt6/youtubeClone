import { users } from '@/db/schema'
import { db } from '@/index'
import { verifyWebhook } from '@clerk/nextjs/webhooks'
import { eq } from 'drizzle-orm'
import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const evt = await verifyWebhook(req)

    if (evt.type === 'user.created') {
      const { id, first_name, last_name, image_url } = evt.data
      await db.insert(users).values({
        clerkId: id,
        name: `${first_name} ${last_name}`,
        imageUrl: image_url,
      })
    }

    if (evt.type === 'user.deleted') {
      const { id } = evt.data

      if (!id) {
        return new Response('Missing user id', { status: 400 })
      }

      await db.delete(users).where(eq(users.clerkId, id))
    }

    if (evt.type === 'user.updated') {
      const { id, first_name, last_name, image_url } = evt.data
      await db
        .update(users)
        .set({
          name: `${first_name} ${last_name}`,
          imageUrl: image_url,
        })
        .where(eq(users.clerkId, id))
    }

    return new Response('Webhook received', { status: 200 })
  } catch (err) {
    console.error('Error verifying webhook:', err)
    return new Response('Error verifying webhook', { status: 400 })
  }
}
