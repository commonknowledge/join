import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ConfirmationPage } from "./confirm.page";

jest.mock("../env", () => ({
  get: jest.fn(() => ""),
  getStr: jest.fn(() => "")
}));

jest.mock("../components/summary", () => ({
  Summary: () => null
}));

jest.mock("../services/router.service", () => ({
  useCurrentRouter: () => ({ state: {}, setState: jest.fn() })
}));

const mockJoin = jest.fn();
jest.mock("../services/rest-resource.service", () => ({
  usePostResource: () => mockJoin
}));

function renderConfirmationPage(data: any) {
  return render(
    <ConfirmationPage data={data} setData={jest.fn()} onCompleted={jest.fn()} />
  );
}

beforeEach(() => {
  mockJoin.mockReset();
  // Never resolves, so the request stays in flight for the assertions.
  mockJoin.mockReturnValue(new Promise(() => {}));
});

describe("ConfirmationPage heading", () => {
  test("says 'Confirming your details…' while auto-submitting after a payment redirect", () => {
    renderConfirmationPage({ stripePaymentIntentId: "pi_test" });

    expect(
      screen.getByRole("heading", { name: "Confirming your details…" })
    ).toBeInTheDocument();
    expect(mockJoin).toHaveBeenCalledTimes(1);
  });

  test("says 'Confirm your details' until Join is clicked, then 'Confirming your details…'", async () => {
    renderConfirmationPage({ membership: "standard" });

    expect(
      screen.getByRole("heading", { name: "Confirm your details" })
    ).toBeInTheDocument();
    expect(mockJoin).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button"));

    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Confirming your details…" })
      ).toBeInTheDocument()
    );
  });
});
