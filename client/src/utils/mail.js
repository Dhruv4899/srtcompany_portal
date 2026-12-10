import { company } from "../data/content";

const NL = "\n";

// Gmail compose (web) link: button dabane par naye tab me Gmail khulta hai aur
// RFQ template pehle se bhara hota hai. Email address content.js ke company.emails[0] se aata hai.
// (Pehle yahan mailto: tha, jo computer ke default mail app / Firefox me khulta tha.)
const compose = ({ to, subject = "", body = "" }) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}` +
  (subject ? `&su=${encodeURIComponent(subject)}` : "") +
  (body ? `&body=${encodeURIComponent(body)}` : "");

export const mailLink = ({
  subject = "Request for Quotation (RFQ)",
  product = "",
} = {}) => {
  const body = [
    "Dear S.R.T. Company Team,",
    "",
    "Please share a quotation for the following requirement:",
    "",
    `Item / Material: ${product}`,
    "Specification / Size / Rating:",
    "Quantity:",
    "Preferred Make / Brand (if any):",
    "",
    "Project Name:",
    "Delivery Location:",
    "Required By (date):",
    "",
    "Name:",
    "Company:",
    "Phone:",
    "",
    "(Please attach your BOQ, drawing or item list to this email.)",
  ].join(NL);

  return compose({ to: company.emails[0], subject, body });
};

// Sirf email address wale links (footer, contact page) ke liye: khali Gmail draft.
export const gmailLink = (to) => compose({ to });
