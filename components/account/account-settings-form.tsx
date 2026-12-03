"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiClient } from "@/lib/api/client";
import type { AuthUser } from "@/lib/auth/auth-user";

type AccountSettingsFormProps = {
  user: AuthUser;
};

const fieldClass = "h-10 border-[#e6ddd1] bg-[#fffdf9]";

export function AccountSettingsForm({ user }: AccountSettingsFormProps) {
  const [profileMessage, setProfileMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [profileError, setProfileError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [profileBusy, setProfileBusy] = useState(false);
  const [passwordBusy, setPasswordBusy] = useState(false);

  async function updateProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfileMessage("");
    setProfileError("");
    setProfileBusy(true);

    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();

    try {
      await apiClient("/api/users/me", {
        method: "PATCH",
        body: JSON.stringify({
          firstName,
          lastName,
          phone: phone || null,
        }),
      });
      setProfileMessage("Your profile has been updated.");
    } catch (error) {
      setProfileError(error instanceof Error ? error.message : "Unable to update your profile.");
    } finally {
      setProfileBusy(false);
    }
  }

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPasswordMessage("");
    setPasswordError("");
    setPasswordBusy(true);

    const formData = new FormData(event.currentTarget);

    try {
      const result = await apiClient<{ message: string }>("/api/auth/change-password", {
        method: "POST",
        body: JSON.stringify({
          currentPassword: formData.get("currentPassword"),
          newPassword: formData.get("newPassword"),
        }),
      });
      setPasswordMessage(result.message);
      event.currentTarget.reset();
    } catch (error) {
      setPasswordError(error instanceof Error ? error.message : "Unable to change your password.");
    } finally {
      setPasswordBusy(false);
    }
  }

  return (
    <div className="grid min-w-0 gap-4 sm:gap-6 lg:grid-cols-2">
      <form onSubmit={updateProfile} className="min-w-0 space-y-4 rounded-2xl border border-[#e6ddd1] bg-[#fffdf9] p-4 sm:p-6">
        <div>
          <h2 className="font-serif text-xl text-[#211b17] sm:text-2xl">Profile details</h2>
          <p className="mt-1 text-sm text-[#756a60]">Manage the contact details on your account.</p>
        </div>
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          <label className="block min-w-0 space-y-1.5 text-sm text-[#51483f]">
            First name
            <Input className={fieldClass} name="firstName" defaultValue={user.firstName} required minLength={1} maxLength={100} />
          </label>
          <label className="block min-w-0 space-y-1.5 text-sm text-[#51483f]">
            Last name
            <Input className={fieldClass} name="lastName" defaultValue={user.lastName} required minLength={1} maxLength={100} />
          </label>
          <label className="block min-w-0 space-y-1.5 text-sm text-[#51483f]">
            Email
            <Input className={fieldClass} value={user.email} readOnly />
          </label>
          <label className="block min-w-0 space-y-1.5 text-sm text-[#51483f]">
            Phone
            <Input className={fieldClass} name="phone" type="tel" defaultValue={user.phone ?? ""} autoComplete="tel" />
          </label>
        </div>
        {profileError && <p role="alert" className="break-words text-sm text-red-700">{profileError}</p>}
        {profileMessage && <p role="status" className="break-words text-sm text-green-700">{profileMessage}</p>}
        <div className="flex justify-stretch sm:justify-end">
          <Button type="submit" disabled={profileBusy} className="w-full bg-[#e85d22] text-white hover:bg-[#cf4e1b] sm:w-auto">
          {profileBusy ? "Saving…" : "Save profile"}
          </Button>
        </div>
      </form>

      <form onSubmit={changePassword} className="min-w-0 space-y-4 rounded-2xl border border-[#e6ddd1] bg-[#fffdf9] p-4 sm:p-6">
        <div>
          <h2 className="font-serif text-xl text-[#211b17] sm:text-2xl">Change password</h2>
          <p className="mt-1 text-sm text-[#756a60]">Use at least 8 characters for your new password.</p>
        </div>
        <label className="block min-w-0 space-y-1.5 text-sm text-[#51483f]">
          Current password
          <Input className={fieldClass} name="currentPassword" type="password" autoComplete="current-password" required maxLength={128} />
        </label>
        <label className="block min-w-0 space-y-1.5 text-sm text-[#51483f]">
          New password
          <Input className={fieldClass} name="newPassword" type="password" autoComplete="new-password" required minLength={8} maxLength={128} />
        </label>
        {passwordError && <p role="alert" className="break-words text-sm text-red-700">{passwordError}</p>}
        {passwordMessage && <p role="status" className="break-words text-sm text-green-700">{passwordMessage}</p>}
        <div className="flex justify-stretch sm:justify-end">
          <Button type="submit" disabled={passwordBusy} className="w-full bg-[#e85d22] text-white hover:bg-[#cf4e1b] sm:w-auto">
            {passwordBusy ? "Updating…" : "Update password"}
          </Button>
        </div>
      </form>
    </div>
  );
}
