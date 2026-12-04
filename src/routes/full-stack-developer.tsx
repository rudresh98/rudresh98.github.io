import { createFileRoute } from "@tanstack/react-router";
import {
  pageHead,
  pageSeo,
  breadcrumbJsonLd,
  faqJsonLd,
  roleJsonLd,
} from "@/lib/seo";
import { getRole, roleFaqs, roleText } from "@/lib/roles";
import { navText } from "@/lib/navigation";
import { Collaboration } from "@/components/portfolio/work";
import { RoleLanding } from "@/components/portfolio/roles";

const role = getRole("full-stack-developer")!;
export const Route = createFileRoute("/full-stack-developer")({
  head: ({ match }) => {
    const locale = match.context.locale;
    return pageHead(
      pageSeo[role.path].title,
      pageSeo[role.path].description,
      role.path,
      {
        fullTitle: true,
        locale,
        jsonLd: [
          roleJsonLd(role, locale),
          breadcrumbJsonLd(
            [
              { name: navText("/", locale).label, path: "/" },
              { name: roleText(role, locale).title, path: role.path },
            ],
            locale,
          ),
          faqJsonLd(role.path, roleFaqs(role, locale), locale),
        ],
      },
    );
  },
  component: RolePage,
});
function RolePage() {
  return (
    <>
      <RoleLanding role={role} />
      <Collaboration />
    </>
  );
}
