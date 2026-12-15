import { getDocsTocs } from "@/lib/markdown";
import type { TocEntry } from "@/lib/markdown";
import TocObserver from "./toc-observer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dictionary } from "@/lib/dictionaries";

export default async function Toc({
  path,
  dict,
}: {
  path: string;
  dict: Dictionary;
}) {
  const tocs = await getDocsTocs(path);

  return <TocSidebar data={tocs} title={dict.docs.on_this_page} />;
}

export function TocSidebar({
  data,
  title,
}: {
  data: TocEntry[];
  title: string;
}) {
  return (
    <div className="lg:flex hidden toc flex-[1.5] min-w-59.5 py-9 sticky top-16 h-[96.95vh]">
      <div className="flex min-w-0 w-full flex-col gap-3 pl-2">
        <h3 className="font-semibold text-sm">{title}</h3>
        <ScrollArea className="min-w-0 w-full pb-2 pt-0.5 overflow-y-auto">
          <TocObserver data={data} />
        </ScrollArea>
      </div>
    </div>
  );
}
