import { useState } from "react";
import { ChevronDown, ChevronUp, FileDown, LayoutGrid, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import hierarchy from "@/assets/studienfinder-12-2026-hierarchie.jpg.asset.json";
import concepts from "@/assets/studienfinder-12-2026-therapiekonzepte.jpg.asset.json";
import powerpoint from "@/assets/studienfinder-12-2026.pptx.asset.json";
import pdf from "@/assets/studienfinder-12-2026.pdf.asset.json";
import linkPages from "@/data/study-overview-links.json";

const slides = [
  { image: hierarchy.url, title: "Welche Studie kommt infrage?" },
  { image: concepts.url, title: "Therapiekonzepte im Überblick" },
];

function LinkedSlide({ index }: { index: number }) {
  const slide = slides[index];
  const page = linkPages[index];
  if (!slide || !page) return null;
  return (
    <div className="relative" data-study-slide={index}>
      <img src={slide.image} alt={slide.title} className="block w-full h-auto" />
      {page.links.map((link) => (
        <Button key={link.nctId} variant="link" asChild className="absolute h-auto min-h-0 rounded-sm p-0 hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring"
          style={{ left: `${link.x}%`, top: `${link.y}%`, width: `${link.width}%`, height: `${link.height}%` }}>
          <a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`${link.name} – ${link.nctId}`} title={`${link.name} – ${link.nctId}`}>
            <span className="sr-only">{link.name} – {link.nctId}</span>
          </a>
        </Button>
      ))}
    </div>
  );
}

export default function StudyOverview() {
  const [open, setOpen] = useState(true);
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <section className="mb-6 border border-border rounded-lg bg-card overflow-hidden">
      <div className="flex items-center flex-wrap gap-2 p-4">
        <Button variant="ghost" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="study-overview-slides"
          className="h-auto min-w-0 w-full flex-none sm:w-auto sm:flex-1 justify-start whitespace-normal text-left p-1">
          <LayoutGrid className="text-primary shrink-0" />
          <span className="flex-1"><span className="block text-lg font-semibold">Studienübersicht</span><span className="block text-sm font-normal text-muted-foreground">Stand Dezember 2026</span></span>
          {open ? <ChevronUp /> : <ChevronDown />}
        </Button>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" asChild><a href={pdf.url} target="_blank" rel="noopener noreferrer"><FileDown />PDF</a></Button>
          <Button variant="secondary" size="sm" asChild><a href={powerpoint.url} download="Studienfinder_UKS_12-2026.pptx"><FileDown />PowerPoint</a></Button>
        </div>
      </div>
      {open && <div id="study-overview-slides" className="border-t p-3 sm:p-4 space-y-5">
        {slides.map((slide, index) => <div key={slide.title}>
          <div className="flex items-center justify-between gap-2 mb-2">
            <h2 className="text-sm font-medium">{slide.title}</h2>
            <Button variant="ghost" size="icon" onClick={() => setExpanded(index)} aria-label={`${slide.title} vergrößern`} title="Vergrößern"><Maximize2 /></Button>
          </div>
          <LinkedSlide index={index} />
        </div>)}
      </div>}
      <Dialog open={expanded !== null} onOpenChange={(value) => { if (!value) setExpanded(null); }}>
        <DialogContent className="max-w-[96vw] p-3 sm:p-6">
          <DialogTitle className="pr-6">{expanded !== null ? slides[expanded]?.title : "Studienübersicht"}</DialogTitle>
          <div className="overflow-auto max-h-[80vh]">
            <div className="min-w-[960px]">{expanded !== null && <LinkedSlide index={expanded} />}</div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}