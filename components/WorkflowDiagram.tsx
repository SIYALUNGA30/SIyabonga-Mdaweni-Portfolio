import React from 'react';
import { WorkflowStep } from '../data/projectsData';

interface WorkflowDiagramProps {
  steps: WorkflowStep[];
}

export function WorkflowDiagram({ steps }: WorkflowDiagramProps) {
  const automatedSteps = steps.filter(s => s.step <= 4);
  const escalationSteps = steps.filter(s => s.step > 4);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 space-y-6">
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 block mb-1">
            System Architecture
          </span>
          <h3 className="text-lg md:text-xl font-bold text-navy-900 tracking-tight">
            Service Desk Diagnostic &amp; Escalation Workflow
          </h3>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            End-to-end ticket routing from initial employee intake through guided diagnostics and technician handoff.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600 shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-teal-600 inline-block" />
            <span>Self-Service Tier</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-navy-900 inline-block" />
            <span>Specialist Escalation</span>
          </span>
        </div>
      </div>

      {/* Stage 1: Automated Intake & Guided Resolution (Steps 1-4) */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-teal-800">
          Phase 1 — Authenticated Intake &amp; Guided Self-Service (Steps 01–04)
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {automatedSteps.map((s) => (
            <div
              key={s.step}
              className="p-4 rounded-lg border border-slate-200 bg-slate-50/60 flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span className="font-semibold text-teal-700">0{s.step}</span>
                  <span>{s.actor}</span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-navy-900 leading-snug">
                  {s.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {s.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decision Branch Divider */}
      <div className="border-y border-slate-200 py-3 px-4 bg-slate-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-navy-900">
          Decision Gate (Step 04): Issue Resolved Self-Service?
        </span>
        <div className="flex flex-wrap items-center gap-4 text-slate-600">
          <span>
            <strong className="text-teal-700 font-semibold">Yes:</strong> Close ticket as Tier-0 &amp; log transcript
          </span>
          <span className="text-slate-300" aria-hidden="true">|</span>
          <span>
            <strong className="text-navy-900 font-semibold">No:</strong> Preserve history &amp; escalate to Phase 2
          </span>
        </div>
      </div>

      {/* Stage 2: Compilation, Scoring & Technician Handoff (Steps 5-7) */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-navy-900">
          Phase 2 — Automated Ticket Compilation &amp; Human Escalation (Steps 05–07)
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {escalationSteps.map((s) => (
            <div
              key={s.step}
              className="p-4 rounded-lg border border-slate-200 bg-white flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span className="font-semibold text-navy-900">0{s.step}</span>
                  <span>{s.actor}</span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-navy-900 leading-snug">
                  {s.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {s.summary}
                </p>
              </div>
              {s.technicalDetails && (
                <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 leading-relaxed">
                  {s.technicalDetails}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
