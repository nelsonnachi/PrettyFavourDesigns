
"use client";

import {
  FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Archive,
  AlertTriangle,
  Building2,
  CheckCircle2,
  Loader2,
  Pencil,
  Plus,
  Power,
  RefreshCw,
  Search,
  X,
} from "lucide-react";

import { apiClient } from "@/lib/api/client";

// ============================================================
// TYPES
// ============================================================

interface BankAccount {
  id: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  isActive: boolean;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

interface BankAccountsResponse {
  success: boolean;
  data: BankAccount[];
}

interface BankAccountMutationResponse {
  success: boolean;
  message: string;
  data: BankAccount;
}

interface BankAccountFormDialogProps {
  account: BankAccount | null;
  onClose: () => void;
  onSaved: (account: BankAccount) => void;
}

interface ArchiveDialogProps {
  account: BankAccount | null;
  loading: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

// ============================================================
// ADD / EDIT BANK ACCOUNT DIALOG
// ============================================================

function BankAccountFormDialog({
  account,
  onClose,
  onSaved,
}: BankAccountFormDialogProps) {
  const isEditing = Boolean(account);

  const [bankName, setBankName] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [isActive, setIsActive] = useState(false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setBankName(account?.bankName ?? "");
    setAccountName(account?.accountName ?? "");
    setAccountNumber(account?.accountNumber ?? "");
    setIsActive(account?.isActive ?? false);
    setError(null);
  }, [account]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError(null);

    if (!bankName.trim()) {
      setError("Bank name is required.");
      return;
    }

    if (!accountName.trim()) {
      setError("Account name is required.");
      return;
    }

    if (!accountNumber.trim()) {
      setError("Account number is required.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        bankName: bankName.trim(),
        accountName: accountName.trim(),
        accountNumber: accountNumber.trim(),
        isActive,
      };

      let response: BankAccountMutationResponse;

      if (account) {
        response = await apiClient<BankAccountMutationResponse>(
          `/api/admin/bank-accounts/${account.id}`,
          {
            method: "PATCH",
            body: JSON.stringify(payload),
          },
        );
      } else {
        response = await apiClient<BankAccountMutationResponse>(
          "/api/admin/bank-accounts",
          {
            method: "POST",
            body: JSON.stringify(payload),
          },
        );
      }

      onSaved(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to save bank account.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-[#e6ddd1] bg-[#fffdf9] shadow-2xl">
        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-[#e6ddd1] px-6 py-4">
          <div>
            <h2 className="font-semibold text-[#211b17]">
              {isEditing ? "Edit bank account" : "Add bank account"}
            </h2>

            <p className="mt-1 text-sm text-[#6f665f]">
              Manage the receiving account used for bank transfers.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-[#6f665f] transition hover:bg-[#f1ebe2]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-5 p-6">
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="bankName"
                className="mb-2 block text-sm font-medium text-[#211b17]"
              >
                Bank name
              </label>

              <input
                id="bankName"
                value={bankName}
                onChange={(event) => setBankName(event.target.value)}
                placeholder="e.g. Access Bank"
                maxLength={100}
                required
                className="admin-input"
              />
            </div>

            <div>
              <label
                htmlFor="accountName"
                className="mb-2 block text-sm font-medium text-[#211b17]"
              >
                Account name
              </label>

              <input
                id="accountName"
                value={accountName}
                onChange={(event) => setAccountName(event.target.value)}
                placeholder="e.g. SHOPPFD STORE"
                maxLength={150}
                required
                className="admin-input"
              />
            </div>

            <div>
              <label
                htmlFor="accountNumber"
                className="mb-2 block text-sm font-medium text-[#211b17]"
              >
                Account number
              </label>

              <input
                id="accountNumber"
                type="text"
                inputMode="numeric"
                value={accountNumber}
                onChange={(event) => setAccountNumber(event.target.value)}
                placeholder="Enter account number"
                maxLength={50}
                required
                className="admin-input"
              />

              <p className="mt-2 text-xs text-[#8a8078]">
                Enter the account number as provided by your bank.
              </p>
            </div>

            <div className="rounded-xl border border-[#e6ddd1] bg-[#f8f4ee] p-4">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(event) => setIsActive(event.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#e85d22]"
                />

                <span>
                  <span className="block text-sm font-medium text-[#211b17]">
                    Set as active receiving account
                  </span>

                  <span className="mt-1 block text-xs leading-5 text-[#6f665f]">
                    Customers will see this account when placing bank
                    transfer orders. Activating it will deactivate the
                    previously active account.
                  </span>
                </span>
              </label>
            </div>
          </div>

          {/* FOOTER */}
          <div className="flex justify-end gap-3 border-t border-[#e6ddd1] px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-lg border border-[#e6ddd1] px-4 py-2 text-sm font-medium text-[#211b17] transition hover:bg-[#f1ebe2] disabled:opacity-60"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#e85d22] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#d94f17] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}

              {saving
                ? "Saving..."
                : isEditing
                  ? "Save changes"
                  : "Add bank account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================
// ARCHIVE CONFIRMATION DIALOG
// ============================================================

function ArchiveDialog({
  account,
  loading,
  onClose,
  onConfirm,
}: ArchiveDialogProps) {
  if (!account) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#e6ddd1] bg-[#fffdf9] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e6ddd1] px-6 py-4">
          <h2 className="font-semibold text-[#211b17]">
            Archive bank account
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-[#6f665f] hover:bg-[#f1ebe2]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-50">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
            </div>

            <div>
              <h3 className="font-medium text-[#211b17]">
                Archive {account.bankName}?
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#6f665f]">
                This account will be deactivated and removed from the
                active bank-account list. Existing payment records will
                retain their saved bank details.
              </p>

              <p className="mt-3 text-sm font-medium text-[#211b17]">
                {account.accountName} · {account.accountNumber}
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-[#e6ddd1] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg border border-[#e6ddd1] px-4 py-2 text-sm font-medium text-[#211b17] hover:bg-[#f1ebe2]"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}

            {loading ? "Archiving..." : "Archive account"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MAIN BANK ACCOUNTS PAGE
// ============================================================

export function BankAccountsPage() {
  const [accounts, setAccounts] = useState<BankAccount[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingAccount, setEditingAccount] =
    useState<BankAccount | null>(null);

  const [archiveAccount, setArchiveAccount] =
    useState<BankAccount | null>(null);

  const [archiveLoading, setArchiveLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // ----------------------------------------------------------
  // LOAD ACCOUNTS
  // ----------------------------------------------------------

  async function loadAccounts() {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient<BankAccountsResponse>(
        "/api/admin/bank-accounts",
      );

      setAccounts(response.data ?? []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load bank accounts.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAccounts();
  }, []);

  // ----------------------------------------------------------
  // FILTER ACCOUNTS
  // ----------------------------------------------------------

  const filteredAccounts = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return accounts;

    return accounts.filter((account) => {
      return (
        account.bankName.toLowerCase().includes(value) ||
        account.accountName.toLowerCase().includes(value) ||
        account.accountNumber.toLowerCase().includes(value)
      );
    });
  }, [accounts, search]);

  // ----------------------------------------------------------
  // SAVE ACCOUNT IN LOCAL LIST
  // ----------------------------------------------------------

  function handleSaved(savedAccount: BankAccount) {
    setAccounts((current) => {
      const withoutSavedAccount = current.filter(
        (account) => account.id !== savedAccount.id,
      );

      const updatedAccounts = withoutSavedAccount.map((account) => ({
        ...account,
        isActive: savedAccount.isActive
          ? false
          : account.isActive,
      }));

      return [savedAccount, ...updatedAccounts].sort(
        (a, b) =>
          Number(b.isActive) - Number(a.isActive),
      );
    });

    setFormOpen(false);
    setEditingAccount(null);
    setError(null);

    setNotice(
      savedAccount.isActive
        ? "Bank account saved and activated successfully."
        : "Bank account saved successfully.",
    );
  }

  // ----------------------------------------------------------
  // TOGGLE ACCOUNT STATUS
  // ----------------------------------------------------------

  async function handleToggle(account: BankAccount) {
    try {
      setUpdatingId(account.id);
      setError(null);
      setNotice(null);

      const response = await apiClient<BankAccountMutationResponse>(
        `/api/admin/bank-accounts/${account.id}`,
        {
          method: "PATCH",
          body: JSON.stringify({
            isActive: !account.isActive,
          }),
        },
      );

      const updatedAccount = response.data;

      setAccounts((current) => {
        return current
          .map((item) => ({
            ...item,
            isActive:
              item.id === updatedAccount.id
                ? updatedAccount.isActive
                : updatedAccount.isActive
                  ? false
                  : item.isActive,
          }))
          .sort(
            (a, b) =>
              Number(b.isActive) - Number(a.isActive),
          );
      });

      setNotice(
        updatedAccount.isActive
          ? `${updatedAccount.bankName} is now the active receiving account.`
          : `${updatedAccount.bankName} has been deactivated.`,
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update bank account status.",
      );
    } finally {
      setUpdatingId(null);
    }
  }

  // ----------------------------------------------------------
  // ARCHIVE ACCOUNT
  // ----------------------------------------------------------

  async function handleArchive() {
    if (!archiveAccount) return;

    try {
      setArchiveLoading(true);
      setError(null);
      setNotice(null);

      await apiClient<BankAccountMutationResponse>(
        `/api/admin/bank-accounts/${archiveAccount.id}`,
        {
          method: "DELETE",
        },
      );

      setAccounts((current) =>
        current.filter(
          (account) => account.id !== archiveAccount.id,
        ),
      );

      setNotice(
        `${archiveAccount.bankName} has been archived successfully.`,
      );

      setArchiveAccount(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to archive bank account.",
      );
    } finally {
      setArchiveLoading(false);
    }
  }

  // ----------------------------------------------------------
  // LOADING STATE
  // ----------------------------------------------------------

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <div className="h-8 w-52 animate-pulse rounded bg-[#f1ebe2]" />
          <div className="mt-2 h-5 w-80 animate-pulse rounded bg-[#f1ebe2]" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="h-28 animate-pulse rounded-xl bg-[#f1ebe2]"
            />
          ))}
        </div>

        <div className="h-64 animate-pulse rounded-xl bg-[#f1ebe2]" />
      </div>
    );
  }

  // ----------------------------------------------------------
  // PAGE
  // ----------------------------------------------------------

  return (
    <>
      <div className="space-y-6">
        {/* HEADER */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-[#211b17]">
              Bank Accounts
            </h1>

            <p className="mt-1 text-sm text-[#6f665f]">
              Manage the bank accounts customers use for transfers.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditingAccount(null);
              setFormOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#e85d22] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#d94f17]"
          >
            <Plus className="h-4 w-4" />
            Add bank account
          </button>
        </div>

        {/* FEEDBACK */}
        {error && (
          <div className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <span>{error}</span>

            <button
              type="button"
              onClick={() => setError(null)}
              aria-label="Dismiss error"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {notice && (
          <div className="flex items-start justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{notice}</span>
            </div>

            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* SUMMARY */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#e6ddd1] bg-[#fffdf9] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#6f665f]">
                Total bank accounts
              </p>

              <Building2 className="h-5 w-5 text-[#8a8078]" />
            </div>

            <p className="mt-3 text-2xl font-semibold text-[#211b17]">
              {accounts.length}
            </p>

            <p className="mt-1 text-xs text-[#8a8078]">
              Non-archived accounts
            </p>
          </div>

          <div className="rounded-xl border border-[#e6ddd1] bg-[#fffdf9] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#6f665f]">
                Active receiving account
              </p>

              <CheckCircle2 className="h-5 w-5 text-green-600" />
            </div>

            <p className="mt-3 text-2xl font-semibold text-[#211b17]">
              {accounts.filter((account) => account.isActive).length}
            </p>

            <p className="mt-1 text-xs text-[#8a8078]">
              Only one account can be active at a time
            </p>
          </div>
        </div>

        {/* ACTIVE ACCOUNT NOTICE */}
        {accounts.some((account) => account.isActive) ? (
          <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
            Your active bank account is displayed to customers during
            bank-transfer checkout.
          </div>
        ) : (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            No bank account is currently active. Customers will not be
            able to complete bank-transfer checkout until an account is
            activated.
          </div>
        )}

        {/* SEARCH AND REFRESH */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8078]" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search bank accounts..."
              className="h-10 w-full rounded-lg border border-[#e6ddd1] bg-[#fffdf9] pl-10 pr-4 text-sm text-[#211b17] outline-none transition placeholder:text-[#9b928a] focus:border-[#e85d22] focus:ring-2 focus:ring-[#e85d22]/10"
            />
          </div>

          <button
            type="button"
            onClick={loadAccounts}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#e6ddd1] bg-[#fffdf9] px-4 text-sm font-medium text-[#211b17] transition hover:bg-[#f1ebe2]"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </div>

        {/* BANK ACCOUNT LIST */}
        <div className="overflow-hidden rounded-xl border border-[#e6ddd1] bg-[#fffdf9]">
          <div className="border-b border-[#e6ddd1] px-5 py-4">
            <h2 className="font-semibold text-[#211b17]">
              Saved bank accounts
            </h2>

            <p className="mt-1 text-sm text-[#6f665f]">
              Activate one account to receive customer transfers.
            </p>
          </div>

          {filteredAccounts.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <Building2 className="mx-auto h-9 w-9 text-[#b6aaa0]" />

              <h3 className="mt-3 font-medium text-[#211b17]">
                {accounts.length === 0
                  ? "No bank accounts yet"
                  : "No matching bank accounts"}
              </h3>

              <p className="mt-1 text-sm text-[#6f665f]">
                {accounts.length === 0
                  ? "Add a bank account to start receiving transfers."
                  : "Try another bank name, account name, or account number."}
              </p>

              {accounts.length === 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingAccount(null);
                    setFormOpen(true);
                  }}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#e85d22] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#d94f17]"
                >
                  <Plus className="h-4 w-4" />
                  Add bank account
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-[#e6ddd1]">
              {filteredAccounts.map((account) => (
                <div
                  key={account.id}
                  className="flex flex-col gap-4 px-5 py-5 lg:flex-row lg:items-center lg:justify-between"
                >
                  {/* ACCOUNT DETAILS */}
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f1ebe2]">
                      <Building2 className="h-5 w-5 text-[#6f665f]" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-[#211b17]">
                          {account.bankName}
                        </h3>

                        {account.isActive ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Active
                          </span>
                        ) : (
                          <span className="rounded-full bg-[#f1ebe2] px-2.5 py-1 text-xs font-medium text-[#6f665f]">
                            Inactive
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-sm text-[#6f665f]">
                        {account.accountName}
                      </p>

                      <p className="mt-1 font-mono text-sm tracking-wide text-[#211b17]">
                        {account.accountNumber}
                      </p>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => handleToggle(account)}
                      disabled={updatingId === account.id}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${
                        account.isActive
                          ? "border-[#e6ddd1] text-[#6f665f] hover:bg-[#f1ebe2]"
                          : "border-green-200 text-green-700 hover:bg-green-50"
                      }`}
                    >
                      {updatingId === account.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Power className="h-4 w-4" />
                      )}

                      {account.isActive ? "Deactivate" : "Activate"}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingAccount(account);
                        setFormOpen(true);
                      }}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#e6ddd1] px-3 py-2 text-sm font-medium text-[#211b17] transition hover:bg-[#f1ebe2]"
                    >
                      <Pencil className="h-4 w-4" />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => setArchiveAccount(account)}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      <Archive className="h-4 w-4" />
                      Archive
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ADD / EDIT DIALOG */}
      {formOpen && (
        <BankAccountFormDialog
          account={editingAccount}
          onClose={() => {
            setFormOpen(false);
            setEditingAccount(null);
          }}
          onSaved={handleSaved}
        />
      )}

      {/* ARCHIVE DIALOG */}
      <ArchiveDialog
        account={archiveAccount}
        loading={archiveLoading}
        onClose={() => setArchiveAccount(null)}
        onConfirm={handleArchive}
      />
    </>
  );
}
