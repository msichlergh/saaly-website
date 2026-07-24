import Image from "next/image";
import type { ComponentType } from "react";

import {
  AiAssistantIcon,
  AnalyticsIcon,
  OperationsIcon,
  UsersIcon,
  type IconProps,
} from "@/components/icons";
import { cn } from "@/lib/utils";
import type { Stat, TeamUseCase } from "@/types/saaly";

/** A use case plus the extracted SVG that labels it. */
interface TeamUseCaseItem extends TeamUseCase {
  Icon: ComponentType<IconProps>;
}

const USE_CASES: readonly TeamUseCaseItem[] = [
  {
    Icon: AiAssistantIcon,
    title: "Product & engineering",
    description:
      "Ship faster with AI-assisted workflows and smarter seamless execution for high-growth modern teams.",
  },
  {
    Icon: AnalyticsIcon,
    title: "Marketing & growth",
    description:
      "Turn data into actionable insights and build driving scalable growth systems with AI-powered intelligence.",
  },
  {
    Icon: UsersIcon,
    title: "Sales & CRM",
    description:
      "Manage pipelines, automate follow-ups, and accelerate high-value deals efficiently across your sales workflow.",
  },
  {
    Icon: OperationsIcon,
    title: "Operations & automation",
    description:
      "Streamline processes and optimize operations without manual overhead using AI-driven automation.",
  },
];

const STATS: readonly Stat[] = [
  { value: "10X", label: "Faster execution" },
  { value: "50M+", label: "Workflows processed" },
  { value: "90%", label: "Workstream reduced" },
  { value: "24/7", label: "Automated execution" },
];

const IMAGE_SRC = "/images/teams/process-diagram.png";
const IMAGE_ALT =
  "Diagram illustrating various types of business processes, including operational, management, and support processes.";

/* The image is flush to the container's left edge, so the horizontal rhythm of
   the text columns comes from their own padding: 40px at >=1280, 24px at >=768. */
const COLUMN_PADDING_CLASS = "px-0 md:px-6 xl:px-10";

/* Each use case occupies a quarter of the 637px body (159.25px). Expressing it
   as h-1/4 also spreads the four items evenly at 768-1279px, where the row
   height is driven by the image instead of a fixed 637px. The 23px lead-in puts
   the first title's baseline 45px below the body top, as on the live site. */
const USE_CASE_CLASS = "flex flex-col gap-[13px] md:h-1/4 md:pt-[23px]";

const ICON_WRAPPER_CLASS =
  "flex size-8 shrink-0 items-center justify-center rounded-[4px] text-ink";

function UseCase({ Icon, title, description }: TeamUseCaseItem) {
  return (
    <div className={USE_CASE_CLASS}>
      <div className="flex items-center gap-3">
        <span className={ICON_WRAPPER_CLASS}>
          <Icon className="size-[18px]" />
        </span>
        <h3 className="font-heading text-[18px] leading-[21.6px] font-medium text-ink">
          {title}
        </h3>
      </div>
      <p className="max-w-[400px] text-[14px] leading-[19.6px] text-muted-ink">
        {description}
      </p>
    </div>
  );
}

function StatCell({ value, label }: Stat) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <p
        className={cn(
          "font-heading font-medium text-ink",
          "text-[32px] leading-[38.4px] tracking-[-1.28px]",
          "xl:text-[40px] xl:leading-[48px] xl:tracking-[-1.6px]",
        )}
      >
        {value}
      </p>
      <p className="text-[14px] leading-[19.6px] font-medium text-muted-ink">
        {label}
      </p>
    </div>
  );
}

export function TeamsSection() {
  return (
    <section className="bg-white">
      <div className="px-6 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] py-20">
          <header
            className={cn(
              "flex flex-col items-center gap-4 text-center",
              COLUMN_PADDING_CLASS,
            )}
          >
            <h2 className="max-w-[320px] font-heading text-[36px] leading-[43.2px] font-medium tracking-[-0.72px] text-ink">
              One platform. Built for every team
            </h2>
            <p className="max-w-[440px] text-[16px] leading-[25.6px] text-muted-ink">
              From product to growth, unify workflows, automate processes, and
              move faster your business with AI.
            </p>
          </header>

          {/* Below 768px this collapses to a single column and the DOM order —
              image, then the four use cases — becomes the reading order. The
              678:555 ratio is kept as fr units so the row never overflows the
              container on viewports narrower than 1425px. */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-0 xl:h-[637px] xl:grid-cols-[678fr_555fr]">
            <Image
              src={IMAGE_SRC}
              alt={IMAGE_ALT}
              width={678}
              height={637}
              sizes="(min-width: 1280px) 678px, (min-width: 768px) 50vw, 100vw"
              className="h-auto w-full object-contain md:h-full"
            />

            <div
              className={cn(
                "flex flex-col gap-8 md:h-full md:gap-0",
                COLUMN_PADDING_CLASS,
              )}
            >
              {USE_CASES.map((useCase) => (
                <UseCase key={useCase.title} {...useCase} />
              ))}
            </div>
          </div>

          <div
            className={cn(
              "grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4",
              COLUMN_PADDING_CLASS,
            )}
          >
            {STATS.map((stat) => (
              <StatCell key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
