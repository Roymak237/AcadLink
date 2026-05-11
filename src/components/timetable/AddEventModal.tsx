'use client';

import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useMemo, useState } from 'react';
import { CalendarDaysIcon, MapPinIcon, PencilSquareIcon } from '@heroicons/react/24/outline';

interface AddEventModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: Omit<TimetableEvent, 'id'>) => void;
  initialValues?: Partial<Omit<TimetableEvent, 'id'>>;
}

// Placeholder type - in a real app, this would be imported from a types file
interface TimetableEvent {
  id: string;
  title: string;
  start_time: string;
  end_time: string;
  recurrence_rule?: string;
  color: string;
  location?: string;
  notes?: string;
}

export function AddEventModal({
  open,
  onOpenChange,
  onSubmit,
  initialValues,
}: AddEventModalProps) {
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [startTime, setStartTime] = useState(() => toLocalInputValue(initialValues?.start_time));
  const [endTime, setEndTime] = useState(() => toLocalInputValue(initialValues?.end_time));
  const [recurrence, setRecurrence] = useState<'none' | 'weekly' | 'custom'>('none');
  const [weekDays, setWeekDays] = useState<Set<string>>(new Set());
  const [color, setColor] = useState(initialValues?.color ?? '#3B82F6'); // default blue
  const [location, setLocation] = useState(initialValues?.location ?? '');
  const [notes, setNotes] = useState(initialValues?.notes ?? '');

  const canSubmit = useMemo(() => {
    if (!title.trim()) return false;
    if (!startTime || !endTime) return false;
    return true;
  }, [endTime, startTime, title]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    // Build recurrence rule
    let recurrenceRule: string | undefined;
    if (recurrence === 'weekly' && weekDays.size > 0) {
      const days = Array.from(weekDays).join(',');
      recurrenceRule = `FREQ=WEEKLY;BYDAY=${days}`;
    } else if (recurrence === 'custom') {
      // For MVP, we'll not implement custom recurrence fully
      recurrenceRule = 'FREQ=WEEKLY;BYDAY=MO'; // placeholder
    }

    onSubmit({
      title: title.trim(),
      start_time: new Date(startTime).toISOString(),
      end_time: new Date(endTime).toISOString(),
      recurrence_rule: recurrenceRule,
      color,
      location,
      notes: notes || undefined,
    });

    onOpenChange(false);
  };

  return (
    <Transition show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={() => onOpenChange(false)}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-100"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-75"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gray-500/75" />
        </Transition.Child>

        <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-100"
            enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            enterTo="opacity-100 translate-y-0 sm:scale-100"
            leave="ease-in duration-75"
            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
            leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          >
            <Dialog.Panel className="w-full max-w-md rounded-lg bg-white shadow-xl ring-1 ring-black/5">
              <div className="relative overflow-hidden rounded-t-lg px-6 py-5">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-indigo-500/15 via-fuchsia-500/10 to-cyan-500/15" />
                <div className="relative flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/70 ring-1 ring-black/5 backdrop-blur">
                    <CalendarDaysIcon className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <Dialog.Title as="h3" className="text-base font-semibold tracking-tight text-gray-900">
                      Add timetable event
                    </Dialog.Title>
                    <p className="mt-1 text-sm text-gray-600">Set the title, time, and optional details.</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                    Title
                  </label>
                  <input
                    id="title"
                    type="text"
                    required
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 bg-white/90 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="startTime" className="block text-sm font-medium text-gray-700">
                      Starts
                    </label>
                    <input
                      id="startTime"
                      type="datetime-local"
                      required
                      value={startTime}
                      onChange={e => setStartTime(e.target.value)}
                      className="mt-1 block w-full rounded-md border border-gray-300 bg-white/90 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="endTime" className="block text-sm font-medium text-gray-700">
                      Ends
                    </label>
                    <input
                      id="endTime"
                      type="datetime-local"
                      required
                      value={endTime}
                      onChange={e => setEndTime(e.target.value)}
                      className="mt-1 block w-full rounded-md border border-gray-300 bg-white/90 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="recurrence" className="block text-sm font-medium text-gray-700">
                    Repeat
                  </label>
                  <select
                    id="recurrence"
                    value={recurrence}
                    onChange={e => setRecurrence(e.target.value as 'none' | 'weekly' | 'custom')}
                    className="mt-1 block w-full rounded-md border border-gray-300 bg-white/90 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:text-sm"
                  >
                    <option value="none">Does not repeat</option>
                    <option value="weekly">Weekly</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>

                {recurrence === 'weekly' && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">Repeat on:</p>
                    <div className="flex flex-wrap gap-2">
                      {['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'].map(day => (
                        <label key={day} className="flex items-center text-sm text-gray-600">
                          <input
                            type="checkbox"
                            checked={weekDays.has(day)}
                            onChange={e => {
                              const next = new Set(weekDays);
                              if (e.target.checked) next.add(day);
                              else next.delete(day);
                              setWeekDays(next);
                            }}
                            className="h-4 w-4 rounded border-gray-300 text-indigo-600"
                          />
                          <span className="ml-2">{day}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="color" className="block text-sm font-medium text-gray-700">
                    Color
                  </label>
                  <input
                    id="color"
                    type="color"
                    value={color}
                    onChange={e => setColor(e.target.value)}
                    className="mt-1 block h-10 w-full rounded-md border border-gray-300 bg-white p-0 shadow-sm"
                  />
                </div>

                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                    Location (optional)
                  </label>
                  <div className="relative mt-1">
                    <MapPinIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      id="location"
                      type="text"
                      value={location}
                      onChange={e => setLocation(e.target.value)}
                      className="block w-full rounded-md border border-gray-300 bg-white/90 py-2 pl-10 pr-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
                    Notes (optional)
                  </label>
                  <div className="relative mt-1">
                    <PencilSquareIcon className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <textarea
                      id="notes"
                      rows={3}
                      value={notes}
                      onChange={e => setNotes(e.target.value)}
                      className="block w-full resize-none rounded-md border border-gray-300 bg-white/90 py-2 pl-10 pr-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:text-sm"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 bg-gray-50 px-6 py-4 -mx-6 -mb-4 rounded-b-lg">
                  <button
                    type="button"
                    onClick={() => onOpenChange(false)}
                    className="text-sm font-medium text-gray-600 hover:text-gray-900"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="inline-flex justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-indigo-600/20 hover:bg-indigo-700 disabled:opacity-50"
                  >
                    Add Event
                  </button>
                </div>
              </form>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}

function toLocalInputValue(value: string | undefined) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  const pad = (n: number) => String(n).padStart(2, '0');
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}
