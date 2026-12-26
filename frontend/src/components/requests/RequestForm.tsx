import { useState, type FormEvent } from "react";
import Modal from "@/components/ui/Modal";
import { useCreateRequest } from "@/hooks/useCreateRequest";
import { createRequestSchema } from "@/validators/request.schema";

const fields = [
  { name: "title", label: "Request title", placeholder: "e.g. Repair a split AC unit" },
  { name: "category", label: "Category", placeholder: "Choose or type a category" },
  { name: "budget", label: "Budget (AED)", placeholder: "500.00" },
  { name: "city", label: "City", placeholder: "e.g. Dubai" },
] as const;

type Props = {
  categories: string[];
  category: string;
  onClose: () => void;
  onCreated: () => void;
};

export default function RequestForm({ categories, category, onClose, onCreated }: Props) {
  const { submit, isSubmitting, error, fieldErrors, reset } = useCreateRequest();
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = createRequestSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) {
      const messages: Record<string, string> = {};
      for (const issue of result.error.issues) {
        messages[String(issue.path[0])] ??= issue.message;
      }
      setErrors(messages);
      const firstInvalid = form.elements.namedItem(Object.keys(messages)[0]);
      if (firstInvalid instanceof HTMLInputElement) firstInvalid.focus();
      return;
    }

    setErrors({});
    const created = await submit(result.data);
    if (created) onCreated();
  }

  return (
    <Modal title="New request" onClose={onClose} busy={isSubmitting}>
      <form noValidate onSubmit={handleSubmit} aria-busy={isSubmitting}>
        <fieldset disabled={isSubmitting} className="grid gap-5 sm:grid-cols-2">
          {fields.map(({ name, label, placeholder }) => {
            const message = errors[name] || fieldErrors.find((item) => item.field === name)?.message;
            return (
              <div key={name} className={name === "title" || name === "category" ? "sm:col-span-2" : ""}>
                <label htmlFor={name} className="text-sm font-semibold">{label}</label>
                <input id={name} name={name} required placeholder={placeholder}
                  className="field mt-1.5" aria-invalid={!!message}
                  aria-describedby={message ? name + "-error" : undefined}
                  inputMode={name === "budget" ? "decimal" : undefined}
                  list={name === "category" ? "categories" : undefined}
                  defaultValue={name === "category" ? category : ""}
                  onChange={() => {
                    if (error) reset();
                    if (errors[name]) setErrors({ ...errors, [name]: "" });
                  }} />
                {message && <p role="alert" id={name + "-error"} className="mt-1 text-sm text-danger">{message}</p>}
              </div>
            );
          })}
        </fieldset>
        <datalist id="categories">
          {categories.map((value) => <option key={value} value={value} />)}
        </datalist>
        {error && <p role="alert" className="mt-4 text-sm text-danger">{error.message}</p>}
        <div className="mt-7 flex items-center justify-end gap-4">
          <button type="button" disabled={isSubmitting} onClick={onClose} className="p-2 text-sm font-medium text-muted">Cancel</button>
          <button disabled={isSubmitting} className="button-primary">{isSubmitting ? "Creating…" : "Create request"}</button>
        </div>
      </form>
    </Modal>
  );
}
