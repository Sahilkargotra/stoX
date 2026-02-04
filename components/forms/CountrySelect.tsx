import React, { useState, useMemo } from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import countries from "world-countries";

// Shadcn/ui components
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";

export default function CountrySelector() {
  const [open, setOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCountryCode, setSelectedCountryCode] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Get all countries with their flags from world-countries
  const countryList = useMemo(() => {
    return countries
      .map((country) => ({
        code: country.cca2,
        label: country.name.common,
        flag: country.flag,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, []);

  // Filter countries based on search
  const filteredCountries = useMemo(() => {
    if (!searchQuery) return countryList;
    return countryList.filter((country) =>
      country.label.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [countryList, searchQuery]);

  return (
    <div className="w-full space-y-4">
      <div className="space-y-2">
        <Label htmlFor="country-selector" className="text-sm font-medium">
          Select Country
        </Label>

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              id="country-selector"
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-full h-12 justify-between bg-gray-800"
            >
              {selectedCountry ? (
                <span className="flex items-center gap-2">
                  <span className="text-xl">
                    {selectedCountryCode &&
                      countryList.find((c) => c.code === selectedCountryCode)
                        ?.flag}
                  </span>
                  {selectedCountry}
                </span>
              ) : (
                "Select country..."
              )}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>

          <PopoverContent className="w-full p-0 !bg-gray-800" align="start">
            <Command className="bg-gray-800">
              {/* Sticky search bar */}
              <div className="sticky top-0 z-10 bg-gray-800 border-b border-gray-700 p-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search country..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-9 pl-9 bg-gray-900 border-gray-700 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-600"
                  />
                </div>
              </div>

              <CommandList className="max-h-[300px] w-72 overflow-y-auto">
                <CommandEmpty className="py-6 text-center text-sm text-gray-400">
                  No country found.
                </CommandEmpty>
                <CommandGroup>
                  {filteredCountries.map((country) => (
                    <CommandItem
                      key={country.code}
                      value={country.label}
                      onSelect={(currentValue) => {
                        setSelectedCountry(
                          currentValue === selectedCountry ? "" : currentValue,
                        );
                        setSelectedCountryCode(
                          currentValue === selectedCountry ? "" : country.code,
                        );
                        setOpen(false);
                        setSearchQuery("");
                      }}
                      className="cursor-pointer"
                    >
                      <Check
                        className={`mr-2 h-4 w-4 ${
                          selectedCountry === country.label
                            ? "opacity-100"
                            : "opacity-0"
                        }`}
                      />
                      <span className="text-xl mr-2">{country.flag}</span>
                      {country.label}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
