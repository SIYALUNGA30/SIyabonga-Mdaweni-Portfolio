import React, { useEffect } from 'react';
import { allProjects } from '../data/projectsData';
import { WorkflowDiagram } from '../components/WorkflowDiagram';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Shield
} from '../components/icons/LucideIcons';
import { Button } from '../components/ui/Button';

interface CaseStudyPageProps {
  projectId: string;
}

export function CaseStudyPage({ projectId }: CaseStudyPageProps) {
  const project = allProjects.find(p => p.id === projectId) || allProjects[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [projectId]);

  const navigateBackToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = 'projects';
  };

  const isSecureTech = project.id === 'securetech-solutions';
  const isMasakhane = project.id === 'masakhane-service-desk';
  const isAbcFinancial = project.id === 'abc-financial';

  return (
    <div className="min-h-screen bg-slate-50/50 py-8 md:py-12 border-b border-slate-200">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Navigation Breadcrumb & Back Button */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={navigateBackToProjects}
            className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-slate-600 hover:text-navy-900 bg-white px-3.5 py-2 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 text-teal-700 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Portfolio</span>
            <span aria-hidden="true">/</span>
            <span className="text-teal-700 font-medium">{project.categoryLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="text-navy-900 font-semibold truncate max-w-[220px]">{project.title}</span>
          </div>
        </div>

        {/* Case Study Header Document Block */}
        <header className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-6">
          <div className="space-y-3">
            {/* Clean Unboxed Typographic Metadata */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
              <span className="font-semibold text-teal-700">{project.role}</span>
              <span aria-hidden="true">·</span>
              <span>{project.badgeType}</span>
              {project.client && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-navy-900">{project.client}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight leading-snug text-balance">
              {project.title}
            </h1>

            <p className="text-sm md:text-base text-slate-700 leading-relaxed max-w-3xl">
              {project.fullOverview}
            </p>

            {project.secondaryOverview && (
              <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-3xl">
                {project.secondaryOverview}
              </p>
            )}
          </div>

          {/* Quick Action Links & External Demos (only rendered when available) */}
          {(project.demoUrl || project.codeUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.demoUrl && (
                <Button asChild size="sm" className="bg-navy-900 hover:bg-teal-700 text-white text-xs font-semibold">
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                    Open Live Application
                  </a>
                </Button>
              )}
              {project.codeUrl && (
                <Button asChild variant="outline" size="sm" className="text-xs border-slate-300 text-navy-900 hover:bg-slate-50">
                  <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="w-3.5 h-3.5 mr-1.5 text-navy-900" />
                    View GitHub Source
                  </a>
                </Button>
              )}
            </div>
          )}

          {/* Hairline-Divided Key Metadata Strip (No floating boxes) */}
          <div className="border-t border-slate-200 pt-5 grid grid-cols-2 md:grid-cols-4 gap-4">
            {project.keyHighlights.map((hl, idx) => (
              <div key={idx} className="space-y-0.5">
                <span className="text-[11px] font-medium text-slate-500 block">
                  {hl.label}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-navy-900 leading-snug block">
                  {hl.value}
                </span>
              </div>
            ))}
          </div>
        </header>

        {/* ============================================================== */}
        {/* CASE STUDY: SECURETECH SOLUTIONS (ENGINEERING & INCIDENT RESP) */}
        {/* ============================================================== */}
        {isSecureTech && (
          <div className="space-y-8">
            
            {/* Section 1: What I Built */}
            {project.engineeringBuilds && (
              <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 block mb-1">
                    Proactive Engineering
                  </span>
                  <h2 className="text-xl font-bold text-navy-900 tracking-tight">
                    What I Built
                  </h2>
                </div>

                <div className="divide-y divide-slate-200">
                  {project.engineeringBuilds.map((block, idx) => (
                    <div key={idx} className={`${idx === 0 ? 'pb-5' : 'py-5'} last:pb-0 space-y-1.5`}>
                      <h3 className="text-sm md:text-base font-bold text-navy-900">
                        0{idx + 1}. {block.heading}
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
                        {block.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Section 2: The Incident (Follina Static Analysis) */}
            {project.incidentAnalysis && (
              <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-5">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 block mb-1">
                    Isolated Malware Analysis
                  </span>
                  <h2 className="text-xl font-bold text-navy-900 tracking-tight">
                    The Incident: CVE-2022-30190 (&ldquo;Follina&rdquo;)
                  </h2>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
                  {project.incidentAnalysis.intro}
                </p>

                <ul className="space-y-3 border-t border-slate-100 pt-4">
                  {project.incidentAnalysis.findings.map((finding, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                      <span className="font-mono text-xs font-semibold text-teal-700 mt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Section 3: Response and Recovery */}
            {project.responseRecovery && (
              <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-5">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 block mb-1">
                    Containment, Eradication &amp; Disaster Recovery
                  </span>
                  <h2 className="text-xl font-bold text-navy-900 tracking-tight">
                    Response and Recovery
                  </h2>
                </div>

                <div className="space-y-4 text-sm text-slate-700 leading-relaxed max-w-3xl">
                  {project.responseRecovery.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </section>
            )}

            {/* Section 4: Why This Project Matters */}
            {project.whyItMatters && (
              <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-3">
                <h2 className="text-lg font-bold text-navy-900 tracking-tight">
                  Why This Project Matters
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
                  {project.whyItMatters}
                </p>
              </section>
            )}

            {/* Skills & Deliverables */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Skills &amp; Technical Focus
                </h3>
                <p className="text-sm text-navy-900 font-medium leading-relaxed">
                  {project.tools.join(' · ')}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Key Deliverables &amp; Artifacts
                </h3>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-700">
                  {project.deliverables.map((del, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-teal-700 font-bold" aria-hidden="true">—</span>
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

          </div>
        )}

        {/* ============================================================== */}
        {/* CASE STUDY: AI SERVICE DESK AGENT (MASAKHANE INSURANCE)        */}
        {/* ============================================================== */}
        {isMasakhane && (
          <div className="space-y-8">
            
            {/* Static Architectural Workflow Diagram */}
            {project.workflowSteps && (
              <div id="workflow-diagram">
                <WorkflowDiagram steps={project.workflowSteps} />
              </div>
            )}

            {/* How It Works Detailed Breakdown */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 block mb-1">
                  Operational Process
                </span>
                <h2 className="text-xl font-bold text-navy-900 tracking-tight">
                  How The Service Desk Agent Operates
                </h2>
                <p className="text-xs md:text-sm text-slate-600 mt-1">
                  Structured self-service diagnostics paired with full-context human technician escalation.
                </p>
              </div>

              <div className="divide-y divide-slate-200">
                <div className="pb-4 flex items-start gap-3.5">
                  <span className="font-mono text-xs font-bold text-teal-700 mt-0.5 shrink-0">01</span>
                  <div className="text-sm text-slate-700 space-y-1">
                    <h3 className="font-bold text-navy-900">Authentication &amp; Access</h3>
                    <p className="text-slate-600 leading-relaxed">The employee logs into the corporate ticketing system and opens the AI Agent in an authenticated session complying with role-based access control.</p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <span className="font-mono text-xs font-bold text-teal-700 mt-0.5 shrink-0">02</span>
                  <div className="text-sm text-slate-700 space-y-1">
                    <h3 className="font-bold text-navy-900">Incident Triage &amp; Intake</h3>
                    <p className="text-slate-600 leading-relaxed">The user picks a common problem category or describes their issue in everyday language.</p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <span className="font-mono text-xs font-bold text-teal-700 mt-0.5 shrink-0">03</span>
                  <div className="text-sm text-slate-700 space-y-1">
                    <h3 className="font-bold text-navy-900">Guided Sequential Troubleshooting</h3>
                    <p className="text-slate-600 leading-relaxed">The Agent asks clarifying diagnostic questions, then delivers sequential troubleshooting steps one at a time, checking after each whether the issue has been resolved.</p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <span className="font-mono text-xs font-bold text-teal-700 mt-0.5 shrink-0">04</span>
                  <div className="text-sm text-slate-700 space-y-1">
                    <h3 className="font-bold text-navy-900">Automated Ticket Compilation with Full Transcript</h3>
                    <p className="text-slate-600 leading-relaxed">If the problem persists, the Agent compiles and creates an IT ticket containing the entire diagnostic history, attempted actions, and system error responses.</p>
                  </div>
                </div>

                <div className="pt-4 flex items-start gap-3.5">
                  <span className="font-mono text-xs font-bold text-teal-700 mt-0.5 shrink-0">05</span>
                  <div className="text-sm text-slate-700 space-y-1">
                    <h3 className="font-bold text-navy-900">Priority Scoring &amp; Specialist Routing</h3>
                    <p className="text-slate-600 leading-relaxed">The system evaluates priority and business impact, routing the ticket directly to the qualified IT specialist so technicians can focus on medium, high, and critical incidents.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Benefits & Challenges Clean Two-Column Layout */}
            <div className="grid md:grid-cols-2 gap-6">
              <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-7 space-y-4">
                <h3 className="text-base font-bold text-navy-900 border-b border-slate-200 pb-3">
                  Operational Benefits
                </h3>
                <ul className="space-y-3">
                  {project.benefits?.map((ben, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <span className="text-teal-700 font-bold" aria-hidden="true">—</span>
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-7 space-y-4">
                <h3 className="text-base font-bold text-navy-900 border-b border-slate-200 pb-3">
                  Engineering Challenges &amp; Controls
                </h3>
                <ul className="space-y-3">
                  {project.challenges?.map((chal, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <span className="text-navy-900 font-bold" aria-hidden="true">—</span>
                      <span>{chal}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

          </div>
        )}

        {/* ============================================================== */}
        {/* CASE STUDY: ABC FINANCIAL SERVICES CYBERSECURITY ASSESSMENT    */}
        {/* ============================================================== */}
        {isAbcFinancial && (
          <div className="space-y-8">
            
            {/* Scope Overview */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-2 text-navy-900 font-bold text-base border-b border-slate-200 pb-3">
                <Shield className="w-4 h-4 text-teal-700" />
                <h2>Assessment Scope &amp; Target Environment</h2>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {project.scope}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-500 block">Workforce</span>
                  <span className="font-semibold text-navy-900">50 Employees</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Critical Assets</span>
                  <span className="font-semibold text-navy-900">Database, LAN &amp; Email</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Standards</span>
                  <span className="font-semibold text-navy-900">POPIA &amp; ISO 27001</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Perimeter</span>
                  <span className="font-semibold text-navy-900">Wi-Fi &amp; Web Server</span>
                </div>
              </div>
            </section>

            {/* The 6 Assessment Tasks Detailed Breakdown */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 block mb-1">
                  Execution Log
                </span>
                <h2 className="text-xl font-bold text-navy-900 tracking-tight">
                  Assessment Phases (Tasks 1 – 6)
                </h2>
              </div>

              <div className="divide-y divide-slate-200">
                {project.tasks?.map((task, idx) => (
                  <div key={task.id} className={`${idx === 0 ? 'pb-5' : 'py-5'} last:pb-0 space-y-1.5`}>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-bold text-teal-700">
                        0{task.id}
                      </span>
                      <h3 className="font-bold text-navy-900 text-sm md:text-base">
                        Task {task.id}: {task.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed pl-6">
                      {task.details}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Misconfiguration Investigation & Remediation Table */}
            {project.misconfigurations && (
              <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-4">
                <h2 className="text-base md:text-lg font-bold text-navy-900 border-b border-slate-200 pb-3">
                  Misconfiguration Investigation &amp; CIS Remediation
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                        <th className="py-3 pr-4">System Setting</th>
                        <th className="py-3 pr-4">Observed Finding</th>
                        <th className="py-3">Recommended Remediation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {project.misconfigurations.map((m, idx) => (
                        <tr key={idx}>
                          <td className="py-3 pr-4 font-semibold text-navy-900 align-top">{m.item}</td>
                          <td className="py-3 pr-4 text-red-700 font-mono text-xs align-top">{m.finding}</td>
                          <td className="py-3 text-slate-700 align-top">{m.remediation}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Prioritized Countermeasures Roadmap */}
            {project.controlsCountermeasures && (
              <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-4">
                <h2 className="text-base md:text-lg font-bold text-navy-900 border-b border-slate-200 pb-3">
                  Prioritized Controls &amp; Countermeasures
                </h2>
                <div className="divide-y divide-slate-200">
                  {project.controlsCountermeasures.map((cc, idx) => (
                    <div key={idx} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                        <span className="font-semibold text-teal-700 whitespace-nowrap">
                          {cc.priority}
                        </span>
                        <span className="text-slate-800">{cc.control}</span>
                      </div>
                      <span className="text-xs text-slate-500 font-mono whitespace-nowrap">{cc.framework}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 2025 Paraguay Government Breach Threat Analysis */}
            {project.incidentCaseStudy && (
              <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-5">
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 block mb-1">
                    External Threat Intelligence Study
                  </span>
                  <h2 className="text-lg font-bold text-navy-900">
                    {project.incidentCaseStudy.name}
                  </h2>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {project.incidentCaseStudy.overview}
                </p>
                <div className="border-y border-slate-200 py-3 text-xs sm:text-sm text-slate-700">
                  <span className="font-semibold text-navy-900 mr-1.5">Reported Impact:</span>
                  <span>{project.incidentCaseStudy.impact}</span>
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Applied Lessons for ABC Financial Services
                  </h3>
                  <ul className="space-y-2">
                    {project.incidentCaseStudy.lessonsApplied.map((lesson, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                        <span className="text-teal-700 font-bold" aria-hidden="true">—</span>
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

          </div>
        )}

        {/* ============================================================== */}
        {/* CASE STUDY: AI / ML PROJECTS DETAILS                           */}
        {/* ============================================================== */}
        {!isSecureTech && !isMasakhane && !isAbcFinancial && (
          <div className="space-y-8">
            {project.features && (
              <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-4">
                <h2 className="text-base md:text-lg font-bold text-navy-900 border-b border-slate-200 pb-3">
                  Core System Features &amp; Capabilities
                </h2>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-700">
                  {project.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-teal-700 font-bold" aria-hidden="true">—</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Deliverables */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Deliverables &amp; Artifacts
              </h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-900">
                {project.deliverables.map((del, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-teal-700 font-bold" aria-hidden="true">—</span>
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {/* Bottom Back Button */}
        <div className="pt-2 flex justify-center">
          <Button
            onClick={navigateBackToProjects}
            variant="outline"
            className="border-slate-300 text-navy-900 hover:bg-white text-xs md:text-sm font-semibold px-6 py-2.5"
          >
            <ArrowLeft className="w-4 h-4 mr-2 text-teal-700" />
            Back to All Projects
          </Button>
        </div>

      </div>
    </div>
  );
}
