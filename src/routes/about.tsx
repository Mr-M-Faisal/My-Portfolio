import { createFileRoute } from "@tanstack/react-router";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionHeading } from "@/components/portfolio/Reveal";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { LearningLog } from "@/components/portfolio/LearningLog";
import { Education } from "@/components/portfolio/Education";
import { Learning } from "@/components/portfolio/Learning";
import { portfolioHead } from "@/lib/portfolio-head";

const panels = [
  { id: "overview", label: "Overview", Content: About },
  { id: "skills", label: "Technical Skills", Content: Skills },
  { id: "experience", label: "Experience", Content: LearningLog },
  { id: "education", label: "Education", Content: Education },
  { id: "roadmap", label: "Learning Roadmap", Content: Learning },
] as const;

export const Route = createFileRoute("/about")({
  validateSearch: (search: Record<string, unknown>) => {
    const tab = panels.find((panel) => panel.id === search["tab"])?.id;
    return tab ? { tab } : {};
  },
  head: () =>
    portfolioHead(
      "/about",
      "About | Muhammad Faisal",
      "My software engineering background at NUML Faisalabad, technical skills, cloud experience and DevOps roadmap.",
    ),
  component: AboutPage,
});

function AboutPage() {
  const { tab } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <div className="mx-auto max-w-[67rem] px-4 pt-8 pb-16 sm:px-6 sm:pt-12">
      <SectionHeading page eyebrow="02 / About" title="About me" />
      <Tabs
        value={tab ?? "overview"}
        onValueChange={(value) =>
          void navigate({
            search: { tab: panels.find((p) => p.id === value)?.id ?? "overview" },
            resetScroll: false,
          })
        }
      >
        <TabsList
          aria-label="About me"
          className="mb-8 flex h-auto w-fit max-w-full flex-wrap justify-start gap-1 rounded-3xl border border-border bg-white/5 p-1.5"
        >
          {panels.map(({ id, label }) => (
            <TabsTrigger
              key={id}
              value={id}
              className="min-h-11 grow rounded-full px-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground sm:px-5"
            >
              {id === "skills" || id === "roadmap" ? (
                <>
                  <span className="sm:hidden">{id === "skills" ? "Skills" : "Roadmap"}</span>
                  <span className="hidden sm:inline">{label}</span>
                </>
              ) : (
                label
              )}
            </TabsTrigger>
          ))}
        </TabsList>
        {panels.map(({ id, Content }) => (
          <TabsContent key={id} value={id}>
            <Content />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
