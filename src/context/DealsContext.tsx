import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { dealsSeed } from "@/data/seed";
import type { Deal, DealSplit, PipelineStage } from "@/types";

type DealsContextValue = {
  deals: Deal[];
  getDeal: (id: string) => Deal | undefined;
  addDeal: (input: {
    name: string;
    brand: string;
    value: number;
    splits?: DealSplit[];
  }) => string;
  moveDealToStage: (dealId: string, stage: PipelineStage) => void;
  updateDealSplits: (dealId: string, splits: DealSplit[]) => void;
  updateDealNotes: (dealId: string, notes: string) => void;
  updateDealValue: (dealId: string, value: number) => void;
  setDealPaymentPaid: (dealId: string, paid: boolean) => void;
};

const DealsContext = createContext<DealsContextValue | null>(null);

export function DealsProvider({ children }: { children: ReactNode }) {
  const [deals, setDeals] = useState<Deal[]>(() =>
    dealsSeed.map((d) => ({ ...d, splits: d.splits.map((s) => ({ ...s })) })),
  );

  const getDeal = useCallback(
    (id: string) => deals.find((d) => d.id === id),
    [deals],
  );

  const addDeal = useCallback(
    (input: {
      name: string;
      brand: string;
      value: number;
      splits?: DealSplit[];
    }) => {
      const id = `d-${crypto.randomUUID().slice(0, 8)}`;
      const splits =
        input.splits && input.splits.length > 0
          ? input.splits
          : [{ collaboratorId: "c1", percent: 100 }];
      const deal: Deal = {
        id,
        name: input.name,
        brand: input.brand,
        value: input.value,
        stage: "lead",
        paymentPaid: false,
        notes: "",
        splits,
      };
      setDeals((prev) => [...prev, deal]);
      return id;
    },
    [],
  );

  const moveDealToStage = useCallback((dealId: string, stage: PipelineStage) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === dealId ? { ...d, stage } : d)),
    );
  }, []);

  const updateDealSplits = useCallback((dealId: string, splits: DealSplit[]) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === dealId ? { ...d, splits: [...splits] } : d)),
    );
  }, []);

  const updateDealNotes = useCallback((dealId: string, notes: string) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === dealId ? { ...d, notes } : d)),
    );
  }, []);

  const updateDealValue = useCallback((dealId: string, value: number) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === dealId ? { ...d, value } : d)),
    );
  }, []);

  const setDealPaymentPaid = useCallback((dealId: string, paid: boolean) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === dealId ? { ...d, paymentPaid: paid } : d)),
    );
  }, []);

  const value = useMemo(
    () => ({
      deals,
      getDeal,
      addDeal,
      moveDealToStage,
      updateDealSplits,
      updateDealNotes,
      updateDealValue,
      setDealPaymentPaid,
    }),
    [
      deals,
      getDeal,
      addDeal,
      moveDealToStage,
      updateDealSplits,
      updateDealNotes,
      updateDealValue,
      setDealPaymentPaid,
    ],
  );

  return (
    <DealsContext.Provider value={value}>{children}</DealsContext.Provider>
  );
}

export function useDeals() {
  const ctx = useContext(DealsContext);
  if (!ctx) throw new Error("useDeals must be used within DealsProvider");
  return ctx;
}
