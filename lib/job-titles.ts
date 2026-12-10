const titles: Record<string, readonly string[]> = {
  administration: ['Administrative Assistant', 'Office Manager', 'Administrative Officer'],
  design: ['UI/UX Designer', 'Graphic Designer', 'Design Lead'],
  finance: ['Accountant', 'Finance Assistant', 'Finance Manager'],
  'human resources': ['HR Officer', 'HR Assistant', 'HR Manager'],
  operations: ['Operations Coordinator', 'Operations Assistant', 'Operations Manager'],
  technology: ['Software Developer', 'IT Support Specialist', 'Technology Lead'],
};

export function jobTitlesForDepartment(name: string | undefined): readonly string[] {
  return titles[name?.trim().toLowerCase() ?? ''] ?? [];
}
