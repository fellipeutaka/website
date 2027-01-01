"use client";

import { useExtracted, useLocale } from "next-intl";
import { useState } from "react";

import { Button } from "~/components/ui/button";
import { Form } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { TextSearch } from "~/components/ui/text-search";
import type { Skill } from "~/config/skills";

import { SkillCard } from "./skill-card";
import { SkillFilter } from "./skill-filter";

function skillSource(skill: Skill) {
  if (skill.upstream !== undefined) {
    return "fork";
  }
  return skill.original === true ? "original" : "external";
}

export function SkillList({ skills }: { skills: Skill[] }) {
  const t = useExtracted("client");
  const locale = useLocale();
  const categories = [
    ...new Set(skills.map((skill) => skill.category)),
  ].toSorted((a, b) => a.localeCompare(b, locale));

  const categoryOptions = [
    { label: t("All categories"), value: "" },
    ...categories.map((category) => ({ label: category, value: category })),
  ];

  const sourceOptions = [
    { label: t("All sources"), value: "" },
    { label: t("Originals"), value: "original" },
    { label: t("Leon forks"), value: "fork" },
    { label: t("External skills"), value: "external" },
  ];

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [source, setSource] = useState("");
  const search = query.trim().toLowerCase();
  const results = skills.filter((skill) => {
    if (
      (category && category !== skill.category) ||
      (source && source !== skillSource(skill))
    ) {
      return false;
    }
    return [
      skill.name,
      skill.alias,
      skill.author,
      skill.repo,
      skill.upstream?.repo,
      skill.category,
      skill.description,
    ].some((field) => field?.toLowerCase().includes(search) === true);
  });

  return (
    <section
      aria-label={t("Skill catalog")}
      className="mt-10 animate-fade-up animate-delay-75"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_15rem_11rem]">
        <TextSearch.Root
          aria-label={t("Search skills")}
          className="min-w-0 sm:col-span-2 lg:col-span-1"
          onValueChange={setQuery}
          value={query}
        >
          <Form.Field className="min-w-0">
            <TextSearch.Icon aria-hidden />
            <Input placeholder={t("Search skills or authors")} />
            <TextSearch.ClearButton />
          </Form.Field>
        </TextSearch.Root>
        <SkillFilter
          options={categoryOptions}
          label={t("Filter by category")}
          onChange={setCategory}
          placeholder={t("Search categories")}
          value={category}
        />
        <SkillFilter
          options={sourceOptions}
          label={t("Filter by source")}
          onChange={setSource}
          placeholder={t("Search sources")}
          value={source}
        />
      </div>
      <div className="my-3 flex h-8 items-center justify-between gap-2 text-sm">
        <p aria-live="polite" className="text-muted-fg">
          {t(
            "{count, plural, =0 {No skills found.} one {# skill} other {# skills}}",
            { count: results.length }
          )}
        </p>
        {(query || category || source) && (
          <Button
            onClick={() => {
              setQuery("");
              setCategory("");
              setSource("");
            }}
            size="sm"
            variant="ghost"
          >
            {t("Clear filters")}
          </Button>
        )}
      </div>
      <ul className="grid gap-4 md:grid-cols-2">
        {results.map((skill) => (
          <SkillCard key={skill.alias ?? skill.name} skill={skill} />
        ))}
      </ul>
    </section>
  );
}
