
import React from 'react';
import { GeneratedResume } from '../types';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

interface ResumePreviewProps {
  data: GeneratedResume;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data }) => {
  return (
    <div className="a4-preview p-12 text-sm leading-relaxed text-gray-800 font-serif resume-preview-container">
      {/* Header */}
      <div className="text-center border-b-2 border-gray-800 pb-6 mb-6">
        <h1 className="text-4xl font-bold uppercase tracking-wider text-gray-900 mb-3 font-sans">{data.fullName}</h1>
        <div className="flex flex-wrap justify-center gap-4 text-gray-600 font-sans text-xs">
          {data.contactInfo.email && (
            <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {data.contactInfo.email}</span>
          )}
          {data.contactInfo.phone && (
            <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {data.contactInfo.phone}</span>
          )}
          {data.contactInfo.location && (
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {data.contactInfo.location}</span>
          )}
          {data.contactInfo.linkedin && (
            <span className="flex items-center gap-1"><Linkedin className="w-3 h-3" /> {data.contactInfo.linkedin.replace('https://','')}</span>
          )}
          {data.contactInfo.portfolio && (
            <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {data.contactInfo.portfolio.replace('https://','')}</span>
          )}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-3 pb-1 font-sans text-gray-700">Professional Summary</h2>
          <p className="text-justify">{data.summary}</p>
        </div>
      )}

      {/* Experience */}
      <div className="mb-6">
        <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-3 pb-1 font-sans text-gray-700">Experience</h2>
        <div className="space-y-5">
          {data.experience.map((exp, idx) => (
            <div key={idx}>
              <div className="flex justify-between items-baseline mb-1 font-sans">
                <h3 className="font-bold text-gray-900">{exp.title}</h3>
                <span className="text-xs text-gray-500">{exp.dates}</span>
              </div>
              <div className="font-medium italic text-gray-700 mb-2">{exp.company}</div>
              <ul className="list-disc list-outside ml-4 space-y-1 marker:text-gray-400">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="mb-6">
        <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-3 pb-1 font-sans text-gray-700">Skills</h2>
        <div className="flex flex-wrap gap-y-1 gap-x-3">
            {data.skills.map((skill, idx) => (
                <span key={idx} className="bg-gray-100 px-2 py-1 rounded text-xs font-medium text-gray-700">{skill}</span>
            ))}
        </div>
      </div>

      {/* Education */}
      <div className="mb-6">
        <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-3 pb-1 font-sans text-gray-700">Education</h2>
        <div className="space-y-3">
          {data.education.map((edu, idx) => (
            <div key={idx} className="flex justify-between items-start">
                <div>
                    <div className="font-bold text-gray-900">{edu.school}</div>
                    <div className="italic text-gray-700">{edu.degree}</div>
                </div>
                <div className="text-xs text-gray-500 font-sans">{edu.year}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Projects (Optional) */}
      {data.projects && data.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-3 pb-1 font-sans text-gray-700">Key Projects</h2>
          <div className="space-y-3">
            {data.projects.map((proj, idx) => (
              <div key={idx}>
                <div className="font-bold text-gray-900 mb-1">{proj.name}</div>
                <p className="text-sm">{proj.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
