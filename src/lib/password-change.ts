export function passwordChangeError(current: string, next: string, confirmation: string): string {
  if (!current) return "Enter your current password.";
  if (next.length < 8) return "Your new password must be at least 8 characters.";
  if (next === current) return "Choose a different new password.";
  if (next !== confirmation) return "The new passwords do not match.";
  return "";
}
