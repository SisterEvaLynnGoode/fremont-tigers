// FAQ content for the "For Families" section.
// Answers sourced from WASC self-study + fremont.ousd.org where noted.

export interface FAQ {
  question: string
  answer: string
  needs?: string
}

export const faqs: FAQ[] = [
  {
    question: 'How do I enroll my student?',
    answer:
      'Enrollment at Fremont — like all Oakland public schools — is managed by Oakland Unified School District. You can apply online at ousd.org/enroll during the enrollment window. If you need help with the process, our office is here: (510) 879-2302.',
  },
  {
    question: 'What if my student doesn\'t speak English yet?',
    answer:
      'Fremont has one of the strongest newcomer programs in Oakland Unified — the N.E.S.T. (Newcomer Educational Support and Transition) program. It serves approximately 300 recently arrived immigrant students in grades 9–12 with double-block English language development classes, sheltered content courses, a bilingual Spanish-speaking counselor, and a full-time Newcomer Liaison. Many of our NEST students go on to graduate college-ready.',
  },
  {
    question: 'What support is available for students with IEPs or 504s?',
    answer:
      'Fremont supports approximately 170 students with IEPs — about 14% of the student body. Services include Resource Specialist Program (RSP) support for students with mild/moderate disabilities who spend most of their day in general education classes, two mild/moderate Special Day Classes, one moderate SDC, and two Counseling-Enriched SDC classes for students whose IEPs include therapeutic needs. Five full-time RSP teachers coordinate with classroom teachers to provide push-in and pull-out support. Every special education student has an Academic Case Manager.',
  },
  {
    question: 'What mental health and wellness support is available?',
    answer:
      'Fremont offers several layers of support. The Tiger Clinic (operated by La Clínica de la Raza) provides free behavioral health and counseling services on campus — no insurance or citizenship documentation required. Our school counselors and a full-time social worker are available daily. The Coordination of Services Team (COST) meets regularly to connect students in need with the right support. A dedicated Queer Advisory class and GSA offer community and affirmation for LGBTQ+ students.',
  },
  {
    question: 'What\'s the bell schedule?',
    answer: 'Fremont runs a 7-period schedule with a built-in Advisory period. Block days on Wednesdays and Thursdays allow longer class periods for labs, projects, and collaboration.',
    needs: '{{ NEEDS: add direct link to bell schedule page on fremont.ousd.org }}',
  },
  {
    question: 'Where can I find the Family Handbook?',
    answer: 'The Family Handbook is available on the official Fremont website at fremont.ousd.org.',
    needs: '{{ NEEDS: add direct link to Family Handbook PDF on fremont.ousd.org }}',
  },
  {
    question: 'What languages does Fremont staff speak?',
    answer:
      'Fremont\'s staff includes Spanish-speaking counselors, bilingual clerks, and a Newcomer Liaison. Key school materials are translated into Spanish and Mam. Principal Baez holds Café con la Dirección — informal family conversations — in both Spanish and English.',
    needs:
      '{{ NEEDS: confirm the full list of languages available in the front office and add here }}',
  },
  {
    question: 'How do I reach a teacher or counselor?',
    answer:
      'The full staff directory — with email addresses and roles — is at fremont.ousd.org/staff. You can also call the main office at (510) 879-2302.',
  },
]
