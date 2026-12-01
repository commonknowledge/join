=== Common Knowledge Join Flow ===
Donate link: https://commonknowledge.coop/
Tags: membership, subscription, join
Contributors: commonknowledgecoop
Requires at least: 5.4
Tested up to: 7.0
Stable tag: 1.4.49
Requires PHP: 8.2
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A form for users to sign up to a paid membership for your organisation,
implemented as a WordPress block.

== Description ==

A form for users to sign up to a paid membership for your organisation,
implemented as a WordPress block.

Features:

1. Custom theme and custom CSS
2. Fully customizable membership tiers
3. Three payment providers: 
    1. Stripe
    2. GoCardless
    3. ChargeBee
4. Optional membership integrations:
    1. Auth0
    2. Mailchimp
    3. Action Network

== ChargeBee setup ==

To use ChargeBee, you must configure the payment plan names in the Join Flow settings
to match the price IDs in the ChargeBee back-end.

Currently, this requires logging in to the ChargeBee dashboard, creating a
subscription, and setting a price for the desired currency. The price details
for the selected currency will have an ID. Copy and paste this ID into the
name of the membership plan in the Join Flow backend.

To support an additional donation in ChargeBee, create two more products:
- an addon called "Additional Donation", with a price in the desired
  currency called "additional_donation_monthly".
- a charge called "Additional Donation", with a price in the desired
  currency called "additional_donation_single".

== External Services ==

The following is a list of all the external services used by the plugin.
Each service is marked as optional or required.

