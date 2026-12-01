import React, { useState, ReactElement, useEffect } from "react";
import { Button } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { StagerComponent } from "../components/stager";
import { Summary } from "../components/summary";
import { FormSchema, getPaymentFrequency, getPaymentPlan } from "../schema";
import { usePostResource } from "../services/rest-resource.service";
import { upperFirst } from "lodash-es";

import { get as getEnv, getStr as getEnvStr } from "../env";
import { useCurrentRouter } from "../services/router.service";

export const ConfirmationPage: StagerComponent<FormSchema> = ({
  data,
  onCompleted
}) => {
  const organisationName = getEnv("ORGANISATION_NAME");
  const organisationBankName = getEnv("ORGANISATION_BANK_NAME");
  const organisationEmailAddress = getEnv("ORGANISATION_EMAIL_ADDRESS");
  const organisationMailToLink = `mailto:${organisationEmailAddress}`;
  const chargebeeSiteName = getEnv("CHARGEBEE_SITE_NAME");
  const joiningVerb = getEnvStr("JOINING_VERB");

  const form = useForm();
  const router = useCurrentRouter();

  const join =
    usePostResource<Partial<FormSchema & { stage: string }>>("/join");

  const autoSubmit = Boolean(
    data.gcBillingRequestId || data.stripePaymentIntentId || data.cbHostedPageId
  );

  // Default "requestInFlight" to true if autoSubmit is set, as the request is sent
  // immediately through useEffect() below
  const [requestInFlight, setRequestInFlight] = useState(autoSubmit);
  const [joinError, setJoinError] = useState<ReactElement | string | boolean>(
    false
  );

  const joiningSpinner = (
    <div className="d-flex justify-content-center align-items-center flex-column h-200px">
      <div className="spinner-border" role="status">
        <span className="sr-only">Please wait</span>
      </div>
      <div className="mt-3">
        {joiningVerb} {organisationName}
      </div>
    </div>
  );

  let directDebitDetailsMessage = null;

  // Only show Direct Debit payment details if there's actually an amount to pay
  if (data.paymentMethod === "directDebit" && data.membership) {
    const plan = getPaymentPlan(data.membership);
    const isAmountZero = plan && Number(plan.amount) === 0;
    const isCustomAmountAboveZero =
      plan && plan.allowCustomAmount
        ? Number(data.customMembershipAmount) > 0
        : false;
    const hasDonation = data.donationAmount && Number(data.donationAmount) > 0;

    // Only show payment details if there's something to pay (membership, custom amount, or donation)
    if (!isAmountZero || isCustomAmountAboveZero || hasDonation) {
      const frequency = getPaymentFrequency(data.membership);
      directDebitDetailsMessage = (
        <section className="form-section mb-3">
          <p>
            You are paying for your membership of {organisationName} by Direct
            Debit.
          </p>
          <p>
            This will be charged {frequency ? frequency + " " : ""}from your
            bank account.
          </p>
          <p>
            On your bank statement the charge will appear as "
            {organisationBankName}".
          </p>
          <p>
            You can contact the membership team of {organisationName} at{" "}
            <a href={organisationMailToLink}>{organisationEmailAddress}</a>.
          </p>
        </section>
      );
    }
  }

  const onSubmit = async () => {
    setRequestInFlight(true);
    join({ ...data, stage: "confirm" }).then(
      () => {
        onCompleted(data);
      },
      (error) => {
        setRequestInFlight(false);
        console.error(error.message);

        const errorInformaton = JSON.parse(error.message);

        let message = <p>Please try again in an hour.</p>;

        switch (errorInformaton?.data?.error_code) {
          case 1:
            message = <p>Please try re-entering your payment details.</p>;
            break;
          case 2:
            message = (
              <p>
                We couldn't charge the account as it didn't have sufficient
                funds. Maybe try another card?
              </p>
            );
            break;
          case 3:
            message = (
              <>
                <p>Something is wrong with your Direct Debit mandate.</p>
                <ul>
                  {errorInformaton.data.fields.map((fieldInformation: any) => (
                    <li>
                      {upperFirst(fieldInformation.field).replace(/_/g, " ")}{" "}
                      {fieldInformation.message}
                    </li>
                  ))}
                </ul>
              </>
            );

            break;
          case 4:
            message = (
              <p>
                We couldn't charge the account as the card you entered has
                expired. Maybe try another card?
              </p>
            );
            break;
          case 25:
            message = (
              <>
                <p>We seem to already have an active membership for you.</p>
                <p>
                  If you'd like to update your details, we recommend using the{" "}
                  <a
                    href={`https://${chargebeeSiteName}.chargebeeportal.com/portal/v2/login`}
                  >
                    {organisationName} membership management page
                  </a>
                  .
                </p>
                <p>Thanks for being a member already!</p>
              </>
            );
            break;
          case 101:
            message = (
              <p>
                <span>
                  We didn't find you in our members database. Make sure you're
                  using the same email address that you've used for your
                  membership before now. If you're trying to join up as a new
                  member, use the{" "}
                </span>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    router.setState({
                      ...router.state,
                      stage: "enter-details"
                    });
                  }}
                >
                  Join
                </a>
                <span> page instead.</span>
              </p>
            );
            break;
        }

        setJoinError(message);
      }
    );
  };

  useEffect(() => {
    if (autoSubmit) {
      onSubmit();
    }
  }, []);

  return (
    <form
      className="form-content"
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <section className="form-section mb-3">
        <h2>
          {requestInFlight
            ? "Confirming your details…"
            : "Confirm your details"}
        </h2>
        {requestInFlight ? (
          joiningSpinner
        ) : (
          <>
            <Summary data={data} />
            {directDebitDetailsMessage}
            {joinError && (
              <div className="alert alert-danger" role="alert">
                <p>Sorry you cannot join {organisationName} at this time.</p>
                {joinError}

                <p>
                  If you continue to have problems please contact{" "}
                  <a href={organisationMailToLink}>
                    {organisationEmailAddress}
                  </a>
                </p>
              </div>
            )}
            <Button
              className="form-section-addon"
              type="submit"
              disabled={requestInFlight}
            >
              Join {organisationName}
            </Button>
          </>
        )}
      </section>
    </form>
  );
};
