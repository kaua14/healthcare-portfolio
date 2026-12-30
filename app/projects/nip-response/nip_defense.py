"""
Reference architecture for an illustrative NIP response drafting assistant.

Story: a member reports that they could not schedule a cardiology appointment.
The system gathers the member's request, service protocol, plan coverage area,
provider-network availability, and dated scheduling attempts. It keeps each
fact linked to its source so a reviewer can verify the evidence.

An Agno agent can classify the request and draft a response from approved
retrieval results. A separate policy check verifies that cited rules match the
service and scenario. A human reviewer confirms facts, coverage, deadlines,
and wording before the response is sent. The system stores the reviewed draft
and sources in an audit record.

The sample below is illustrative and educational. It is not legal advice, does
not establish coverage or compliance, and must not be sent to a real member.
"""

from dataclasses import dataclass


@dataclass
class Complaint:
    reference: str
    requested_service: str
    specialty: str
    requested_on: str
    plan_area: str
    scheduling_attempts: tuple[str, ...]


def draft_response(complaint: Complaint) -> str:
    """Return a clearly marked draft for human review, never an auto-send."""
    return (
        f"DRAFT — review required. We received complaint "
        f"{complaint.reference} about scheduling a {complaint.specialty} "
        f"appointment for {complaint.requested_service}. After verifying the "
        f"plan area ({complaint.plan_area}) and the dated scheduling attempts "
        f"({', '.join(complaint.scheduling_attempts)}), the reviewer should "
        "insert a confirmed in-network provider, location, and appointment "
        "date here. For this illustrative Brazilian scenario, verify whether "
        "ANS RN 566/2022 applies and whether the applicable maximum period "
        "has been met. Do not send until a responsible person checks the "
        "source records and approves the response."
    )
