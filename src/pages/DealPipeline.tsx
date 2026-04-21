import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDeals } from "@/context/DealsContext";
import { NewDealModal } from "@/components/NewDealModal";
import { formatMoney } from "@/lib/format";
import type { Deal, PipelineStage } from "@/types";

const STAGES: {
  id: PipelineStage;
  label: string;
  headerClass: string;
  countClass: string;
}[] = [
  { id: "lead", label: "Lead", headerClass: "text-gray-900", countClass: "text-gray-500" },
  {
    id: "negotiation",
    label: "Negotiation",
    headerClass: "text-blue-700",
    countClass: "text-blue-600/80",
  },
  {
    id: "closed",
    label: "Closed",
    headerClass: "text-emerald-700",
    countClass: "text-emerald-600/80",
  },
  {
    id: "paid",
    label: "Paid",
    headerClass: "text-[#7C3AED]",
    countClass: "text-[#6d28d9]/80",
  },
];

function isStage(id: string): id is PipelineStage {
  return STAGES.some((s) => s.id === id);
}

function DealCardVisual({
  deal,
  className = "",
  dimmed,
}: {
  deal: Deal;
  className?: string;
  dimmed?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border border-gray-100 bg-white p-4 shadow-sm ${dimmed ? "opacity-40" : ""} ${className}`}
    >
      <div>
        <p className="font-bold text-gray-900">{deal.name}</p>
        <p className="mt-1 text-sm text-gray-500">{deal.brand}</p>
        <p className="mt-3 text-sm font-bold text-gray-900">{formatMoney(deal.value)}</p>
      </div>
      <div className="mt-3 border-t border-gray-50 pt-2">
        <Link
          to={`/deals/${deal.id}`}
          className="text-sm font-semibold text-gray-900 hover:text-[#7C3AED]"
          onClick={(e) => e.stopPropagation()}
        >
          View deal
        </Link>
      </div>
    </div>
  );
}

function DraggableDealCard({ deal }: { deal: Deal }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: deal.id,
  });
  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <div ref={setNodeRef} style={style}>
      <div
        {...listeners}
        {...attributes}
        className="cursor-grab active:cursor-grabbing"
      >
        <DealCardVisual deal={deal} dimmed={isDragging} />
      </div>
    </div>
  );
}

function Column({
  stage,
  deals,
  headerClass,
  countClass,
  label,
}: {
  stage: PipelineStage;
  deals: Deal[];
  headerClass: string;
  countClass: string;
  label: string;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: stage });
  const total = deals.reduce((s, d) => s + d.value, 0);

  return (
    <div className="flex min-h-[420px] w-72 shrink-0 flex-col">
      <div className={`mb-3 px-1 ${headerClass}`}>
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-bold">{label}</span>
          <span className={`text-xs font-semibold ${countClass}`}>{deals.length}</span>
        </div>
        <p className={`mt-0.5 text-xs font-medium ${countClass}`}>{formatMoney(total)}</p>
      </div>
      <div
        ref={setNodeRef}
        className={`flex flex-1 flex-col gap-3 rounded-2xl bg-gray-100/60 p-2 transition-colors ${
          isOver ? "ring-2 ring-[#7C3AED]/40 ring-offset-2 ring-offset-[#F9FAFB]" : ""
        }`}
      >
        {deals.map((d) => (
          <DraggableDealCard key={d.id} deal={d} />
        ))}
      </div>
    </div>
  );
}

export function DealPipeline() {
  const { deals, moveDealToStage } = useDeals();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  const byStage = useMemo(() => {
    const map: Record<PipelineStage, Deal[]> = {
      lead: [],
      negotiation: [],
      closed: [],
      paid: [],
    };
    for (const d of deals) {
      map[d.stage].push(d);
    }
    return map;
  }, [deals]);

  const activeDeal = activeId ? deals.find((d) => d.id === activeId) : undefined;

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveId(null);
    if (!over) return;
    const dealId = String(active.id);
    const overId = String(over.id);
    let target: PipelineStage | undefined;
    if (isStage(overId)) target = overId;
    else {
      const hit = deals.find((d) => d.id === overId);
      target = hit?.stage;
    }
    if (target) moveDealToStage(dealId, target);
  }

  return (
    <div className="p-8 lg:p-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Deal Pipeline</h1>
          <p className="mt-1 text-gray-500">Track your deals through the sales process</p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="rounded-full bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#6d28d9]"
        >
          + New Deal
        </button>
      </header>

      <DndContext
        sensors={sensors}
        onDragStart={({ active }) => setActiveId(String(active.id))}
        onDragCancel={() => setActiveId(null)}
        onDragEnd={onDragEnd}
      >
        <div className="flex gap-5 overflow-x-auto pb-4">
          {STAGES.map((col) => (
            <Column
              key={col.id}
              stage={col.id}
              label={col.label}
              headerClass={col.headerClass}
              countClass={col.countClass}
              deals={byStage[col.id]}
            />
          ))}
        </div>
        <DragOverlay>
          {activeDeal ? (
            <DealCardVisual deal={activeDeal} className="rotate-1 shadow-lg ring-2 ring-[#7C3AED]/25" />
          ) : null}
        </DragOverlay>
      </DndContext>

      <NewDealModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
