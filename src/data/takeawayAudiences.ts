/**
 * The eight audiences of the takeaways FAQ, in page order.
 *
 * `fragment` is the public, frozen anchor for the section heading. It must match the
 * heading ID the Markdown renderer produces, so a link shared to a class keeps working
 * when the visible heading is edited. `handout` names the downloaded file.
 */
export interface TakeawayAudience {
  key: string;
  fragment: string;
  label: string;
  shortLabel: string;
  handout: string;
}

export const TAKEAWAY_SLUG = 'takeaways';

export const TAKEAWAY_AUDIENCES: TakeawayAudience[] = [
  { key: 'student', fragment: 'if-you-are-a-student', label: "I'm a student", shortLabel: 'Students', handout: 'aied-student-takeaways.html' },
  { key: 'instructor', fragment: 'if-you-are-an-instructor-or-teacher', label: "I'm an instructor or teacher", shortLabel: 'Instructors', handout: 'aied-instructor-takeaways.html' },
  { key: 'parent', fragment: 'if-you-are-a-parent-or-caregiver', label: "I'm a parent or caregiver", shortLabel: 'Parents', handout: 'aied-parent-takeaways.html' },
  { key: 'designer', fragment: 'if-you-are-an-instructional-designer', label: "I'm an instructional designer", shortLabel: 'Designers', handout: 'aied-designer-takeaways.html' },
  { key: 'faculty-development', fragment: 'if-you-provide-faculty-or-professional-development', label: 'I provide faculty or professional development', shortLabel: 'Faculty development', handout: 'aied-faculty-development-takeaways.html' },
  { key: 'developer', fragment: 'if-you-develop-educational-software-or-ai-tools', label: 'I develop educational software or AI tools', shortLabel: 'Developers', handout: 'aied-developer-takeaways.html' },
  { key: 'administrator', fragment: 'if-you-are-an-educational-administrator-or-policymaker', label: "I'm an educational administrator or policymaker", shortLabel: 'Administrators', handout: 'aied-administrator-takeaways.html' },
  { key: 'researcher', fragment: 'if-you-conduct-educational-research', label: 'I conduct educational research', shortLabel: 'Researchers', handout: 'aied-researcher-takeaways.html' },
];

export const AUDIENCE_CHOOSER = 'who-are-you';
