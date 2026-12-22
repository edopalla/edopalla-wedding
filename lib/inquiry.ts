export const inquiryEndpoint = "/api/inquiry";

export const trapField = "website";

const maxLengths = { names: 120, email: 254, date: 120, place: 200, message: 5000 };

export type Inquiry = Record<keyof typeof maxLengths, string>;

const emailPattern = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

export function parseInquiry(input: Record<string, unknown>): Inquiry | null {
  const read = (field: keyof Inquiry) => {
    const value = input[field];
    return typeof value === "string" ? value.trim() : "";
  };
  const inquiry: Inquiry = {
    names: read("names").replace(/\s+/g, " "),
    email: read("email"),
    date: read("date"),
    place: read("place"),
    message: read("message"),
  };
  const tooLong = Object.entries(maxLengths).some(([field, max]) => inquiry[field as keyof Inquiry].length > max);
  const incomplete = !inquiry.names || !inquiry.date || !inquiry.message;
  return tooLong || incomplete || !emailPattern.test(inquiry.email) ? null : inquiry;
}
