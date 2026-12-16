import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";
import { Briefcase, Calendar, MapPin, CheckCircle, Shield, Terminal, ExternalLink } from "./icons/LucideIcons";

const TRYHACKME_PROFILE_URL =
  "https://tryhackme.com/p/lungasiyabonga32?utm_campaign=social_share&utm_medium=social&utm_content=profile&cardVersion=58d6f121606c&utm_source=copy&share_date=2026-12-16&sharerId=6a10796fa1c7b0612824ad82";

export function ExperienceSection() {
  const experiences = [
    {
      title: "Cybersecurity Analyst Learnership (NQF Level 5)",
      company: "Jurumani Solutions",
      location: "Johannesburg, Midrand",
      duration: "01 June 2026 – Present",
      type: "Learnership",
      summary:
        "Participating in a Cybersecurity Analyst learnership (NQF Level 5) at Jurumani Solutions, gaining practical exposure to cybersecurity operations, network security, threat detection, vulnerability assessment, and incident response—supported by hands-on TryHackMe Cyber Security 101 training (September – 27 October 2026) and Cisco Packet Tracer labs completed within the learnership.",
      profileLink: {
        label: "View TryHackMe Profile",
        url: TRYHACKME_PROFILE_URL
      },
      achievements: [
        "Developing practical capability in security monitoring, threat detection, vulnerability management, log analysis, digital forensics, incident response, and risk assessment.",
        "Completed TryHackMe's Cyber Security 101 learning path (September 2026 – 27 October 2026), strengthening offensive and defensive security investigation skills across hands-on rooms.",
        "Configuring, securing, and simulating network environments in Cisco Packet Tracer covering IP addressing, subnetting, VLANs, routing, and network protocols.",
        "Practising network reconnaissance, scanning, and packet/traffic analysis using Nmap, Wireshark, and tcpdump.",
        "Testing web application security, vulnerability identification, and exploitation concepts using Burp Suite, Gobuster, SQLMap, and Metasploit.",
        "Practising Windows and Linux administration, command-line operations, cryptography, password security (John the Ripper, Hydra), and malware triage (CyberChef, CAPA, REMnux, FlareVM).",
        "Building awareness of information security governance, cybersecurity frameworks, compliance, and industry best practices."
      ],
      tools: [
        "Cisco Packet Tracer",
        "TCP/IP & VLANs",
        "Subnetting & Routing",
        "Nmap",
        "Wireshark",
        "tcpdump",
        "Metasploit",
        "Burp Suite",
        "Gobuster",
        "SQLMap",
        "John the Ripper",
        "Hydra",
        "CyberChef",
        "CAPA",
        "REMnux & FlareVM",
        "Windows & Linux"
      ]
    },
    {
      title: "Data Indexer",
      company: "Department of Home Affairs",
      location: "Silverton, Pretoria",
      duration: "January 2024 – June 2025",
      type: "Contract",
      summary:
        "Responsible for capturing, indexing, and safeguarding citizen records within departmental data systems while enforcing strict confidentiality and information security standards.",
      achievements: [
        "Captured, indexed, and managed information accurately using organisational data systems.",
        "Verified information and maintained data accuracy, consistency, and integrity.",
        "Handled sensitive information responsibly, following confidentiality requirements and established procedures.",
        "Maintained accurate records and supported efficient information retrieval and processing.",
        "Applied attention to detail and problem-solving skills when identifying and correcting data inconsistencies.",
        "Developed an understanding of information security principles, particularly confidentiality, integrity, and availability (CIA triad).",
        "Followed organizational procedures to support reliable data management and protect sensitive information."
      ],
      tools: [
        "Organizational Data Systems",
        "CIA Triad Principles",
        "Data Integrity Verification",
        "Confidential Records Management"
      ]
    }
  ];

  return (
    <section id="experience" className="py-16 md:py-20 bg-white border-b border-slate-200 scroll-mt-14">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 block mb-2">
            Work &amp; Practical Training
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900 tracking-tight mb-2.5">
            Experience
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm leading-relaxed">
            Cybersecurity Analyst learnership experience, TryHackMe and Cisco networking labs, and enterprise data indexing under CIA triad principles.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="bg-white border border-slate-200/90 rounded-xl shadow-xs overflow-hidden hover:border-slate-300 transition-colors">
              <CardHeader className="p-6 pb-4 border-b border-slate-100">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-teal-50 border border-teal-200/60 flex items-center justify-center text-teal-700 flex-shrink-0">
                        {index === 0 ? <Shield className="w-4 h-4" /> : <Briefcase className="w-4 h-4" />}
                      </div>
                      <CardTitle className="text-base md:text-lg font-bold text-navy-900">
                        {exp.title}
                      </CardTitle>
                    </div>
                    <p className="text-sm font-semibold text-slate-700 pl-10.5">{exp.company}</p>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="font-semibold text-teal-700">{exp.type}</span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {exp.duration}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-6 space-y-5">
                <div className="space-y-2.5">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {exp.summary}
                  </p>
                  {exp.profileLink && (
                    <div>
                      <a
                        href={exp.profileLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-navy-900 hover:underline transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{exp.profileLink.label}</span>
                      </a>
                    </div>
                  )}
                </div>
                
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Key Responsibilities &amp; Practical Training:
                  </h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="text-xs md:text-sm text-slate-700 flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-teal-600 mt-0.5 flex-shrink-0" />
                        <span className="leading-relaxed">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {exp.tools && (
                  <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                    <span className="font-semibold text-navy-900 mr-1.5 inline-flex items-center gap-1">
                      <Terminal className="w-3.5 h-3.5 text-teal-600" />
                      Tools &amp; Skills:
                    </span>
                    <span>{exp.tools.join(' · ')}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}