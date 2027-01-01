import { useExtracted } from "next-intl";
import { useState } from "react";

import { Button } from "~/components/ui/button";
import { Command } from "~/components/ui/command";
import { Icons } from "~/components/ui/icons";
import { Popover } from "~/components/ui/popover";

interface FilterOption {
  label: string;
  value: string;
}

interface SkillFilterProps {
  options: FilterOption[];
  label: string;
  onChange: (value: string) => void;
  placeholder: string;
  value: string;
}

export function SkillFilter({
  options,
  label,
  onChange,
  placeholder,
  value,
}: SkillFilterProps) {
  const t = useExtracted("client");
  const [open, setOpen] = useState(false);
  const selected = options.find((item) => item.value === value);
  const groups = [{ value: label, items: options }];

  return (
    <Popover.Root onOpenChange={setOpen} open={open}>
      <Popover.Trigger
        render={
          <Button
            className="h-10 min-w-0 justify-between gap-2 rounded-lg px-3 font-normal"
            variant="outline"
          />
        }
      >
        <span className="sr-only">{label}</span>
        <span className="truncate">{selected?.label}</span>
        <Icons.Filter aria-hidden className="size-4 shrink-0" />
      </Popover.Trigger>
      <Popover.Content align="end" aria-label={label} className="p-0">
        <Command.Root
          className="max-h-(--available-height)"
          items={groups}
          itemToStringValue={(item: FilterOption) => item.label}
        >
          <Command.Input placeholder={placeholder} />
          <Command.Empty>{t("No results found.")}</Command.Empty>
          <Command.List>
            {(group: (typeof groups)[number]) => (
              <Command.Group items={group.items} key={group.value}>
                <Command.Collection>
                  {(item: FilterOption) => (
                    <Command.Item
                      key={item.value}
                      onClick={() => {
                        onChange(item.value);
                        setOpen(false);
                      }}
                      value={item}
                    >
                      <Icons.Check
                        aria-hidden
                        className="mr-2 size-4 opacity-0 transition-opacity data-[visible='true']:opacity-100"
                        data-visible={item.value === value}
                      />
                      {item.label}
                      {item.value === value && (
                        <span className="sr-only"> {t("(selected)")}</span>
                      )}
                    </Command.Item>
                  )}
                </Command.Collection>
              </Command.Group>
            )}
          </Command.List>
        </Command.Root>
      </Popover.Content>
    </Popover.Root>
  );
}
