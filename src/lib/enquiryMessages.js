/**
 * What a visitor is told when an enquiry was saved but its notification could
 * not be confirmed.
 *
 * Every message states the message is safe, because the record is already
 * stored and the team reads the enquiry list. None of them reports delivery,
 * and none reveals why the check failed beyond what the visitor can act on.
 */
const NOTICES = {
  challenge:
    "We could not confirm the verification, so the email was not sent. Your message is still saved — complete the check and try again, or the team will pick it up anyway.",
  rate_limited:
    "You have sent several messages recently, so we did not email this one. Your message is saved; please try again in an hour.",
  email_failed:
    "Our email system did not accept the message just now. It is saved and the team will still see it.",
  honeypot: "Your message is saved.",
  server_error:
    "Something went wrong on our side. Your message is saved — please try again shortly.",
  network:
    "We could not reach our email system. Your message is saved — check your connection and try again.",
};

const FALLBACK = "We could not confirm the email was sent, but your message is saved.";

export function enquiryNotice(reason) {
  return NOTICES[reason] || FALLBACK;
}