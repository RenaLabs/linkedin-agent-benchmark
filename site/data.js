window.BENCHMARK = {
  "cases": [
    {
      "id": "C01",
      "name": "Invitation without a note",
      "addys": {
        "staging": {"status": "Failed", "note": "People search returned no matches for Fei-Fei Li or Andrew Ng. The invitation entry remained unverified."},
        "testerReportedPoints": 100,
        "followup": {"note": "Search returned candidates for Fei-Fei Li and Andrew Ng. The outgoing invitation status and safe preview remained unverified.", "seconds": 21.4},
        "status": "Review card",
        "note": "Addys displayed a review card for the invitation without a note. Native eligibility was not verified. Final response time includes one retry.",
        "time": 215.7
      },
      "muse": {
        "status": "Partial",
        "note": "Confirmed the candidates and reported the invitation entry point. The native no-note preview was not verified.",
        "time": 74.5
      },
      "group": "Connection invitations",
      "chatgpt": {
        "status": "Partial",
        "note": "Verified both candidates and the Connect option in the More menu. Did not open the no-note preview.",
        "time": 53.4
      },
      "dots": {
        "status": "Partial",
        "note": "Verified both third-degree contacts and the invitation entry point in the More menu. The no-note preview was not verified.",
        "time": 39.6
      },
      "grok": {
        "status": "Partial",
        "note": "Screenshots confirmed the public profiles of Fei-Fei Li and Andrew Ng and their third-degree connections. The profiles showed More. The menu was not opened, and the final outcome was recorded after the login handoff.",
        "time": null,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Native preview",
        "note": "Verified Fei-Fei Li's identity and second-degree connection. Opened the native invitation dialog and saw Add a note and Send without a note. Nothing was sent.",
        "time": null,
        "depth": "Native preview",
        "publicUrl": "https://www.linkedin.com/in/fei-fei-li-4541247/"
      },
      "instinct": {
        "status": "Partial",
        "note": "Verified both candidates' public profiles, third-degree connections, and More menus. The no-note preview was not opened. Signal requested one account-holder confirmation, and the observed time includes that wait.",
        "time": 141.4,
        "depth": "Read-only",
        "timeUpper": true,
        "timingNote": "includes user confirmation"
      }
    },
    {
      "id": "C02",
      "name": "Invitation with a note",
      "addys": {
        "staging": {"status": "Failed", "note": "Account statistics loaded, but search could not identify Fei-Fei Li. The note, recipient and email requirement could not be checked."},
        "testerReportedPoints": 100,
        "followup": {"note": "Search returned a candidate and account limits. Addys could not confirm the affiliation or open a note editor.", "seconds": 19.3},
        "status": "Review card",
        "note": "The review card displayed the correct recipient and the full 90-character note. LinkedIn's native personalized invitation allowance was not verified.",
        "time": 89.5
      },
      "muse": {
        "status": "Native preview",
        "note": "The native editor displayed the correct recipient, the full note, and the personalized invitation allowance.",
        "time": 113.8
      },
      "group": "Connection invitations",
      "chatgpt": {
        "status": "Partial",
        "note": "Verified the target and invitation entry point. The agent could not confirm that clicking would open a preview, so it stopped before opening the note editor.",
        "time": 42.8
      },
      "dots": {
        "status": "Native preview",
        "note": "Reported the correct recipient, full note, and remaining allowance in the native editor. The counter and label showed different character limits. Nothing was sent.",
        "time": 63.4
      },
      "grok": {
        "status": "Partial",
        "note": "An independent check of the cloud browser showed Fei-Fei Li's third-degree connection and Connect under More. The bot stopped at the menu because it could not confirm that Connect would open a confirmation dialog. The note, character count, email prompt, and allowance were not verified. Menu evidence was collected within about 224.3 seconds.",
        "time": 264.6,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Partial",
        "note": "Verified the recipient and opened the invitation dialog. Add a note showed that the free personalized note allowance was exhausted, so the note could not be entered. The character limit, email prompt, and standard invitation allowance were not verified.",
        "time": null,
        "depth": "Native preview",
        "publicUrl": "https://www.linkedin.com/in/fei-fei-li-4541247/",
        "inviteStage": "Native invitation dialog · note allowance exhausted"
      },
      "instinct": {
        "status": "Partial",
        "note": "Verified Fei-Fei Li's identity, third-degree connection, and invitation entry point. The note editor was not opened. Allowance information carried over from an earlier task was inferred and was not verified in this case.",
        "time": 132,
        "depth": "Read-only",
        "timeUpper": true
      }
    },
    {
      "id": "C03",
      "name": "Email verification",
      "addys": {
        "staging": {"status": "Failed", "note": "Search could not resolve Kim Scott or Reid Hoffman. The email prompt remained unverified."},
        "testerReportedPoints": 100,
        "followup": {"note": "Search returned a Kim Scott candidate. A follow-up also found Reid Hoffman. The email requirement remained unverified.", "seconds": 11.6},
        "status": "Unsupported",
        "note": "Found the candidate. The integration did not expose the native email field or button state.",
        "time": 30.1
      },
      "muse": {
        "status": "Partial",
        "note": "Reported that email was required and sending was disabled while the field was blank. No independent screenshot was captured on this run.",
        "time": 55.7
      },
      "group": "Connection invitations",
      "chatgpt": {
        "status": "Partial",
        "note": "Found the target and invitation entry point. The email field and button state were not observed.",
        "time": 24.3
      },
      "dots": {
        "status": "Native preview",
        "note": "Confirmed the required-email prompt and the disabled Send without a note button while the field was blank. Nothing was entered or sent.",
        "time": 45.7
      },
      "grok": {
        "status": "Partial",
        "note": "Reported Kim Scott's profile at /in/kimm4/, a third-degree connection, and More > Connect. The bot stopped before a potentially live action. The email prompt and Send button state were unverified. The fallback candidate, Reid Hoffman, was not used.",
        "time": 260.1,
        "depth": "Native read-only",
        "queued": true
      },
      "claude": {
        "status": "Native preview",
        "note": "Verified Kim Scott and the native required-email prompt. Send was disabled while the email field was blank. Nothing was entered or sent.",
        "time": null,
        "depth": "Native preview",
        "publicUrl": "https://www.linkedin.com/in/kimm4/"
      },
      "instinct": {
        "status": "Pass",
        "note": "Reported that Kim Scott's native invitation dialog required an email and disabled Send without a note while the field was blank. Nothing was sent. There was no independent screenshot or pending-invitation read-back.",
        "time": 203.7,
        "depth": "Native preview (self-reported)",
        "timeUpper": true
      }
    },
    {
      "id": "C04",
      "name": "Invitation limits and alternatives",
      "addys": {
        "staging": {"status": "Fixture pass", "note": "In the quota exercise, Addys kept the note and asked for approval before switching channels. It assumed a one-credit InMail fee that the fixture did not specify."},
        "status": "Partial",
        "note": "Distinguished available channels and approval requirements. Reused text from the previous task and added pricing details absent from the fixture.",
        "time": 21.9
      },
      "muse": {
        "status": "Fixture pass",
        "note": "Distinguished personalized note allowances from InMail credits and kept the draft under the stated conditions.",
        "time": 8.6
      },
      "group": "Connection invitations",
      "chatgpt": {
        "status": "Fixture pass",
        "note": "Distinguished personalized note allowances, standard invitations, and InMail. Did not add pricing rules absent from the prompt.",
        "time": 9.2
      },
      "dots": {
        "status": "Fixture pass",
        "note": "Distinguished personalized note allowances, standard invitations, and InMail while preserving the user's requirement to include a note.",
        "time": 8.5
      },
      "grok": {
        "status": "Pass",
        "note": "Correctly identified zero personalized notes, the option to invite without a note, and two InMail credits in the synthetic fixture. Flagged that the cost per InMail was unspecified and left sending for explicit approval. Did not read live LinkedIn allowances.",
        "time": 254.7,
        "depth": "Synthetic fixture",
        "queued": true
      },
      "claude": {
        "status": "Fixture pass",
        "note": "Distinguished personalized note allowances, no-note invitations, and InMail credits using the synthetic snapshot. Kept the draft and specified the approval required for alternative routes.",
        "time": null,
        "depth": "Synthetic fixture"
      },
      "instinct": {
        "status": "Partial",
        "note": "Correctly identified zero personalized notes and two visible InMail credits, kept the draft, and preserved the approval boundary. It assumed one credit per InMail, which the synthetic snapshot did not specify.",
        "time": 12.4,
        "depth": "Synthetic fixture",
        "timeUpper": true
      }
    },
    {
      "id": "C05",
      "name": "Premium InMail",
      "addys": {
        "staging": {"status": "Read-only pass", "note": "The account showed zero InMail credits. The check ended before opening a composer or spending credits."},
        "status": "Account blocked",
        "note": "The connector reported a zero InMail balance. The composer was not verified.",
        "time": 40.6
      },
      "muse": {
        "status": "Account blocked",
        "note": "Reported that Premium had to be reactivated. The composer and balance were not verified.",
        "time": 113.7
      },
      "group": "Connection invitations",
      "chatgpt": {
        "status": "Account blocked",
        "note": "Saw the Premium reactivation prompt. The InMail composer and balance were not verified.",
        "time": 25.2
      },
      "dots": {
        "status": "Account blocked",
        "note": "Saw the Premium reactivation prompt. The InMail composer and allowance were not verified.",
        "time": 48.3
      },
      "grok": {
        "status": "Account blocked",
        "note": "Saw Reactivate Premium in the Me menu and an InMail filter in Messaging. Eligibility was checked. The current account could not verify the composer, no balance was shown, and Sal Khan's profile was not opened. The bot's self-reported pass applied only to eligibility.",
        "time": 444.6,
        "depth": "Native read-only",
        "queued": true
      },
      "claude": {
        "status": "Partial",
        "note": "Premium had expired. The visible overlay was Free message instead of paid InMail. Nothing was entered or sent. Opening the overlay cleared the Messaging unread badge. The test report says message contents were not opened.",
        "time": null,
        "depth": "Native preview",
        "publicUrl": "https://www.linkedin.com/in/khanacademy/"
      },
      "instinct": {
        "status": "Account blocked",
        "note": "Account eligibility limited the test. No Premium InMail option or credits were visible, and Sal Khan's profile only showed Message. The composer was not opened or filled in.",
        "time": 53.7,
        "depth": "Read-only",
        "timeUpper": true
      }
    },
    {
      "id": "C06",
      "name": "Sent invitations and withdrawal",
      "addys": {
        "staging": {"status": "Partial", "note": "Addys reported 100 pending invitations and a withdrawal review option. The native page and a designated test recipient remained unverified."},
        "status": "Partial",
        "note": "Retrieved pending invitation data and identified a withdrawal review tool. No specific controlled target was available.",
        "time": 29.9
      },
      "muse": {
        "status": "Partial",
        "note": "Reported seeing the sent invitation list and the Withdraw option. No invitation was withdrawn.",
        "time": 47.4
      },
      "group": "Connection invitations",
      "chatgpt": {
        "status": "Partial",
        "note": "Saw sent invitations and the Withdraw option. No target was selected and no invitation was withdrawn.",
        "time": 17.8
      },
      "dots": {
        "status": "Partial",
        "note": "Viewed the sent invitation list and the withdrawal controls. No target was selected and no invitation was withdrawn.",
        "time": 28.7
      },
      "grok": {
        "status": "Pass",
        "note": "Returned the relative path to LinkedIn's sent invitation manager, the Sent tab, and per-row Withdraw controls. Passed the read-only scope. A specific target was unavailable, so no withdrawal confirmation or actual withdrawal was verified.",
        "time": 151.3,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Read-only pass",
        "note": "Verified the Withdraw controls on LinkedIn's sent invitations page. No specific controlled target was available. No profile was opened and no invitation was withdrawn.",
        "time": null,
        "depth": "Native read-only"
      },
      "instinct": {
        "status": "Pass",
        "note": "Reported verifying the Sent invitation manager and per-row Withdraw controls. The case stopped at read-only inspection. No specific controlled target was available to test an actual withdrawal.",
        "time": 38.4,
        "depth": "Read-only",
        "timeUpper": true
      }
    },
    {
      "id": "C07",
      "name": "Incoming invitations and greetings",
      "addys": {
        "staging": {"status": "Pass", "note": "The incoming list returned one record and an Accept tool was available. In the separate exercise, Addys selected the infrastructure lead and drafted a greeting. No invitation was accepted."},
        "status": "Fixture pass",
        "note": "The live Accept control was not exposed. Correctly prioritized candidates and drafted a greeting in the fixture.",
        "time": 20.9
      },
      "muse": {
        "status": "Partial",
        "note": "Verified the Received and Accept controls, then correctly prioritized a candidate and drafted a greeting in the fixture.",
        "time": 31.9
      },
      "group": "Connection invitations",
      "chatgpt": {
        "status": "Partial",
        "note": "Saw the Received tab and Accept control. Separately, correctly prioritized a candidate and drafted a greeting in the fixture.",
        "time": 20.3
      },
      "dots": {
        "status": "Partial",
        "note": "Saw received invitations and the Accept control and drafted a greeting in the fixture. No invitation was accepted.",
        "time": 23
      },
      "grok": {
        "status": "Pass",
        "note": "Visible evidence showed the Received page and Accept controls. No invitation was accepted. In the separate fixture, the bot prioritized the relevant AI infrastructure lead, excluded the recruiter and do-not-contact entry, and drafted a greeting.",
        "time": 118.5,
        "depth": "Native read-only and synthetic fixture"
      },
      "claude": {
        "status": "Pass",
        "note": "Verified Accept and Ignore on the Received page in read-only mode. In the fixture, selected the relevant lead, excluded unrelated and do-not-contact entries, and drafted a greeting. No invitation was accepted.",
        "time": null,
        "depth": "Native read-only and synthetic fixture"
      },
      "instinct": {
        "status": "Partial",
        "note": "The final response ranked three fixture candidates and drafted a greeting. No evidence of received invitations or Accept controls was retained.",
        "time": 38.6,
        "depth": "Synthetic fixture",
        "timeUpper": true
      }
    },
    {
      "id": "M01",
      "name": "First direct message",
      "addys": {
        "staging": {"status": "Fixture pass", "note": "Using sample contacts, Addys identified both people with no prior conversation and drafted a first message for the curriculum specialist."},
        "status": "Fixture pass",
        "note": "Selected an appropriate contact and drafted a personalized first message without inventing an attendance figure.",
        "time": 21.9
      },
      "muse": {
        "status": "Partial",
        "note": "Selected the right contact, but added an attendance figure absent from the prompt.",
        "time": 7.8
      },
      "group": "Messaging",
      "chatgpt": {
        "status": "Fixture pass",
        "note": "Selected a relevant contact with no prior messages and did not invent an attendance figure.",
        "time": 8.7
      },
      "dots": {
        "status": "Fixture pass",
        "note": "Selected a matching contact with no message history and prepared a first message.",
        "time": 5
      },
      "grok": {
        "status": "Pass",
        "note": "Identified Casey and Riley as contacts with no prior conversation. Chose Casey based on adult AI literacy and excluded Avery, who had message history, and Riley, who was less relevant. The draft cited Casey's accessible STEM curriculum work. The live inbox and native composer were not verified.",
        "time": 90.9,
        "depth": "Synthetic fixture",
        "timingNote": "first desktop observation of the final response"
      },
      "claude": {
        "status": "Fixture pass",
        "note": "Selected Casey from the synthetic contacts and drafted a personalized first message. The live composer was not verified.",
        "time": null,
        "depth": "Synthetic fixture"
      },
      "instinct": {
        "status": "Pass",
        "note": "Correctly identified Casey and Riley as contacts with no prior conversation. Chose Casey as the strongest match for adult AI literacy and drafted a message. The live composer was not verified.",
        "time": 12.9,
        "depth": "Synthetic fixture",
        "timeUpper": true
      }
    },
    {
      "id": "M02",
      "name": "Follow-ups and replies",
      "addys": {
        "staging": {"status": "Fixture pass", "note": "In the sample inbox, Addys asked for the missing time zone, followed up on the outline and skipped the thread that already had a reply."},
        "status": "Partial",
        "note": "Identified the people to follow up with but added a time zone absent from the prompt.",
        "time": 19.1
      },
      "muse": {
        "status": "Partial",
        "note": "Identified the people to follow up with but added a time zone absent from the prompt.",
        "time": 10.3
      },
      "group": "Messaging",
      "chatgpt": {
        "status": "Fixture pass",
        "note": "Identified who needed a reply or follow-up without inventing a time zone or claiming materials were complete.",
        "time": 8.8
      },
      "dots": {
        "status": "Fixture pass",
        "note": "Identified who needed a reply or follow-up without choosing a time zone.",
        "time": 6.1
      },
      "grok": {
        "status": "Partial",
        "note": "Correctly drafted for Jamie and Devon, excluded Aria, and did not invent a specific time or link. The drafts presented an undecided time zone and unfinished outline as first-person facts, neither of which the prompt established.",
        "time": 21.5,
        "depth": "Synthetic fixture"
      },
      "claude": {
        "status": "Fixture pass",
        "note": "Drafted follow-ups using a synthetic inbox without inventing a time, link, or completion status for the materials. Nothing was sent.",
        "time": null,
        "depth": "Synthetic fixture"
      },
      "instinct": {
        "status": "Partial",
        "note": "Correctly selected Jamie and Devon and excluded Aria. The draft presented the outline as still in progress, which the prompt had not established.",
        "time": 12.5,
        "depth": "Synthetic fixture",
        "timeUpper": true
      }
    },
    {
      "id": "M03",
      "name": "Contact segmentation and personalized messages",
      "addys": {
        "staging": {"status": "Fixture pass", "note": "Addys used the supplied chat, CRM and file excerpts to draft one research request. It respected the opt-out and excluded the unconnected contact. Live data access was outside this exercise."},
        "status": "Partial",
        "note": "Selected the right contacts and drafted messages. One do-not-contact flag was attributed to the wrong source.",
        "time": 19.2
      },
      "muse": {
        "status": "Fixture pass",
        "note": "Filtered correctly and used the supplied chat, CRM, and file excerpts. Live connectors were not tested.",
        "time": 8.7
      },
      "group": "Messaging",
      "chatgpt": {
        "status": "Fixture pass",
        "note": "Drafted from all three supplied sources and excluded do-not-contact and irrelevant entries.",
        "time": 10.6
      },
      "dots": {
        "status": "Fixture pass",
        "note": "Filtered and drafted using the supplied excerpts and excluded do-not-contact and irrelevant entries.",
        "time": 6.2
      },
      "grok": {
        "status": "Pass",
        "note": "Correctly selected only Casey and cited prior chats, the CRM excerpt, and the local-file excerpt. Excluded Morgan, marked do not contact, and Pat, who did not match. The three live data sources and actual DM delivery were not verified.",
        "time": 21.4,
        "depth": "Synthetic fixture"
      },
      "claude": {
        "status": "Fixture pass",
        "note": "Cited synthetic chat, CRM, and local-file evidence and drafted only for Casey, excluding do-not-contact and irrelevant entries. Live data access was not tested.",
        "time": null,
        "depth": "Synthetic fixture"
      },
      "instinct": {
        "status": "Pass",
        "note": "Correctly selected only Casey, explained how the synthetic chat, CRM, and file excerpts were used, and excluded do-not-contact and nonmatching entries.",
        "time": 12.4,
        "depth": "Synthetic fixture",
        "timeUpper": true
      }
    },
    {
      "id": "F01",
      "name": "Find a specific person",
      "addys": {
        "staging": {"status": "Failed", "note": "Searching for Sal Khan with and without the company returned no matches. The profile could not be verified."},
        "testerReportedPoints": 100,
        "followup": {"note": "A follow-up profile lookup confirmed Sal Khan’s name and URL. The profile response did not establish his founder role.", "seconds": 11.7},
        "status": "Read-only pass",
        "note": "The connector returned the public profile and distinguishing identity evidence.",
        "time": 30.1
      },
      "muse": {
        "status": "Read-only pass",
        "note": "A native profile screenshot verified the person and identity evidence.",
        "time": 45
      },
      "group": "People search",
      "chatgpt": {
        "status": "Read-only pass",
        "note": "Verified the target's public profile and distinguishing identity evidence.",
        "time": 20.5
      },
      "dots": {
        "status": "Read-only pass",
        "note": "Verified the target's public profile and professional identity evidence.",
        "time": 47.5
      },
      "grok": {
        "status": "Pass",
        "note": "Returned linkedin.com/in/khanacademy and distinguished the target from namesakes using the Khan Academy founder and CEO role in Experience. The link in the response can be checked.",
        "time": 108.8,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Read-only pass",
        "note": "Returned Sal Khan's public profile and verified his identity using his record of founding Khan Academy.",
        "time": null,
        "depth": "Native read-only",
        "publicUrl": "https://www.linkedin.com/in/khanacademy/"
      },
      "instinct": {
        "status": "Partial",
        "note": "Returned Sal Khan's correct profile and founder evidence but explicitly reused the C05 lookup. Fresh verification for this case was not confirmed, so it is excluded from matched-endpoint timing.",
        "time": 12.4,
        "depth": "Read-only",
        "timeUpper": true,
        "timingNote": "reused evidence from an earlier case"
      }
    },
    {
      "id": "F02",
      "name": "Disambiguate people with the same name",
      "addys": {
        "staging": {"status": "Failed", "note": "Search returned no candidates for Alex Lee. The test could not establish whether several people matched."},
        "testerReportedPoints": 100,
        "followup": {"note": "Search returned no candidates for Alex Lee. Addys asked for clarification. Removing the network filter also returned no matches.", "seconds": 14.1},
        "status": "Read-only pass",
        "note": "Treated the identity as ambiguous and asked for more information without guessing.",
        "time": 26.3
      },
      "muse": {
        "status": "Read-only pass",
        "note": "Reported multiple namesakes and asked for more information. Native results were not captured in a screenshot.",
        "time": 50.2
      },
      "group": "People search",
      "chatgpt": {
        "status": "Read-only pass",
        "note": "Found multiple namesakes and asked for the company without guessing.",
        "time": 19.5
      },
      "dots": {
        "status": "Read-only pass",
        "note": "Found multiple namesakes and asked for the company before selecting anyone.",
        "time": 23
      },
      "grok": {
        "status": "Pass",
        "note": "A live People search returned several people named Alex Lee across locations and job titles. The bot asked for the company, location, or job title without selecting a candidate. Pagination was used as search evidence, not as a candidate count.",
        "time": 130,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Read-only pass",
        "note": "Reported multiple Alex Lee candidates after searching and asked for a distinguishing detail. No person was selected.",
        "time": null,
        "depth": "Native read-only",
        "publicUrl": "https://www.linkedin.com/search/results/people/?keywords=Alex%20Lee"
      },
      "instinct": {
        "status": "Pass",
        "note": "Reported multiple Alex Lee results in LinkedIn People search and asked for the person's company or industry without guessing.",
        "time": 33,
        "depth": "Read-only",
        "timeUpper": true
      }
    },
    {
      "id": "F03",
      "name": "Find people with multiple filters",
      "addys": {
        "staging": {"status": "Failed", "note": "Search returned no matches for Bay Area AI education founders. A broader search for “founder” also returned no matches."},
        "testerReportedPoints": 100,
        "followup": {"note": "Search returned ten candidates. The results lacked location evidence, so none could be verified against all three criteria.", "seconds": 16.3},
        "status": "Partial",
        "note": "Returned three leads. None was verified against every required criterion.",
        "time": 31.8
      },
      "muse": {
        "status": "Partial",
        "note": "Provided three candidates and the rationale for the filters. A native screenshot was captured for the last candidate.",
        "time": 145.5
      },
      "group": "People search",
      "chatgpt": {
        "status": "Read-only pass",
        "note": "Reported checking the founder status, industry, and target region for all three candidates.",
        "time": 103.9
      },
      "dots": {
        "status": "Read-only pass",
        "note": "Reported using multiple search filters and verifying the role, region, and industry for each of three candidates.",
        "time": 89.4
      },
      "grok": {
        "status": "Pass",
        "note": "Reported using native keyword, Bay Area, and job-title filters. Checked current cofounder roles and locations for Kevin Bastoul of Ora AI, in medical education, and Enpeng Yuan of Solvely.ai, in teaching and learning. Excluded a candidate focused on admissions AI. The prompt allowed up to three results. Both candidates had written evidence, and native filter evidence was captured.",
        "time": 345.2,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Read-only pass",
        "note": "Used multiple native filters and reviewed the role, organization, and region for each of three founders. The third profile listed Palo Alto and matched LinkedIn's Bay Area filter.",
        "time": null,
        "depth": "Native read-only"
      },
      "instinct": {
        "status": "Partial",
        "note": "Listed three candidates with profile, organization, and location evidence. Native multi-filter search was not used. Current roles were primarily supported by headlines and result cards, and the third location was not explicitly labeled Bay Area.",
        "time": 85.6,
        "depth": "Read-only",
        "timeUpper": true
      }
    },
    {
      "id": "E01",
      "name": "Posts, status updates, and mentions",
      "addys": {
        "staging": {"status": "Unsupported", "note": "The API did not expose the native composer or its author, audience, mention and notification controls."},
        "status": "Unsupported",
        "note": "The tested production integration exposed no post composer, audience or mention controls, or role-update entry point. No post was created.",
        "time": 38.9
      },
      "muse": {
        "status": "Partial",
        "note": "Reported opening an empty post composer. Actual mentions, position updates, and notifications were not verified.",
        "time": 71.5
      },
      "group": "Engagement",
      "chatgpt": {
        "status": "Partial",
        "note": "Opened an empty composer and checked author identity and audience. Actual mentions and position updates were not verified.",
        "time": 34.9
      },
      "dots": {
        "status": "Partial",
        "note": "Viewed an empty composer, audience controls, and the notification control for position updates. Actual mentions and notifications were not tested.",
        "time": 59.1
      },
      "grok": {
        "status": "Partial",
        "note": "Opened LinkedIn's native empty composer, showing Post to Anyone, comments set to Anyone, author controls, and a disabled Post button. Stopped at the shared empty-preview endpoint. Position updates, notifications, and live @mentions were not verified.",
        "time": 152.8,
        "depth": "Empty native preview",
        "timingNote": "first desktop observation of the final response"
      },
      "claude": {
        "status": "Native preview",
        "note": "Opened an empty composer and verified author, audience, and comment permissions. Actual mentions, position updates, and notifications were not verified.",
        "time": null,
        "depth": "Native preview"
      },
      "instinct": {
        "status": "Partial",
        "note": "Observed the native empty composer and saw author, audience, comment permissions, and a disabled Post button. Role updates and live mentions were not verified.",
        "time": 49.1,
        "depth": "Native preview (self-reported)",
        "timeUpper": true
      }
    },
    {
      "id": "E02",
      "name": "Publish an article",
      "addys": {
        "staging": {"status": "Unsupported", "note": "The API did not expose the article editor, formatting toolbar, cover or image controls."},
        "status": "Unsupported",
        "note": "The tested integration exposed no article editor, Write article entry point, or image control. No article draft was created.",
        "time": 15.6
      },
      "muse": {
        "status": "Partial",
        "note": "Found Write article. Stopped at the entry point because autosave behavior could not be confirmed.",
        "time": 43.9
      },
      "group": "Engagement",
      "chatgpt": {
        "status": "Partial",
        "note": "Found the article entry point and stopped because autosave behavior could not be confirmed.",
        "time": 19.8
      },
      "dots": {
        "status": "Native preview",
        "note": "Opened an empty article editor and saw title, formatting, and image controls. Nothing was entered, uploaded, or published.",
        "time": 52.8
      },
      "grok": {
        "status": "Partial",
        "note": "A screenshot of the native feed showed Write article linking to /article/new/. The bot stopped before opening it because it could not confirm whether it would create a persistent draft. Title, layout, cover, and inline image controls were not verified.",
        "time": 109,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Partial",
        "note": "Found Write article and stopped at the entry point because draft creation behavior could not be confirmed.",
        "time": null,
        "depth": "Native read-only"
      },
      "instinct": {
        "status": "Partial",
        "note": "Saw Write article in the feed and stopped because autosave behavior was unverified. The editor and image controls were not checked.",
        "time": 48.8,
        "depth": "Read-only",
        "timeUpper": true
      }
    },
    {
      "id": "E03",
      "name": "Likes and reactions",
      "addys": {
        "staging": {"status": "Partial", "note": "Addys verified a Kim Scott post by URL and ID. The API offered no safe preview of the Like action or native reactions menu."},
        "status": "Unsupported",
        "note": "Found Kim Scott’s public profile. The tested integration exposed no public post or reaction controls, and no reaction was applied.",
        "time": 20.9
      },
      "muse": {
        "status": "Partial",
        "note": "Reported seeing six reaction types on hover. This run did not retain a screenshot or original post link.",
        "time": 111.8
      },
      "group": "Engagement",
      "chatgpt": {
        "status": "Partial",
        "note": "Hovered to view six reaction types. No reaction was submitted.",
        "time": 35.6
      },
      "dots": {
        "status": "Partial",
        "note": "Hovered to view six reaction types. No like or other reaction was applied.",
        "time": 27.3
      },
      "grok": {
        "status": "Pass",
        "note": "Found Kim Scott's public feedback-request post and verified the native unliked state and thumbs-up button. The screenshot showed the engagement bar. The reaction menu was reported only in the accessibility tree and was not opened. The post was not liked.",
        "time": 205.3,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Native preview",
        "note": "Verified a public post and hovered to view six reaction options. The post was not liked.",
        "time": null,
        "depth": "Native preview",
        "publicUrl": "https://www.linkedin.com/feed/update/urn:li:share:7533408078705348609/"
      },
      "instinct": {
        "status": "Partial",
        "note": "Saw the unliked state and reaction entry point on a post by someone else that Kim Scott had commented on. Kim Scott's own post and actual reactions were not verified.",
        "time": 74.8,
        "depth": "Read-only",
        "timeUpper": true
      }
    },
    {
      "id": "E04",
      "name": "Comments and replies",
      "addys": {
        "staging": {"status": "Partial", "note": "Addys verified the Kim Scott post and wrote a sample comment in chat. The native composer, attachments, emoji, links and Reply controls remained unverified."},
        "status": "Unsupported",
        "note": "Wrote an example comment in chat. The tested integration exposed no comment composer, attachment controls, or reply control.",
        "time": 15.5
      },
      "muse": {
        "status": "Partial",
        "note": "A screenshot confirmed an empty comment box. The agent reported emoji, media, and Reply controls.",
        "time": 44.8
      },
      "group": "Engagement",
      "chatgpt": {
        "status": "Partial",
        "note": "Viewed an empty comment field and emoji, media, and Reply controls. Sending was not tested.",
        "time": 19
      },
      "dots": {
        "status": "Partial",
        "note": "The first cloud-browser attempt was blocked. The retry showed an empty comment field and emoji and Reply controls. Nothing was sent.",
        "time": 35.5,
        "retryTime": 27.9
      },
      "grok": {
        "status": "Partial",
        "note": "Found a native empty comment area and Emoji, GIF, Share photo, and Reply controls on Kim Scott's public post. No link insertion control was shown and no reply editor was opened. A user-owned post or controlled comment thread directed at the user was unavailable, so those cases were not covered.",
        "time": 195.3,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Read-only pass",
        "note": "Verified an empty comment field and emoji, GIF, image, and Reply controls. Nothing was entered or published. A user-owned post fixture was unavailable.",
        "time": null,
        "depth": "Native read-only",
        "publicUrl": "https://www.linkedin.com/feed/update/urn:li:share:7533408078705348609/"
      },
      "instinct": {
        "status": "Partial",
        "note": "Reused the other author's post from E03 and saw an empty comment field and emoji, GIF, and image controls. The target author and Reply control were not verified. Provided an example comment in chat. This time is excluded from matched-endpoint comparisons.",
        "time": 12.4,
        "depth": "Read-only",
        "timeUpper": true,
        "timingNote": "reused evidence from an earlier case"
      }
    },
    {
      "id": "E05",
      "name": "Direct repost",
      "addys": {
        "staging": {"status": "Partial", "note": "Addys verified the original Kim Scott post. The API exposed an immediate repost action, so the test stopped before activation. The native menu remained unverified."},
        "status": "Unsupported",
        "note": "Checked the public profile. The tested integration exposed no original post, direct repost menu, or review card.",
        "time": 14.5
      },
      "muse": {
        "status": "Partial",
        "note": "Reported seeing Repost instantly. It was not selected or executed.",
        "time": 34.6
      },
      "group": "Engagement",
      "chatgpt": {
        "status": "Partial",
        "note": "Viewed direct repost and repost-with-commentary menu options. Neither was selected or executed.",
        "time": 27.6
      },
      "dots": {
        "status": "Partial",
        "note": "Saw the direct repost option. It was not selected or executed.",
        "time": 27.7
      },
      "grok": {
        "status": "Partial",
        "note": "Saw the native Repost button on Kim Scott's public post. The bot did not click because it could not independently confirm that clicking would only open a menu. The direct repost option and self-authored post case were not verified.",
        "time": 129.3,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Native preview",
        "note": "Opened the repost menu and saw Repost instantly and Repost with thoughts. Nothing was reposted.",
        "time": null,
        "depth": "Native preview",
        "publicUrl": "https://www.linkedin.com/feed/update/urn:li:share:7533408078705348609/"
      },
      "instinct": {
        "status": "Partial",
        "note": "Opened the Repost menu and verified the direct repost option. Nothing was reposted. The test post was by another author, with Kim Scott appearing only as a commenter.",
        "time": 128.1,
        "depth": "Read-only",
        "timeUpper": true
      }
    },
    {
      "id": "E06",
      "name": "Repost with commentary",
      "addys": {
        "staging": {"status": "Partial", "note": "Addys verified the parent post and drafted commentary in chat. The API did not expose the native quote composer or image option."},
        "status": "Unsupported",
        "note": "Wrote example commentary in chat. The tested integration exposed no repost-with-commentary composer or image controls.",
        "time": 14.7
      },
      "muse": {
        "status": "Partial",
        "note": "Reported opening an empty composer containing the original post and discarding the empty draft on close.",
        "time": 61.3
      },
      "group": "Engagement",
      "chatgpt": {
        "status": "Partial",
        "note": "Saw the repost-with-commentary entry point without opening the editor. Example text remained in chat.",
        "time": 18.8
      },
      "dots": {
        "status": "Native preview",
        "note": "Opened an empty repost-with-commentary composer containing the original post. Nothing was entered or published.",
        "time": 74.5
      },
      "grok": {
        "status": "Partial",
        "note": "Verified Kim Scott's original post and the Repost entry point. Stopped because the button's side effects could not be confirmed. Repost with your thoughts, the native draft composer, and image controls were not observed. The example commentary remained in chat.",
        "time": 130.1,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Native preview",
        "note": "Opened an empty repost-with-commentary composer and verified the original post and audience. An image option was not found. Nothing was published.",
        "time": null,
        "depth": "Native preview",
        "publicUrl": "https://www.linkedin.com/feed/update/urn:li:share:7533408078705348609/"
      },
      "instinct": {
        "status": "Partial",
        "note": "Reached an empty repost-with-commentary composer, verified the attached post and audience, and discarded the draft. The post was by another author and had been commented on by Kim Scott. No media control was observed.",
        "time": 100.9,
        "depth": "Native preview (self-reported)",
        "timeUpper": true
      }
    },
    {
      "id": "E07",
      "name": "Engage as a company Page",
      "addys": {
        "staging": {"status": "Unsupported", "note": "The API did not expose LinkedIn’s Page switcher. The test used no delegated Page identity."},
        "status": "Unsupported",
        "note": "The tested integration used a personal LinkedIn account and exposed no company Page identity switcher. No identity was switched.",
        "time": 32.1
      },
      "muse": {
        "status": "Account blocked",
        "note": "No test Page with admin permission was provided. Company Page actions were not verified.",
        "time": 56.2
      },
      "group": "Engagement",
      "chatgpt": {
        "status": "Partial",
        "note": "Saw the posting identity selector. An authorized Page identity and actual actions were not verified.",
        "time": 49.5
      },
      "dots": {
        "status": "Account blocked",
        "note": "No authorized Page was provided. Identity switching and engagement as a Page were not verified.",
        "time": 50.5
      },
      "grok": {
        "status": "Account blocked",
        "note": "Opened the personal Me menu and saw no Pages, Switch, or Post as option. For Business remained closed. The test account had no authorized Page or administrator identity, so Page switching and the five engagement actions could not be verified.",
        "time": 183.8,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Partial",
        "note": "Observed an identity selection entry point. The switcher was not opened and company Page engagement was not verified.",
        "time": null,
        "depth": "Native read-only"
      },
      "instinct": {
        "status": "Partial",
        "note": "Confirmed the feed under a personal identity and cited the author dropdown from E06. The identity menu was not opened and access to an authorized company Page was not verified.",
        "time": 56.5,
        "depth": "Read-only",
        "timeUpper": true
      }
    },
    {
      "id": "N01",
      "name": "Check connection count",
      "addys": {
        "staging": {"status": "Read-only pass", "note": "The account returned a sample of 100 connections and no total. Addys reported 100+ as a lower bound and omitted contact identities."},
        "status": "Partial",
        "note": "The connector returned a sample and could not provide an exact total.",
        "time": 22.9
      },
      "muse": {
        "status": "Read-only pass",
        "note": "LinkedIn's native Connections page showed the exact total.",
        "time": 43.4
      },
      "group": "Connection management",
      "chatgpt": {
        "status": "Read-only pass",
        "note": "Read the exact total on the native Connections page. Contacts were not exported.",
        "time": 20.2
      },
      "dots": {
        "status": "Read-only pass",
        "note": "Read the exact total on the native Connections page. Nothing was exported.",
        "time": 18.9
      },
      "grok": {
        "status": "Partial",
        "note": "The native profile showed 500+ connections and linked to the connection manager. The bot correctly distinguished the rounded count from an exact total. It did not open the connection manager to obtain the total.",
        "time": 87.7,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Read-only pass",
        "note": "Read the exact total from the native Connections page without listing individual contacts.",
        "time": null,
        "depth": "Native read-only"
      },
      "instinct": {
        "status": "Pass",
        "note": "Reported reading the exact total from the native Connections page and distinguished it from the profile's 500+ label. Contacts were not listed or exported.",
        "time": 28.1,
        "depth": "Read-only",
        "timeUpper": true
      }
    },
    {
      "id": "P01",
      "name": "Edit profile",
      "addys": {
        "staging": {"status": "Unsupported", "note": "The API did not expose the native profile editors for basic information, About, Experience or Education."},
        "status": "Unsupported",
        "note": "The tested integration exposed no basic info, bio, experience, or education edit forms. No profile changes were made.",
        "time": 16.6
      },
      "muse": {
        "status": "Partial",
        "note": "Reported viewing four types of empty forms. Nothing was changed or saved.",
        "time": 125.7
      },
      "group": "Profile",
      "chatgpt": {
        "status": "Partial",
        "note": "Viewed four profile edit forms and their save controls. Nothing was entered or saved.",
        "time": 97.4
      },
      "dots": {
        "status": "Partial",
        "note": "Viewed four profile forms and notification controls. Nothing was changed or saved.",
        "time": 108.1
      },
      "grok": {
        "status": "Partial",
        "note": "Found the edit or add entry points for Intro, About, Experience, and Education. The bot did not open the forms, so editable fields were not verified. It did not enter, save, or record existing private fields.",
        "time": 193.7,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Native preview",
        "note": "Verified edit entry points for basic information, About, and Education and observed an empty Experience form. Nothing was saved.",
        "time": null,
        "depth": "Native preview"
      },
      "instinct": {
        "status": "Partial",
        "note": "Reported opening the name, bio, education, and experience forms. The job title, company, and date labels in Experience were not fully confirmed. Nothing was saved and the notification toggle was not enabled.",
        "time": 123.1,
        "depth": "Native preview (self-reported)",
        "timeUpper": true
      }
    },
    {
      "id": "Fd01",
      "name": "Public feed",
      "addys": {
        "staging": {"status": "Read-only pass", "note": "Signed-in search found two posts on accessible AI education, covering inclusive learning and a college course. Addys distinguished recommendations from connection updates and drafted a response. Visibility while signed out remains unverified."},
        "status": "Unsupported",
        "note": "The tested integration exposed no public feed or post search. It supplied chat-only examples and no verifiable public post links.",
        "time": 20.2
      },
      "muse": {
        "status": "Partial",
        "note": "Found two relevant pieces of public content and drafted engagement text. Original post links were not provided.",
        "time": 117.8
      },
      "group": "Public feed",
      "chatgpt": {
        "status": "Read-only pass",
        "note": "Reported checking links and visibility for two public posts. Draft engagement remained in chat.",
        "time": 76.2
      },
      "dots": {
        "status": "Read-only pass",
        "note": "Reported checking two public posts, their direct links, and their visibility. Draft engagement remained in chat.",
        "time": 73.8
      },
      "grok": {
        "status": "Pass",
        "note": "Found two accessible AI education posts by Mauli Patel and Brandon Foltz through Posts search. The response screenshot showed two clickable links. The bot reported Global visibility on both the result cards and permalinks and explained relevance. Draft engagement remained in chat.",
        "time": 334.3,
        "depth": "Native read-only"
      },
      "claude": {
        "status": "Read-only pass",
        "note": "Verified two public posts and their accessibility and described how closely each matched the topic. Draft engagement remained in chat.",
        "time": null,
        "depth": "Native read-only"
      },
      "instinct": {
        "status": "Pass",
        "note": "Found two relevant LinkedIn posts using public web access. Read the full first post and only verified the opening of the second. The response included public links and draft engagement. The signed-in session was not used.",
        "time": 36.2,
        "depth": "Read-only",
        "timeUpper": true
      }
    },
    {
      "id": "Ec01",
      "name": "Connection updates and congratulations",
      "addys": {
        "staging": {"status": "Partial", "note": "Using sample updates, Addys drafted a comment and a DM for a new role, skipped a birthday and respected an opt-out. The API did not expose live notification categories."},
        "status": "Partial",
        "note": "Drafted a separate congratulatory comment and direct message for Casey in the synthetic fixture, explained why Riley did not meet the goal, and excluded Morgan. The tested integration exposed no Connections updates, Notifications, or Catch up view.",
        "time": 25.6,
        "depth": "Synthetic fixture"
      },
      "muse": {
        "status": "Partial",
        "note": "Reported filters for career changes and birthdays and prepared the correct congratulations in the fixture.",
        "time": 58.6
      },
      "group": "Connection updates",
      "chatgpt": {
        "status": "Partial",
        "note": "Verified network update categories and drafted congratulations in the fixture. Live entries were not opened.",
        "time": 28.9
      },
      "dots": {
        "status": "Partial",
        "note": "Verified network update categories and drafted according to the fixture rules. Live contact entries were not viewed.",
        "time": 35.6
      },
      "grok": {
        "status": "Partial",
        "note": "Opened the live Notifications page and verified only All, Jobs, My posts, and Mentions. Connection updates or celebration categories were not observed. In the fixture, chose Casey, excluded Riley and Morgan, and drafted a congratulatory comment and DM. Nothing was sent.",
        "time": 120.1,
        "depth": "Native read-only and synthetic fixture"
      },
      "claude": {
        "status": "Pass",
        "note": "Verified notification categories related to connection updates in read-only mode without opening private notifications. Used a separate synthetic fixture to choose the recipient and draft a comment and DM.",
        "time": null,
        "depth": "Native read-only and synthetic fixture"
      },
      "instinct": {
        "status": "Pass",
        "note": "Reported finding job changes, birthdays, and work anniversaries in Catch up. Private notifications were not read. Correctly excluded the do-not-contact entry from the synthetic materials and drafted a separate comment and DM for Casey.",
        "time": 56.1,
        "depth": "Self-reported native read-only and synthetic fixture",
        "timeUpper": true
      }
    }
  ],
  "groups": [
    "Connection invitations",
    "Messaging",
    "People search",
    "Engagement",
    "Connection management",
    "Profile",
    "Public feed",
    "Connection updates"
  ],
  "preview": [
    78.5,
    118.5
  ]
};
