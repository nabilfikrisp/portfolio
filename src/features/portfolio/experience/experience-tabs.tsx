"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { type ReactNode, useState } from "react";

interface ExperienceTabsProps {
  heading: ReactNode;
  workList: ReactNode;
  educationList: ReactNode;
}

const TAB_TRIGGER = cn(
  "text-my-ink focus-visible:outline-my-focus min-h-11 rounded-none rounded-ee-[10px] border-0 bg-transparent px-3 text-sm font-bold shadow-none",
  "data-[state=active]:bg-my-accent-green data-[state=active]:text-my-action-foreground data-[state=active]:shadow-none",
  "dark:data-[state=active]:bg-my-accent-green dark:data-[state=active]:text-my-action-foreground dark:data-[state=active]:border-transparent",
  "data-[state=inactive]:border-0 data-[state=inactive]:bg-transparent data-[state=inactive]:shadow-none data-[state=inactive]:hover:underline",
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:ring-0",
);

export function ExperienceTabs({
  heading,
  workList,
  educationList,
}: ExperienceTabsProps) {
  const [tab, setTab] = useState("work");

  return (
    <Tabs
      value={tab}
      onValueChange={setTab}
      className="gap-3.5"
    >
      <div className="border-my-ink flex items-center justify-between gap-3 border-b pb-3">
        {heading}
        <TabsList
          aria-labelledby="experience-title"
          className="h-auto w-fit gap-1 self-center bg-transparent p-0"
        >
          <TabsTrigger
            value="work"
            className={TAB_TRIGGER}
          >
            Work
          </TabsTrigger>
          <TabsTrigger
            value="education"
            className={TAB_TRIGGER}
          >
            Education
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="work">{workList}</TabsContent>
      <TabsContent value="education">{educationList}</TabsContent>
    </Tabs>
  );
}
