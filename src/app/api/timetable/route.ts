import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

function getUserId(request: Request) {
  const { searchParams } = new URL(request.url);
  return searchParams.get('userId');
}

export async function GET(request: Request) {
  const userId = getUserId(request);
  if (!userId) {
    return NextResponse.json({ error: 'Missing userId' }, { status: 400 });
  }

  const events = await prisma.timetableEvent.findMany({
    where: { userId },
    orderBy: { start_time: 'asc' },
  });

  return NextResponse.json(
    events.map(e => ({
      id: e.id,
      title: e.title,
      start_time: e.start_time.toISOString(),
      end_time: e.end_time.toISOString(),
      recurrence_rule: e.recurrence_rule ?? undefined,
      color: e.color,
      location: e.location ?? undefined,
      notes: e.notes ?? undefined,
    }))
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      title?: string;
      start_time?: string;
      end_time?: string;
      recurrence_rule?: string;
      color?: string;
      location?: string;
      notes?: string;
      userId?: string;
    };

    const { title, start_time, end_time, recurrence_rule, color, location, notes, userId } = body;

    if (!title || !start_time || !end_time || !color || !userId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    await prisma.user.upsert({
      where: { id: userId },
      update: {},
      create: { id: userId },
    });

    const created = await prisma.timetableEvent.create({
      data: {
        title,
        start_time: new Date(start_time),
        end_time: new Date(end_time),
        recurrence_rule: recurrence_rule || null,
        color,
        location: location || null,
        notes: notes || null,
        userId,
      },
    });

    return NextResponse.json(
      {
        id: created.id,
        title: created.title,
        start_time: created.start_time.toISOString(),
        end_time: created.end_time.toISOString(),
        recurrence_rule: created.recurrence_rule ?? undefined,
        color: created.color,
        location: created.location ?? undefined,
        notes: created.notes ?? undefined,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating event:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const userId = searchParams.get('userId');

  if (!id || !userId) {
    return NextResponse.json({ error: 'Missing id or userId' }, { status: 400 });
  }

  const existing = await prisma.timetableEvent.findFirst({ where: { id, userId } });
  if (!existing) {
    return NextResponse.json({ error: 'Event not found' }, { status: 404 });
  }

  await prisma.timetableEvent.delete({ where: { id } });
  return NextResponse.json({ success: true });
}

