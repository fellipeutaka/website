"use client";

import { Field } from "@base-ui/react/field";
import { useExtracted } from "next-intl";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import { cva } from "~/lib/cva";

import { Button } from "./button";
import type { ButtonProps } from "./button";
import { Icons } from "./icons";
import { Spinner } from "./spinner";

interface SearchState {
  label: string;
  onValueChange: (value: string) => void;
  value: string;
}

export const SearchContext = createContext<SearchState | null>(null);

interface TextSearchRootProps extends Omit<
  Field.Root.Props,
  "onChange" | "defaultValue"
> {
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  value?: string;
}

export const TextFieldStyles = {
  Root: cva({
    base: ["group flex flex-col gap-y-1.5"],
  }),
  Icon: cva({
    base: ["ml-2.5 size-4 shrink-0 text-muted-fg group-disabled:text-muted-fg"],
  }),
  ClearButton: cva({
    base: [
      "mr-1 size-8 text-muted-fg hover:bg-transparent hover:text-fg pressed:bg-transparent pressed:text-fg group-empty:invisible",
    ],
  }),
};

export function TextSearchRoot({
  className,
  value,
  defaultValue = "",
  onValueChange,
  children,
  ...props
}: TextSearchRootProps) {
  const t = useExtracted("client");
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const updateValue = useCallback(
    (next: string) => {
      if (value === undefined) {
        setUncontrolledValue(next);
      }
      onValueChange?.(next);
    },
    [value, onValueChange]
  );
  const label = props["aria-label"] ?? t("Search...");
  const context = useMemo(
    () => ({
      value: value ?? uncontrolledValue,
      onValueChange: updateValue,
      label,
    }),
    [value, uncontrolledValue, updateValue, label]
  );
  return (
    <SearchContext value={context}>
      <Field.Root
        {...props}
        className={(values) =>
          TextFieldStyles.Root({
            className:
              typeof className === "function" ? className(values) : className,
          })
        }
        data-empty={(value ?? uncontrolledValue).length === 0 ? "" : undefined}
      >
        {children}
      </Field.Root>
    </SearchContext>
  );
}

export function TextSearchIcon({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  return (
    <Icons.Search {...props} className={TextFieldStyles.Icon({ className })} />
  );
}

export function TextSearchSpinner({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  return <Spinner {...props} className={TextFieldStyles.Icon({ className })} />;
}

export function TextSearchClearButton({
  className,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const t = useExtracted("client");
  const search = useContext(SearchContext);
  return (
    <Button
      aria-label={t("Clear search")}
      className={(values) =>
        TextFieldStyles.ClearButton({
          className:
            typeof className === "function" ? className(values) : className,
        })
      }
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) {
          return;
        }
        search?.onValueChange("");
        event.currentTarget.parentElement?.querySelector("input")?.focus();
      }}
      size="icon"
      variant="ghost"
      {...props}
    >
      {children ?? <Icons.X className="size-4" />}
    </Button>
  );
}

export const TextSearch = {
  Root: TextSearchRoot,
  Icon: TextSearchIcon,
  Spinner: TextSearchSpinner,
  ClearButton: TextSearchClearButton,
};
