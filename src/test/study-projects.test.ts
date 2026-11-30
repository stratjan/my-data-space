import { expect, it } from "vitest";
import { retainedProjects } from "@/pages/Studies";

it("retains only Schnüffelhunde and Biobank Stammzellbiologie below the overview", () => {
  const projects = [
    { id: "krascendo-02" },
    { id: "artemide-lung02" },
    { id: "artemide-lung03" },
    { id: "schnueffelhunde" },
    { id: "bi-1206-03" },
    { id: "biobank-stammzellen" },
    { id: "other-project" },
  ];
  expect(retainedProjects(projects).map((project) => project.id)).toEqual([
    "schnueffelhunde",
    "biobank-stammzellen",
  ]);
});