import React, { useState } from "react";
import {
  ExternalLink,
  Shield,
  ArrowRight,
  ChevronDown,
  ChevronUp
} from "./icons/LucideIcons";
import { Button } from "./ui/Button";
import { allProjects } from "../data/projectsData";

interface ProjectsSectionProps {
  isSinglePage?: boolean;
}

export function ProjectsSection({ isSinglePage = false }: ProjectsSectionProps) {
  const [isCyberExpanded, setIsCyberExpanded] = useState(true);

  const cyberProjects = allProjects.filter(p => p.category === 'cybersecurity');

  const navigateToCaseStudy = (projectId: string) => {
    window.location.hash = `/case-study/${projectId}`;
  };

  return (
    <section id="projects" className="py-14 md:py-18 bg-slate-50/70 border-b border-slate-200 scroll-mt-14">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Section Header */}
        <div className="text-center mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 block mb-2">
            Technical Portfolio
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900 tracking-tight mb-2.5">
            Projects &amp; Case Studies
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm leading-relaxed">
            Practical security engineering, incident response, and IT support case studies. Select <span className="font-semibold text-navy-900">View case study</span> on any project to read the full technical write-up.
          </p>
        </div>

        {/* ============================================================== */}
        {/* CYBERSECURITY & IT SUPPORT PROJECTS                            */}
        {/* ============================================================== */}
        <div id="cybersecurity-coursework" className="scroll-mt-20">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            
            {/* Clean Editorial Accordion Header */}
            <div 
              onClick={() => setIsCyberExpanded(!isCyberExpanded)}
              className="px-5 py-4 md:px-6 md:py-5 bg-white border-b border-slate-200 cursor-pointer flex items-center justify-between gap-4 select-none hover:bg-slate-50/70 transition-colors"
            >
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-teal-700 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-0.5">
                    <span className="font-semibold text-teal-700">Cybersecurity &amp; IT Support</span>
                    <span aria-hidden="true">·</span>
                    <span>{cyberProjects.length} Projects</span>
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-navy-900 tracking-tight">
                    Security Engineering, Incident Response &amp; IT Systems
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Infrastructure hardening, Follina incident response, vulnerability scanning, and service desk automation
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-navy-900 transition-colors whitespace-nowrap shrink-0"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsCyberExpanded(!isCyberExpanded);
                }}
              >
                {isCyberExpanded ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" />
                    <span>Minimize</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    <span>Maximize</span>
                  </>
                )}
              </button>
            </div>

            {/* Minimized Teaser */}
            {!isCyberExpanded && (
              <div 
                onClick={() => setIsCyberExpanded(true)}
                className="p-4 bg-slate-50/60 text-center cursor-pointer hover:bg-slate-100/70 transition-colors text-xs text-slate-600"
              >
                <span>Cybersecurity projects minimized (SecureTech Solutions, IT Service Desk Agent, ABC Financial Services)</span>
                <span className="text-teal-700 font-semibold underline ml-2">Expand section</span>
              </div>
            )}

            {/* Clean Editorial Project List */}
            {isCyberExpanded && (
              <div className="divide-y divide-slate-200">
                {cyberProjects.map((project) => (
                  <article 
                    key={project.id}
                    className="p-5 md:p-7 hover:bg-slate-50/40 transition-colors space-y-3.5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1 flex-1 min-w-[260px]">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                          <span className="font-semibold text-teal-700">{project.role}</span>
                          {project.client && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-navy-900">{project.client}</span>
                            </>
                          )}
                          <span aria-hidden="true">·</span>
                          <span>{project.year}</span>
                        </div>

                        <h4 className="text-base md:text-lg font-bold text-navy-900 leading-snug">
                          {project.title}
                        </h4>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {project.demoUrl && (
                          <Button asChild size="sm" variant="outline" className="text-xs border-slate-300 text-navy-900 hover:bg-slate-50">
                            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-3.5 h-3.5 mr-1.5 text-teal-700" />
                              Live Demo
                            </a>
                          </Button>
                        )}
                        <Button 
                          size="sm" 
                          onClick={() => navigateToCaseStudy(project.id)}
                          className="bg-navy-900 hover:bg-teal-700 text-white text-xs font-semibold transition-colors"
                        >
                          <span>View case study</span>
                          <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                        </Button>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed max-w-4xl">
                      {project.shortSummary}
                    </p>

                    <div className="pt-1 text-xs text-slate-500 leading-relaxed">
                      <span className="font-semibold text-navy-900 mr-1.5">Tools &amp; Skills:</span>
                      <span>{project.tools.slice(0, 6).join(' · ')}</span>
                      {project.tools.length > 6 && (
                        <span className="text-slate-400"> · +{project.tools.length - 6} more</span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}