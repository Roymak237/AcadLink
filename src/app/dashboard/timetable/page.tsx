'use client';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { AddEventModal } from '@/components/timetable/AddEventModal';
import { getCurrentUserId } from '@/lib/auth'; // Placeholder for auth utility
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/ui/page';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function TimetablePage() {
  const [events, setEvents] = useState<TimetableEvent[]>([]);
  const [selectedRange, setSelectedRange] = useState<{ start: string; end: string } | null>(null);

  const handleDateSelect = (info: { startStr: string; endStr: string }) => {
    setSelectedRange({ start: info.startStr, end: info.endStr });
  };

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const userId = getCurrentUserId();
      const response = await fetch(`/api/timetable?userId=${encodeURIComponent(userId)}`, {
        method: 'GET',
      });
      if (!response.ok) return;
      const data = (await response.json()) as TimetableEvent[];
      if (!cancelled) setEvents(Array.isArray(data) ? data : []);
    }

    load().catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const handleEventAdd = async (newEvent: Omit<TimetableEvent, 'id'>) => {
    // 1. Optimistically update UI
    const tempEvent = { ...newEvent, id: crypto.randomUUID() };
    setEvents(prev => [...prev, tempEvent]);

    // 2. Save to backend (Next.js API route)
    try {
      await fetch('/api/timetable', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newEvent, userId: getCurrentUserId() })
      });
    } catch (error) {
      // Rollback optimistic update on failure
      setEvents(prev => prev.filter(e => e.id !== tempEvent.id));
      console.error('Failed to save event:', error);
      // In a real app, show a toast notification
    }
  };

  const handleEventRemove = async (eventId: string) => {
    setEvents(prev => prev.filter(e => e.id !== eventId));
    try {
      const userId = getCurrentUserId();
      await fetch(
        `/api/timetable?id=${encodeURIComponent(eventId)}&userId=${encodeURIComponent(userId)}`,
        { method: 'DELETE' }
      );
    } catch {
      // Best-effort for MVP.
    }
  };

  const fullCalendarEvents = useMemo(
    () =>
      events.map(event => ({
        id: event.id,
        title: event.title,
        start: event.start_time,
        end: event.end_time,
        backgroundColor: event.color,
        borderColor: event.color,
        extendedProps: {
          location: event.location,
          notes: event.notes,
        },
      })),
    [events]
  );

  return (
    <div className="pb-10">
      <PageHeader
        title="Timetable"
        description="Drag to create. Click an event to delete (MVP)."
        actions={
          <Button
            variant="outline"
            onClick={() => {
              const start = new Date();
              const end = new Date(start.getTime() + 60 * 60 * 1000);
              setSelectedRange({ start: start.toISOString(), end: end.toISOString() });
            }}
          >
            <PlusIcon className="h-4 w-4 text-indigo-600" />
            Add event
          </Button>
        }
      />

      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Week view</CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-card)] p-3">
            <FullCalendar 
              plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
              initialView="timeGridWeek"
              selectable={true}
              select={handleDateSelect}
              events={fullCalendarEvents}
              eventClick={info => {
                if (confirm(`Delete "${info.event.title}"?`)) {
                  handleEventRemove(info.event.id);
                }
              }}
              eventDrop={info => {
                const updatedEvent = {
                  ...info.event.extendedProps,
                  id: info.event.id,
                  title: info.event.title,
                  start_time: info.event.startStr,
                  end_time: info.event.endStr ?? info.event.startStr,
                };
                setEvents(prev => prev.map(e => (e.id === info.event.id ? { ...e, ...updatedEvent } : e)));
              }}
              editable={true}
              height="auto"
            />
          </div>
          <p className="mt-3 text-xs text-[color:var(--color-muted-foreground)]">
            Tip: Select a time range to add an event. Drag events to reschedule.
          </p>
        </CardContent>
      </Card>

      {/* Modal for adding/editing events */}
      {selectedRange && (
        <AddEventModal 
          open={!!selectedRange} 
          onOpenChange={open => { if (!open) setSelectedRange(null); }}
          onSubmit={handleEventAdd}
          initialValues={{ 
            start_time: selectedRange.start,
            end_time: selectedRange.end,
          }}
        />
      )}
    </div>
  );
}

// Type definition for our timetable event
interface TimetableEvent {
  id: string;
  title: string;
  start_time: string; // ISO string
  end_time: string;   // ISO string
  recurrence_rule?: string; // iCal RRULE string (e.g., "FREQ=WEEKLY;BYDAY=MO,WE,FR")
  color: string;      // CSS color string (e.g., "#3B82F6" or "bg-blue-500")
  location?: string;
  notes?: string;
}
