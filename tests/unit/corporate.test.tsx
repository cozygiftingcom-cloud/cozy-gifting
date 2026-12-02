import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { enquiryEmail, readEnquiry } from "@/features/corporate/enquiry";
import { EnquiryForm } from "@/features/corporate/enquiry-form";

const valid = {
  name: "Sam Lee",
  company: "Acme & Co",
  email: "sam@acme.example",
  country: "GB",
  quantity: "40",
  budget: "$50",
  deliverBy: "",
  message: "Thank-you gifts for our clients at year end.",
};

describe("corporate enquiry", () => {
  it("accepts a complete enquiry and builds an email to our inbox only", () => {
    const result = readEnquiry(valid);
    if (!result.ok) throw new Error("expected valid");
    const email = enquiryEmail(result.enquiry, "hello@shop.example");
    expect(email.subject).toBe("Corporate gifting enquiry: Acme & Co");
    expect(email.body).toContain("Deliver to: United Kingdom");
    expect(email.body).toContain("Number of gifts: 40");
    expect(email.body).toContain("Needed by: Not given");
    expect(email.href.startsWith("mailto:hello@shop.example?subject=")).toBe(true);
    // The ampersand is encoded, so it can't add extra recipients or headers.
    expect(email.href).not.toMatch(/[&?](cc|bcc|to)=/i);
    expect(email.href).toContain("Acme%20%26%20Co");
  });

  it("explains each problem", () => {
    const result = readEnquiry({ ...valid, email: "nope", quantity: "3", country: "IN", message: "" });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.email).toMatch(/valid work email/);
    expect(result.errors.quantity).toMatch(/start at 10/);
    expect(result.errors.country).toBeTruthy();
    expect(result.errors.message).toBeTruthy();
  });

  it("form shows errors, then opens the email app with the filled-in enquiry", async () => {
    const user = userEvent.setup();
    const openEmail = vi.fn();
    render(<EnquiryForm to="hello@shop.example" openEmail={openEmail} />);
    await user.click(screen.getByRole("button", { name: "Open my email app" }));
    expect(openEmail).not.toHaveBeenCalled();
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Your name"), valid.name);
    await user.type(screen.getByLabelText("Company"), valid.company);
    await user.type(screen.getByLabelText("Work email"), valid.email);
    await user.selectOptions(screen.getByLabelText("Deliver to"), "CA");
    await user.type(screen.getByLabelText("Number of gifts"), "25");
    await user.type(screen.getByLabelText("About the gifts"), valid.message);
    await user.click(screen.getByRole("button", { name: "Open my email app" }));

    expect(openEmail).toHaveBeenCalledOnce();
    expect(openEmail.mock.calls[0][0]).toMatch(/^mailto:hello@shop\.example\?subject=/);
    expect(screen.getByText(/Your email app should now be open/)).toBeInTheDocument();
    expect(screen.getByText(/Deliver to: Canada/)).toBeInTheDocument();
    expect(screen.queryByText("Please enter your name.")).not.toBeInTheDocument();
  });
});
