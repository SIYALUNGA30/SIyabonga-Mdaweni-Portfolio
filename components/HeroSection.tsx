import React from 'react';
import { Button } from "./ui/Button";
import { Github, Linkedin, Mail, MapPin, Phone, Download, Shield } from "./icons/LucideIcons";
import { downloadResume, resumeConfig } from "../config/ResumeConfig";

export function HeroSection() {
  const navigateToProjects = () => {
    window.location.hash = 'projects';
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    downloadResume();
  };

  const coreSecurityTools = [
    "Nmap",
    "Wireshark",
    "tcpdump",
    "Cisco Packet Tracer",
    "Burp Suite",
    "Metasploit",
    "Linux CLI"
  ];

  return (
    <section id="hero" className="relative bg-gradient-to-b from-slate-50 to-white pt-4 pb-12 md:pt-6 md:pb-16 border-b border-slate-200">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Focused on Cybersecurity & IT Support */}
          <div className="lg:col-span-7 space-y-5 animate-fadeIn">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
                <Shield className="w-3.5 h-3.5 text-teal-700" />
                <span>Cybersecurity &amp; IT Support Specialist · CompTIA Network+</span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900 tracking-tight leading-tight">
                Siyabonga Mdaweni
              </h1>
              
              <p className="text-base sm:text-lg font-semibold text-slate-700 leading-snug">
                Defending Networks, Troubleshooting Systems &amp; Assessing Security Vulnerabilities
              </p>
            </div>
            
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              CompTIA Network+ certified Cybersecurity and IT Support specialist with practical experience in network vulnerability scanning (Nmap, Zenmap), packet traffic analysis (Wireshark, tcpdump), web security (Burp Suite), network simulation (Cisco Packet Tracer), and enterprise data indexing under strict CIA triad principles.
            </p>

            {/* Core Security Toolkit Strip */}
            <div className="pt-1 text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-navy-900 mr-1.5">Core Security &amp; Network Toolkit:</span>
              <span>{coreSecurityTools.join(' · ')}</span>
            </div>

            {/* Direct Contact Metadata */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-teal-700" />
                <span>Johannesburg, South Africa</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-teal-700" />
                <a href="tel:0632472174" className="hover:text-navy-900 transition-colors font-medium">063 247 2174</a>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-teal-700" />
                <a href="mailto:lungasiyabonga32@gmail.com" className="hover:text-navy-900 transition-colors font-medium">lungasiyabonga32@gmail.com</a>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button 
                size="lg" 
                onClick={navigateToProjects}
                className="bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs sm:text-sm px-6 transition-colors"
              >
                View Cybersecurity Projects
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                onClick={handleDownload}
                className="border-slate-300 text-navy-900 hover:bg-white hover:border-slate-400 font-medium text-xs sm:text-sm px-6 bg-white transition-colors"
              >
                <Download className="mr-2 w-4 h-4 text-teal-700" />
                {resumeConfig.buttonText}
              </Button>
            </div>

            {/* Professional Profiles */}
            <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs text-slate-600">
              <a 
                href="https://linkedin.com/in/siyabonga-mdaweni-25a0b71ab" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-navy-900 hover:underline transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-teal-700" />
                <span>LinkedIn Profile</span>
              </a>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <a 
                href="https://github.com/SIYALUNGA30" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-navy-900 hover:underline transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-teal-700" />
                <span>GitHub Repositories</span>
              </a>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <a 
                href="https://tryhackme.com/p/lungasiyabonga32?utm_campaign=social_share&utm_medium=social&utm_content=profile&cardVersion=58d6f121606c&utm_source=copy&share_date=2026-12-16&sharerId=6a10796fa1c7b0612824ad82" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-navy-900 hover:underline transition-colors"
              >
                <Shield className="w-3.5 h-3.5 text-teal-700" />
                <span>TryHackMe Profile</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Professional Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[330px] bg-white rounded-xl border border-slate-200 p-2.5 shadow-sm">
              <div className="aspect-[4/5] w-full rounded-lg overflow-hidden bg-slate-100">
                <img 
                  src="https://image2url.com/images/1764575666412-7cbc0544-83f2-4143-8743-23cc08418914.png" 
                  alt="Siyabonga Mdaweni - Cybersecurity and IT Support Specialist"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}