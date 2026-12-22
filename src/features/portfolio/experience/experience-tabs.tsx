"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { type ComponentProps, type ReactNode, useState } from "react";

type ExperienceTabTriggerProps = ComponentProps<typeof TabsTrigger> & {
  children: ReactNode;
};

function ExperienceTabTrigger({
  children,
  ...props
}: ExperienceTabTriggerProps) {
  return (
    <TabsTrigger
      {...props}
      className={cn(
        "text-my-primary-foreground relative z-10 flex-1 text-center",
        "hover:text-gray-200",
        "data-[state=active]:bg-transparent data-[state=active]:shadow-none",
        "dark:text-my-primary-foreground dark:hover:text-my-paragraph-secondary dark:data-[state=active]:border-none dark:data-[state=active]:bg-transparent",
      )}
    >
      {children}
    </TabsTrigger>
  );
}

interface ExperienceTabsProps {
  workList: ReactNode;
  educationList: ReactNode;
}

export function ExperienceTabs({
  workList,
  educationList,
}: ExperienceTabsProps) {
  const [tab, setTab] = useState("work");

  return (
    <Tabs
      value={tab}
      onValueChange={setTab}
    >
      <TabsList className="bg-my-accent-green relative w-full rounded-lg">
        <span
          className={cn(
            "bg-my-accent-orange absolute inset-0 my-1 w-[calc(50%-4px)] rounded-md shadow-lg transition-all duration-300 ease-out",
            tab === "work" ? "ml-1 translate-x-0" : "ml-1 translate-x-full",
          )}
        />

        <ExperienceTabTrigger value="work">Work</ExperienceTabTrigger>
        <ExperienceTabTrigger value="education">Education</ExperienceTabTrigger>
      </TabsList>

      <TabsContent value="work">{workList}</TabsContent>
      <TabsContent value="education">{educationList}</TabsContent>
    </Tabs>
  );
}
