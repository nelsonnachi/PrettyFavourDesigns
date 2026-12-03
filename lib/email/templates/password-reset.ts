type PasswordResetEmailInput = {
  firstName: string;
  resetUrl: string;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function createPasswordResetEmail({
  firstName,
  resetUrl,
}: PasswordResetEmailInput) {
  const safeName = escapeHtml(firstName);
  const safeUrl = escapeHtml(resetUrl);

  return {
    subject: "Reset your Pretty Favour Designs password",
    text: `Hello ${firstName},\n\nUse this link to reset your password. It expires in 30 minutes:\n${resetUrl}\n\nIf you did not request this, you can ignore this email.`,
    html: `<p>Hello ${safeName},</p><p>Use this link to reset your password. It expires in 30 minutes:</p><p><a href="${safeUrl}">Reset your password</a></p><p>If you did not request this, you can ignore this email.</p>`,
  };
}
