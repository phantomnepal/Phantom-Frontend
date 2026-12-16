
"use client"

import * as React from "react"

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"

interface MultiSelectProps {
  items: string[]
  placeholder?: string
  defaultValue?: string[]
  onChange?: (values: string[]) => void
}

export function MultiSelect({
  items,
  placeholder = "Select options...",
  defaultValue = [],
  onChange,
}: MultiSelectProps) {

  const anchor = useComboboxAnchor()

  return (
    <Combobox
      multiple
      autoHighlight
      items={items}
      defaultValue={defaultValue}
      onValueChange={(values) => onChange?.(values)}
    >
      <ComboboxChips ref={anchor} className="w-full">
        <ComboboxValue>
          {(values) => (
            <React.Fragment>
              {values.map((value: string) => (
                <ComboboxChip key={value}>
                  {value}
                </ComboboxChip>
              ))}

              <ComboboxChipsInput placeholder={placeholder} />
            </React.Fragment>
          )}
        </ComboboxValue>
      </ComboboxChips>

      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>No items found.</ComboboxEmpty>

        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
