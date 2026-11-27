export function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateDob(dobValue) {
  const trimmed = dobValue.trim();
  if (!trimmed) return 'Date of birth is required.';

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return 'Enter a valid date of birth.';

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const parsed = new Date(year, month - 1, day);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return 'Enter a valid calendar date.';
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (parsed > today) {
    return 'Date of birth cannot be in the future.';
  }

  if (year < 1995) {
    return 'Enter a valid birth year.';
  }

  return '';
}

export function validateMobile(contactValue) {
  const digits = contactValue.replace(/\D/g, '');
  if (!digits) return 'Mobile number is required.';
  if (digits.startsWith('0')) {
    return 'Mobile number cannot start with 0.';
  }
  if (digits.length !== 10) {
    return 'Mobile number must be exactly 10 digits.';
  }
  if (!/^[6-9]/.test(digits)) {
    return 'Enter a valid 10-digit mobile number starting with 6–9.';
  }
  return '';
}
