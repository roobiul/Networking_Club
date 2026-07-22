"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import {
  createNotice,
  updateNotice,
  deleteNotice,
} from "@/lib/admin/actions";

export function NoticeForm({
  notice,
}: {
  notice?: {
    id: string;
    title: string;
    body: string;
    pinned: boolean;
  };
}) {
  const [open, setOpen] = React.useState(false);
  const isEdit = Boolean(notice);

  async function action(formData: FormData) {
    try {
      if (notice) await updateNotice(notice.id, formData);
      else await createNotice(formData);
      setOpen(false);
    } catch (err) {
      alert((err as Error).message);
    }
  }

  if (!open) {
    return (
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold">
          {isEdit ? "Edit notice" : "All notices"}
        </h2>
        {!isEdit && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="btn-primary inline-flex items-center gap-1.5 !px-4 !py-1.5 !text-sm"
          >
            <Plus className="h-4 w-4" /> New notice
          </button>
        )}
      </div>
    );
  }

  return (
    <form
      action={action}
      className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-base font-semibold">
          {isEdit ? "Edit notice" : "New notice"}
        </h3>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-xs text-muted-foreground hover:text-white"
        >
          Cancel
        </button>
      </div>

      <label className="grid gap-1 text-xs uppercase tracking-wider text-muted-foreground">
        Title
        <input
          name="title"
          defaultValue={notice?.title}
          required
          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-brand-orange/50"
        />
      </label>

      <label className="grid gap-1 text-xs uppercase tracking-wider text-muted-foreground">
        Body
        <textarea
          name="body"
          defaultValue={notice?.body}
          required
          rows={4}
          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-brand-orange/50"
        />
      </label>

      <label className="inline-flex items-center gap-2 text-xs text-muted-foreground">
        <input
          type="checkbox"
          name="pinned"
          defaultChecked={notice?.pinned ?? false}
          className="h-4 w-4 rounded border-white/20 bg-white/[0.04] text-brand-orange focus:ring-brand-orange"
        />
        Pin to top of notice board
      </label>

      <div className="mt-2 flex justify-end gap-2">
        {isEdit && (
          <button
            type="button"
            onClick={async () => {
              if (!notice) return;
              if (!confirm(`Delete "${notice.title}"?`)) return;
              try {
                await deleteNotice(notice.id);
              } catch (err) {
                alert((err as Error).message);
              }
            }}
            className="rounded-full border border-red-400/40 px-4 py-1.5 text-xs text-red-300 hover:bg-red-500/10"
          >
            Delete
          </button>
        )}
        <button type="submit" className="btn-primary !px-4 !py-1.5 !text-sm">
          {isEdit ? "Save changes" : "Publish notice"}
        </button>
      </div>
    </form>
  );
}