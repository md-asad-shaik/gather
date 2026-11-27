"use client";

import { Button } from "@/components/ui/Button";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { categories } from "@/data/categories";
import { eventFormSchema, type EventFormValues } from "@/lib/event-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

function toLocalInput(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function fromLocalInput(value: string) {
  return new Date(value).toISOString();
}

export function EventForm({
  defaultValues,
  submitLabel,
  onSubmit,
}: {
  defaultValues?: Partial<EventFormValues>;
  submitLabel: string;
  onSubmit: (values: EventFormValues) => void;
}) {
  const form = useForm<EventFormValues>({
    // zod v4 + RHF resolver typing can disagree on coerce; cast keeps DX clean
    resolver: zodResolver(eventFormSchema) as never,
    defaultValues: {
      title: defaultValues?.title ?? "",
      description: defaultValues?.description ?? "",
      bannerUrl: defaultValues?.bannerUrl ?? "",
      venue: defaultValues?.venue ?? "",
      city: defaultValues?.city ?? "",
      startDate: defaultValues?.startDate
        ? toLocalInput(defaultValues.startDate)
        : "",
      endDate: defaultValues?.endDate
        ? toLocalInput(defaultValues.endDate)
        : "",
      capacity: defaultValues?.capacity ?? 50,
      price: defaultValues?.price ?? 0,
      categoryId: defaultValues?.categoryId ?? categories[0]?.id ?? "",
      isFeatured: defaultValues?.isFeatured ?? false,
    },
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <form
      className="space-y-5"
      onSubmit={handleSubmit((values) =>
        onSubmit({
          ...values,
          capacity: Number(values.capacity),
          price: Number(values.price),
          startDate: fromLocalInput(values.startDate),
          endDate: fromLocalInput(values.endDate),
        }),
      )}
    >
      <Controller
        name="bannerUrl"
        control={control}
        render={({ field }) => (
          <div>
            <p className="mb-2 text-sm font-medium">Banner</p>
            <ImageUpload value={field.value} onChange={field.onChange} />
            {errors.bannerUrl ? (
              <p className="mt-1 text-xs text-danger">
                {errors.bannerUrl.message}
              </p>
            ) : null}
          </div>
        )}
      />

      <Input
        label="Title"
        error={errors.title?.message}
        {...register("title")}
      />
      <label className="block space-y-1.5">
        <span className="text-sm font-medium">Description</span>
        <textarea
          className="min-h-28 w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm focus:border-accent focus:outline-none"
          {...register("description")}
        />
        {errors.description ? (
          <span className="text-xs text-danger">
            {errors.description.message}
          </span>
        ) : null}
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Venue"
          error={errors.venue?.message}
          {...register("venue")}
        />
        <Input
          label="City"
          error={errors.city?.message}
          {...register("city")}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Starts"
          type="datetime-local"
          error={errors.startDate?.message}
          {...register("startDate")}
        />
        <Input
          label="Ends"
          type="datetime-local"
          error={errors.endDate?.message}
          {...register("endDate")}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Input
          label="Capacity"
          type="number"
          min={1}
          error={errors.capacity?.message}
          {...register("capacity", { valueAsNumber: true })}
        />
        <Input
          label="Price (INR)"
          type="number"
          min={0}
          error={errors.price?.message}
          {...register("price", { valueAsNumber: true })}
        />
        <Select
          label="Category"
          error={errors.categoryId?.message}
          options={categories.map((c) => ({ value: c.id, label: c.name }))}
          {...register("categoryId")}
        />
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          className="size-4 rounded"
          {...register("isFeatured")}
        />
        Feature on landing page
      </label>

      <Button type="submit" size="lg" disabled={isSubmitting}>
        {submitLabel}
      </Button>
    </form>
  );
}