- getAddress()
Domain: [getaddress.io](https://getaddress.io)
Used for: converting a UK postcode to a full address.
Data received: the postcode provided by the user.

- Ideal Postcodes
Domain: [ideal-postcodes.co.uk](https://ideal-postcodes.co.uk/)
Used for: converting a UK postcode to a full address.
Data received: the postcode provided by the user.

- postcodes.io
Domain: [postcodes.io](https://postcodes.io)
Used for: fetching useful data about a postcode that is then sent to your organisation's membership list.
Data received: the postcode provided by the user.

- ChargeBee
Domain: [chargebee.com](https://www.chargebee.com/)
Used for: managing user payments and subscriptions.
Data received: user payment information, i.e. credit/debit card details or bank account details.

- Stripe
Domain: [stripe.com](https://stripe.com/)
Used for: managing user payments and subscriptions.
Data received: user payment information, i.e. credit/debit card details or bank account details.

- GoCardless
Domain: [gocardless.com](https://gocardless.com/)
Used for: managing user direct debit subscriptions.
Data received: user bank account details.

- Action Network
Domain: [actionnetwork.org](https://actionnetwork.org/)
Used for: storing user membership details.
Data received: all data provided by the user.

- Mailchimp
Domain: [mailchimp.com](https://mailchimp.com/)
Used for: storing user membership details.
Data received: all data provided by the user.

- Auth0
Domain: [auth0.com](https://auth0.com/)
Used for: giving users the ability to modify their data.
Data received: the user's name, email, password and payment subscription ID.

- Zetkin
Domain: [zetkin.org](https://zetkin.org/)
Used for: storing user membership details.
Data received: all data provided by the user.

== Contact Us ==

Need help? Contact us at [hello@commonknowledge.coop](mailto:hello@commonknowledge.coop).

== Changelog ==

= 1.4.49 =
* Fix: the confirm step now says "Confirming your details…" while it submits, instead of "Confirm your details"
* Fix: radio buttons were cut off on plans with a long description
= 1.4.48 =
* Fix: a "Please call Stripe() with your publishable key" error on sites that do not use Stripe
= 1.4.47 =
* Fix: retrying a custom-amount join after a declined card failed with a Stripe idempotency error, because a new Stripe price was created on every attempt
= 1.4.46 =
* Fix: members with an address line over 50 characters were not added to Action Network
= 1.4.45 =
* Add optional income guidance: a table of income bands against membership plans on the membership step, switched on by an add-on
= 1.4.44 =
* Fix: keep members lapsed when they pay an overdue invoice after Stripe has cancelled their subscription
= 1.4.43 =
* Let a membership plan send people to a chosen page instead of taking payment
= 1.4.42 =
* Fix: hide duplicated radio input on payment plan page
= 1.4.41 =
* Allow conditional fields to depend on any type of input
= 1.4.40 =
* Fix bug when editing a custom amount wouldn't auto-select that option.
= 1.4.39 =
* Add Zetkin people listing and Zetkin and Mailchimp tag helpers that report status instead of throwing, for bulk maintenance jobs
= 1.4.37 =
* Add "cancelled" tag option, distinguishing this from lapsed membership
= 1.4.36 =
* Fix £0 subscriptions
* Add settings switch to force test data not to appear
= 1.4.35 =
* Remove lapsed/lapsing tags on successful join
= 1.4.34 =
* Add WordPress setting for log retention
= 1.4.33 =
* Add Loggly support
= 1.4.32 =
* Fix plugin dotenv loading
= 1.4.31 =
* Upgrade WordPress tested up to version
= 1.4.30 =
* Make log retention days an environment variable
= 1.4.29 =
* Improve push-to-CRM robustness (add retry queue)
= 1.4.28 =
* Add incomplete stripe journey handling
= 1.4.27 =
* Make minimum age restriction configurable
= 1.4.26 =
* Move log location to persist across plugin updates
= 1.4.25 =
* Add Require age 18 or older feature
= 1.4.24 =
* Add "send as string" option for boolean custom fields
= 1.4.23 =
* Ignore Stripe webhooks caused by subscription creation (these are handled by the form)
= 1.4.22 =
* Don't update custom fields in Action Network if no changes detected
= 1.4.21 =
* Lock on email instead of session key to prevent concurrent modifications from webhooks
= 1.4.20 =
* Check person exists before tagging in CRM
= 1.4.19 =
* Add "Lapsing" tag applied to members when their payments start failing, before they fully lapse
= 1.4.18 =
* Update button styling to allow changing chevron color
= 1.4.17 =
* Add currency selection copy
= 1.4.16 =
* Fix: custom amounts with decimal points
= 1.4.15 =
* Separate phone number country from address country
= 1.4.14 =
* Add international phone number validation
= 1.4.13 =
* Display "show details" button for full payment failure output, for debugging purposes
= 1.4.12 =
* Improve message shown to user on Stripe errors
= 1.4.11 =
* Allow fractional amounts for donations and custom payment plans
= 1.4.10 =
* Add option to make consent checkboxes required
= 1.4.9 =
* Self-heal stale membership plan slugs after v1.4.4 slug-format change
= 1.4.8 =
* Improve custom fields UX
= 1.4.7 =
* Improve conditiional custom fields admin ux
= 1.4.6 =
* Conditional custom fields
= 1.4.5 =
* Fix layout bug
* Add setting for consent checked by default
= 1.4.4 =
* Fix Stripe bug with USD - direct debit is not supported
* Fix multi-currency without explicit plan IDs
= 1.4.3 =
* Fix Mailchimp 400 on supporter-mode signups by omitting empty address merge fields
= 1.4.2 =
*
= 1.4.1 =
* Allow cards on individual forms when Direct Debit Only is set globally
= 1.4.0 =
* Add Donation Supporter Mode: a new block setting that puts donation first, before personal details and payment, skipping the membership plan step entirely
* Supporter mode: donation frequency (monthly/one-off) and tier selection driven by block-level membership plans
* Supporter mode: one-off donations processed via Stripe invoice item; recurring donations added as a second subscription item
* Supporter mode: GoCardless recurring donations added to the Direct Debit subscription total; one-off toggle disabled with explanation when Stripe is unavailable
* Supporter mode: donation amount and frequency submitted as correct native types to the payment backend
= 1.3.19 =
* Sync membership tier tag changes to Zetkin and Mailchimp when a member upgrades or downgrades their Stripe subscription plan.
* Tags shared across tiers (e.g. `member`) are preserved during a tier change and never incorrectly removed.
* Sync contact detail changes to Zetkin and Mailchimp when a member's Stripe customer record is updated.
* Lapse and unlapse membership in Zetkin and Mailchimp when a Stripe subscription status changes.
* Added WP-CLI backfill command to retroactively sync existing Stripe subscribers into Zetkin and Mailchimp.
* Improved Zetkin tag operation logging for clarity.
* Added `ck_join_flow_should_lapse_member` filter to control whether a lapse should proceed.
* Added `ck_join_flow_should_unlapse_member` filter to control whether an unlapse should proceed.
* Added `ck_join_flow_member_lapsed` action fired after a member is successfully lapsed.
* Added `ck_join_flow_member_unlapsed` action fired after a member is successfully unlapsed.
= 1.3.18 =
* Make Zetkin errors non-fatal so a Zetkin failure does not block a successful join.
* Improve Zetkin 403 error message to indicate expired JWT credentials and remediation steps.
= 1.3.17 =
* Fix issues with phone number and custom field checkboxes.
= 1.3.16 =
* Version bump
= 1.3.15 =
* Fix stripe direct debit bug.
= 1.3.14 =
* Add support for custom amount without the same plan name.
= 1.3.13 =
* Fix for display of zero price tier.
= 1.3.12 =
* Hide price display for zero-price membership tiers (global setting)
* Block-level option to completely hide address section
* Customisable sidebar heading (global + per-block override)
* Customisable membership stage label (global + per-block override)
* Customisable loading spinner verb (global + per-block override)
* All new text customizations include sensible fallback defaults for backwards compatibility
= 1.3.11 =
* Fix bug with display of Direct Debit information when we have a zero priced tier.
= 1.3.10 =
* Add alternative Zetkin integration that supports tagging
= 1.3.9 =
* Added support for tagging on Mailchimp
= 1.3.8 =
* Added support for hooks that run on lookup of email addresses.
= 1.3.7 =
* Bug: further logical bug fixes.
= 1.3.6 =
* Bug: Fix problem with displaying GoCardless logo, even when payment provider is Stripe.
= 1.3.5 =
* Everything added in Git up to this date.
* Added support for enabling only Direct Debit on Stripe.
= 1.3 =
* Added ChargeBee hosted pages support.

= 1.2 =
* Added Zetkin join form integration.

= 1.1 =
* Added GoCardless webhook endpoint to handle users who did not allow the redirect back
  to the WordPress site to complete.

= 1.0 =
* First release
