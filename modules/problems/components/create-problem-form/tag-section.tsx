"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BookOpen, Plus, Trash2 } from "lucide-react";
import { UseFormRegister, UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { problemSchema } from "../../schema";

type ProblemFormData = z.infer<typeof problemSchema>;

interface TagSectionProps {
  form: UseFormReturn<ProblemFormData>;
  tagsArray: any;
}

export function TagSection({ form, tagsArray }: TagSectionProps) {
  const { register } = form;
  const { fields, append, remove } = tagsArray;

  return (
    <Card className="bg-amber-50 dark:bg-amber-950/20">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-xl">
            <BookOpen className="h-5 w-5 text-amber-600" />
            Tags
          </CardTitle>
          <Button
            type="button"
            onClick={() => append("")}
            size="sm"
            className="gap-2"
          >
            <Plus className="h-4 w-4" /> Add Tag
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {fields.map((field: { id: string }, index: number) => (
            <TagItem
              key={field.id}
              index={index}
              register={register}
              onRemove={() => remove(index)}
              canRemove={fields.length > 1}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

interface TagItemProps {
  index: number;
  register: UseFormRegister<ProblemFormData>;
  onRemove: () => void;
  canRemove: boolean;
}

function TagItem({ index, register, onRemove, canRemove }: TagItemProps) {
  return (
    <div className="flex items-center gap-2">
      <Input
        {...register(`tags.${index}`)}
        placeholder="Enter tag"
        className="flex-1"
      />
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onRemove}
        disabled={!canRemove}
        className="p-2"
      >
        <Trash2 className="h-4 w-4 text-red-500" />
      </Button>
    </div>
  );
}
