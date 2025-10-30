import { AssessmentWizard } from "./_components/assessment-wizard";

export default function CreateAssessmentPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create Assessment</h1>
        <p className="text-muted-foreground">
          Follow the steps to create a new assessment
        </p>
      </div>

      {/* Wizard */}
      <AssessmentWizard />
    </div>
  );
}
