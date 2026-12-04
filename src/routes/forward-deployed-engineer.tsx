import { createFileRoute } from "@tanstack/react-router";
import {
  pageHead,
  pageSeo,
  breadcrumbJsonLd,
  faqJsonLd,
  roleJsonLd,
} from "@/lib/seo";
import { getRole, roleFaqs } from "@/lib/roles";
import { Collaboration } from "@/components/portfolio/work";
import { RoleLanding } from "@/components/portfolio/roles";

const role = getRole("forward-deployed-engineer")!;
export const Route = createFileRoute("/forward-deployed-engineer")({
  head: () =>
    pageHead(
      pageSeo[role.path].title,
      pageSeo[role.path].description,
      role.path,
      {
        fullTitle: true,
        jsonLd: [
          roleJsonLd(role),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: role.title, path: role.path },
          ]),
          faqJsonLd(role.path, roleFaqs(role)),
        ],
      },
    ),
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
