export type ExampleCategory =
  | 'Leave Request'
  | 'Apology'
  | 'Enquiry'
  | 'Thank-You'
  | 'Meeting Request'
  | 'Job Application';

export interface EmailExample {
  id: string;
  category: ExampleCategory;
  title: string;
  subject: string;
  body: string;
}

export const EMAIL_EXAMPLES: EmailExample[] = [
  {
    id: 'ex-leave-1',
    category: 'Leave Request',
    title: 'One-Day Medical Leave (College / Work)',
    subject: 'Leave Request: Medical Leave on January 6 – Aarav Nair',
    body: `Dear Ms. Sharma,

I hope you are doing well. I am writing to request one day of medical leave on Tuesday, January 6, 2027, as I am experiencing a fever and have been advised to rest.

I will ensure all pending tasks are updated before I return on Wednesday, January 7. Please let me know if you need any additional information.

Thank you for your understanding.

Best regards,
Aarav Nair
Roll No. 24CS018 | +91 98765 43210`,
  },
  {
    id: 'ex-leave-2',
    category: 'Leave Request',
    title: 'Planned Family Event Leave',
    subject: 'Leave Request: Family Function (Jan 15–16) – Priya Menon',
    body: `Dear Mr. Verma,

I would like to request leave for two days, from January 15 to January 16, 2027, to attend a family function out of town.

I will complete my assigned deliverables before leaving and remain reachable for any urgent matters. Thank you for considering my request.

Kind regards,
Priya Menon
Frontend Developer`,
  },
  {
    id: 'ex-apology-1',
    category: 'Apology',
    title: 'Apology for Missed Deadline',
    subject: 'Apology for Delay: Quarterly Summary Report',
    body: `Dear Ms. Patel,

I sincerely apologize for missing today’s deadline for the Quarterly Summary Report. We encountered an unexpected issue while verifying the final figures.

I am completing the final review now and will share the updated report by 11:00 AM tomorrow. Thank you for your patience and understanding.

Best regards,
Karthik Rao
Operations Associate`,
  },
  {
    id: 'ex-apology-2',
    category: 'Apology',
    title: 'Apology for Missing a Meeting',
    subject: 'Apologies for Missing Today’s Project Sync',
    body: `Hello Team,

I apologize for missing our project sync this morning due to a scheduling conflict. I have reviewed the shared meeting notes and updated my task status accordingly.

Could we touch base briefly tomorrow at 10:30 AM if there are any open questions on my items?

Warm regards,
Ananya Krishnan`,
  },
  {
    id: 'ex-enquiry-1',
    category: 'Enquiry',
    title: 'Course / Internship Enquiry',
    subject: 'Enquiry Regarding Summer Frontend Internship 2027',
    body: `Dear Hiring Team,

I hope you are doing well. I am a second-year Computer Science student interested in applying for the Summer Frontend Internship at Mailora.

Could you please share the application timeline and eligibility requirements for the upcoming cohort? I would be glad to send my resume and portfolio for your review.

Thank you for your time.

Sincerely,
Kamalesh M.
+91 98765 43210`,
  },
  {
    id: 'ex-enquiry-2',
    category: 'Enquiry',
    title: 'Product / Service Information Enquiry',
    subject: 'Enquiry: Team Plan Pricing and Onboarding Support',
    body: `Dear Sales Team,

We are exploring Mailora for our 25-member communication team and would like to learn more about your team plans.

Could you please share pricing details, onboarding timelines, and whether a short demo is available next week?

Best regards,
Neha Iyer
Program Coordinator`,
  },
  {
    id: 'ex-thanks-1',
    category: 'Thank-You',
    title: 'Post-Interview Thank-You Email',
    subject: 'Thank You – Frontend Intern Interview (Dec 30)',
    body: `Dear Mr. Nair,

Thank you very much for taking the time to speak with me yesterday regarding the Frontend Intern role. I truly enjoyed learning more about your team’s product goals and design workflow.

Our conversation strengthened my enthusiasm for the opportunity, and I look forward to hearing from you regarding the next steps.

Best regards,
Kamalesh M.
+91 98765 43210`,
  },
  {
    id: 'ex-thanks-2',
    category: 'Thank-You',
    title: 'Thank-You for Guidance or Help',
    subject: 'Thank You for Your Feedback on My Presentation',
    body: `Dear Dr. Raman,

Thank you for sharing your thoughtful feedback on my project presentation earlier today. Your suggestions on structuring the key metrics made the slides much clearer.

I truly appreciate your time and continued guidance.

Sincerely,
Divya S.
Department of Computer Science`,
  },
  {
    id: 'ex-meeting-1',
    category: 'Meeting Request',
    title: 'Project Review Meeting Request',
    subject: 'Meeting Request: Sprint Review – Thursday 11:00 AM',
    body: `Dear Mr. Rao,

I hope you are doing well. Would you be available for a brief 20-minute meeting this Thursday at 11:00 AM to review our latest sprint milestones and confirm next week’s priorities?

Please let me know if another time works better for you.

Best regards,
Kamalesh M.`,
  },
  {
    id: 'ex-job-1',
    category: 'Job Application',
    title: 'Frontend Developer Internship Application',
    subject: 'Application: Frontend Developer Intern – Kamalesh M.',
    body: `Dear Hiring Manager,

I am writing to apply for the Frontend Developer Intern position at your organization. I have hands-on experience building responsive React and TypeScript web applications, including Mailora.

I have attached my resume for your review and would welcome the opportunity to discuss how I can contribute to your team.

Sincerely,
Kamalesh M.
+91 98765 43210`,
  },
];
