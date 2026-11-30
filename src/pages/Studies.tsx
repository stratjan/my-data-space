import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import StudyOverview from "@/components/studies/StudyOverview";
import { FlaskConical, FileDown } from "lucide-react";

interface StudyDocument {
  label: string;
  url: string;
}

interface Study {
  id: string;
  name: string;
  phase: string;
  status: string;
  population: string;
  nctId?: string;
  documents?: StudyDocument[];
  inclusion?: string[];
  exclusion?: string[];
}

export function retainedProjects<T extends { id: string }>(studies: T[]): T[] {
  return studies.filter((study) => study.id === "schnueffelhunde" || study.id === "biobank-stammzellen");
}

function StudyCard({ study }: { study: Study }) {
  return (
    <div className="rounded-lg bg-card border border-border p-5 flex items-start gap-3">
      <div className="inline-flex p-2 rounded-lg bg-primary/10 text-primary shrink-0"><FlaskConical className="h-5 w-5" /></div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="font-semibold text-card-foreground text-lg">{study.name}</h2>
          {study.phase && <Badge variant="secondary" className="text-xs">{study.phase}</Badge>}
          {study.status && <Badge className="text-xs bg-clinical-green-light text-clinical-green border-0">{study.status}</Badge>}
        </div>
        <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{study.population}</p>
        {study.nctId && <Button variant="link" asChild className="p-0 h-auto mt-2 text-xs whitespace-normal"><a href={`https://clinicaltrials.gov/study/${study.nctId}`} target="_blank" rel="noopener noreferrer">{study.nctId} → ClinicalTrials.gov</a></Button>}
        {study.documents && study.documents.length > 0 && <div className="flex flex-wrap gap-2 mt-2">
          {study.documents.map((doc) => <Button key={doc.url} variant="secondary" size="sm" asChild className="h-auto py-2 whitespace-normal"><a href={doc.url} target="_blank" rel="noopener noreferrer" download><FileDown />{doc.label}</a></Button>)}
        </div>}
      </div>
    </div>
  );
}

export default function Studies() {
  const [studies, setStudies] = useState<Study[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch("/studies/studies.json", { cache: "no-store" });
        if (r.ok && (r.headers.get("content-type") || "").includes("json")) {
          const data = await r.json();
          setStudies(retainedProjects(Array.isArray(data) ? data : data.items || []));
        }
      } catch { /* ignore */ }
    })();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Studienportal</h1>
        <p className="text-sm text-muted-foreground">
          Aktuelle Studien und begleitende Dokumente
        </p>
      </div>

      <StudyOverview />

      <div className="space-y-4">
        {studies.map((s) => (
          <StudyCard key={s.id} study={s} />
        ))}
        {studies.length === 0 && (
          <p className="text-muted-foreground text-sm">Keine Studien vorhanden.</p>
        )}
      </div>
    </div>
  );
}