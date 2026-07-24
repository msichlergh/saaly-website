import Link from "next/link";

import { OPEN_ROLES_ID, openRoleDepartments, openRolesHeader } from "@/content/career";
import { cn } from "@/lib/utils";

const FOCUS_RING =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const HEADER_CLASS =
  "flex flex-col items-center gap-4 px-0 text-center md:px-10";

const HEADING_CLASS = cn(
  "max-w-[520px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const LEAD_CLASS = "max-w-[440px] text-[16px] leading-[25.6px] text-muted-ink";

/* The list inherits the same 40px inner inset every other section body uses. */
const LIST_CLASS = "flex flex-col gap-[60px] px-0 md:px-6 xl:px-10";

/* 24px sits one step above the 18px role title on the -0.02em tracking ramp,
   which is what separates a department from the roles under it. */
const DEPARTMENT_CLASS =
  "font-heading text-[24px] leading-[28.8px] font-medium tracking-[-0.48px] text-ink";

/* A hairline under every row, including the last, closes the group off the way
   the live list does. */
const ROW_CLASS = "border-b border-line";

const ROW_LINK_CLASS = cn(
  "flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between",
  "group/role rounded-[6px]",
  FOCUS_RING,
);

const ROLE_TITLE_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

/* Location and employment type share one muted 14/400 line, separated by a
   middot that is hidden from assistive tech. */
const ROLE_META_CLASS =
  "flex flex-wrap items-center gap-x-2 text-[14px] leading-[19.6px] font-normal text-muted-ink";

const ROLE_LOCATION_CLASS = "font-normal text-muted-ink";

/* Tertiary button: `bg-surface-2` filling to `bg-line` on hover. The row is the
   link, so the hover state is driven from the row rather than the chip. */
const APPLY_CLASS = cn(
  "inline-flex h-9 shrink-0 items-center justify-center self-start rounded-[6px] bg-surface-2 px-4 sm:self-auto",
  "text-[14px] leading-[19.6px] font-medium whitespace-nowrap text-ink",
  "transition-colors duration-150 group-hover/role:bg-line",
);

export function OpenRoles() {
  return (
    <section id={OPEN_ROLES_ID} className="scroll-mt-[68px] bg-white">
      <div className="px-6 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20">
          <header className={HEADER_CLASS}>
            <h2 className={HEADING_CLASS}>{openRolesHeader.title}</h2>
            <p className={LEAD_CLASS}>{openRolesHeader.lead}</p>
          </header>

          <div className={LIST_CLASS}>
            {openRoleDepartments.map((department) => (
              <div key={department.name} className="flex flex-col gap-4">
                <h3 className={DEPARTMENT_CLASS}>{department.name}</h3>

                <ul>
                  {department.roles.map((role) => (
                    <li key={role.title} className={ROW_CLASS}>
                      {/* The whole row is one link, so the "Apply" chip stays a
                          span and screen readers announce a single target. */}
                      <Link href="#" className={ROW_LINK_CLASS}>
                        <div className="flex flex-col gap-1">
                          <h4 className={ROLE_TITLE_CLASS}>{role.title}</h4>
                          <div className={ROLE_META_CLASS}>
                            <h5 className={ROLE_LOCATION_CLASS}>
                              {role.location}
                            </h5>
                            <span aria-hidden="true">&middot;</span>
                            <span>{role.type}</span>
                          </div>
                        </div>

                        <span className={APPLY_CLASS}>
                          {openRolesHeader.applyLabel}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
