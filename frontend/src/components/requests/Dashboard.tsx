"use client";

import { useState, useRef, type ReactNode } from "react";
import Header from "@/components/layout/Header";
import Icon from "@/components/ui/Icon";
import LoadError from "@/components/feedback/LoadError";
import { useRequests } from "@/hooks/useRequests";
import RequestCard from "./RequestCard";
import RequestDetails from "./RequestDetails";
import RequestForm from "./RequestForm";
import RequestStats from "./RequestStats";
import CategoryFilter from "./CategoryFilter";

const suggestedCategories = ["Cleaning", "Design", "Electrical", "IT Services", "Maintenance", "Moving", "Plumbing"];

export default function Dashboard({ children }: { children: ReactNode }) {
  const [category, setCategory] = useState("");
  const [modal, setModal] = useState<"create" | number | null>(null);
  const [created, setCreated] = useState(false);
  const listHeading = useRef<HTMLHeadingElement>(null);
  const all = useRequests();
  const filtered = useRequests(category || null);
  const list = category ? filtered : all;
  const categories = Array.from(new Set(all.requests.map((item) => item.category))).sort();
  const suggestions = Array.from(new Set([...suggestedCategories, ...categories])).sort();

  function handleCreated() {
    setModal(null);
    setCreated(true);
    setCategory("");
    all.refetch();
    requestAnimationFrame(() => {
      listHeading.current?.focus({ preventScroll: true });
      listHeading.current?.scrollIntoView({ block: "start" });
    });
  }

  return (
    <>
      <Header onCreate={() => setModal("create")} />
      <main className="page-shell pb-20">
        {children}
        <RequestStats requests={all.requests} pending={all.isLoading || !!all.error} />
        <section aria-labelledby="requests-heading" className="mt-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 id="requests-heading" tabIndex={-1} ref={listHeading} className="scroll-mt-6 text-3xl">Service requests</h2>
            <CategoryFilter categories={categories} value={category}
              onChange={(value) => { setCategory(value); setCreated(false); }} />
          </div>
          {created && (
            <div role="status" className="enter mb-5 flex items-center gap-3 rounded-2xl bg-mint p-4 text-sm font-semibold text-teal">
              <Icon name="check" />Request created successfully.
              <button className="ml-auto" aria-label="Dismiss confirmation" onClick={() => setCreated(false)}><Icon name="close" /></button>
            </div>
          )}
          {list.error && <LoadError message={list.error.message} retry={list.refetch} />}
          {list.isRefreshing && <p role="status" className="mb-4 text-sm text-muted">Refreshing requests…</p>}
          {list.isEmpty && (
            <div className="surface-card grid justify-items-center gap-4 px-6 py-12 text-center">
              <span className="rounded-2xl bg-brand-soft p-4 text-brand"><Icon name="requests" size={32} /></span>
              <h3 className="text-xl">{category ? "No requests in this category" : "Create your first request"}</h3>
              <button className="button-primary" onClick={() => category ? setCategory("") : setModal("create")}>
                {category ? "Show all requests" : "New request"}
              </button>
            </div>
          )}
          {list.isLoading && <span role="status" className="sr-only">Loading requests…</span>}
          <div aria-busy={list.isLoading || list.isRefreshing} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.isLoading ? [1, 2, 3].map((key) => (
              <div key={key} aria-hidden="true" className="surface-card space-y-6 p-6 motion-safe:animate-pulse">
                <div className="h-9 w-32 rounded-xl bg-brand-soft" />
                <div className="h-6 w-4/5 rounded-lg bg-line" />
                <div className="h-4 w-1/3 rounded-lg bg-line" />
                <div className="h-16 rounded-xl bg-canvas" />
              </div>
            )) : list.requests.map((request) => (
              <RequestCard key={request.id} request={request} onOpen={setModal} />
            ))}
          </div>
        </section>
      </main>
      {modal === "create" && <RequestForm categories={suggestions} category={category}
        onCreated={handleCreated} onClose={() => setModal(null)} />}
      {typeof modal === "number" && <RequestDetails id={modal} onClose={() => setModal(null)} />}
    </>
  );
}
