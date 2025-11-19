
import React, { useState } from 'react';
import { Profile, ExperienceItem, EducationItem, ProjectItem } from '../types';
import { Plus, Trash2, Save, Briefcase, GraduationCap, User, Code, FolderGit2, Linkedin, Globe, Mail, Phone, MapPin, X } from 'lucide-react';

interface ProfileFormProps {
  profile: Profile;
  onSave: (p: Profile) => void;
}

const initialExperience: ExperienceItem = {
  id: '', title: '', company: '', startDate: '', endDate: '', current: false, description: ''
};
const initialEducation: EducationItem = {
  id: '', degree: '', school: '', year: ''
};
const initialProject: ProjectItem = {
  id: '', name: '', description: ''
};

export const ProfileForm: React.FC<ProfileFormProps> = ({ profile, onSave }) => {
  const [formData, setFormData] = useState<Profile>(profile);
  const [activeSection, setActiveSection] = useState<'basics' | 'experience' | 'education' | 'projects' | 'skills'>('basics');
  const [newSkill, setNewSkill] = useState('');

  const handleContactChange = (field: keyof Profile, value: string) => {
      setFormData(prev => ({ ...prev, [field]: value }));
  }

  const addExperience = () => {
    setFormData(prev => ({
      ...prev,
      experience: [...prev.experience, { ...initialExperience, id: Date.now().toString() }]
    }));
  };

  const removeExperience = (id: string) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.filter(e => e.id !== id)
    }));
  };

  const updateExperience = (id: string, field: keyof ExperienceItem, value: any) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.map(e => e.id === id ? { ...e, [field]: value } : e)
    }));
  };

  const addEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [...prev.education, { ...initialEducation, id: Date.now().toString() }]
    }));
  };

  const removeEducation = (id: string) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.filter(e => e.id !== id)
    }));
  };

  const updateEducation = (id: string, field: keyof EducationItem, value: any) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.map(e => e.id === id ? { ...e, [field]: value } : e)
    }));
  };
  
  const addProject = () => {
    setFormData(prev => ({
      ...prev,
      projects: [...prev.projects, { ...initialProject, id: Date.now().toString() }]
    }));
  };

  const removeProject = (id: string) => {
    setFormData(prev => ({
      ...prev,
      projects: prev.projects.filter(e => e.id !== id)
    }));
  };

  const updateProject = (id: string, field: keyof ProjectItem, value: any) => {
    setFormData(prev => ({
      ...prev,
      projects: prev.projects.map(e => e.id === id ? { ...e, [field]: value } : e)
    }));
  };

  const addSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData(prev => ({ ...prev, skills: [...prev.skills, newSkill.trim()] }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setFormData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));
  };

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[calc(100vh-100px)]">
      <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center shrink-0">
        <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <User className="w-5 h-5 text-indigo-600" />
          Master Profile Asset Store
        </h2>
        <button
          onClick={() => onSave(formData)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-sm"
        >
          <Save className="w-4 h-4" />
          Save Assets
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Section Navigation */}
        <div className="w-48 bg-slate-50 border-r border-slate-200 flex flex-col p-2 gap-1 shrink-0">
          <button
            onClick={() => setActiveSection('basics')}
            className={`text-left px-4 py-3 rounded-md text-sm font-medium transition-colors flex items-center gap-3 ${
              activeSection === 'basics' ? 'bg-white shadow-sm text-indigo-700 ring-1 ring-slate-200' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <User className="w-4 h-4" /> Basics
          </button>
          <button
            onClick={() => setActiveSection('experience')}
            className={`text-left px-4 py-3 rounded-md text-sm font-medium transition-colors flex items-center gap-3 ${
              activeSection === 'experience' ? 'bg-white shadow-sm text-indigo-700 ring-1 ring-slate-200' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Briefcase className="w-4 h-4" /> Experience
          </button>
          <button
            onClick={() => setActiveSection('education')}
            className={`text-left px-4 py-3 rounded-md text-sm font-medium transition-colors flex items-center gap-3 ${
              activeSection === 'education' ? 'bg-white shadow-sm text-indigo-700 ring-1 ring-slate-200' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <GraduationCap className="w-4 h-4" /> Education
          </button>
          <button
            onClick={() => setActiveSection('skills')}
            className={`text-left px-4 py-3 rounded-md text-sm font-medium transition-colors flex items-center gap-3 ${
              activeSection === 'skills' ? 'bg-white shadow-sm text-indigo-700 ring-1 ring-slate-200' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Code className="w-4 h-4" /> Skills
          </button>
          <button
            onClick={() => setActiveSection('projects')}
            className={`text-left px-4 py-3 rounded-md text-sm font-medium transition-colors flex items-center gap-3 ${
              activeSection === 'projects' ? 'bg-white shadow-sm text-indigo-700 ring-1 ring-slate-200' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <FolderGit2 className="w-4 h-4" /> Projects
          </button>
        </div>

        {/* Form Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-white">
          {activeSection === 'basics' && (
            <div className="space-y-6 max-w-2xl animate-in fade-in duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    value={formData.fullName}
                    onChange={(e) => handleContactChange('fullName', e.target.value)}
                    placeholder="e.g. Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-3.5 text-slate-400" />
                    <input
                      type="email"
                      className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                      value={formData.email}
                      onChange={(e) => handleContactChange('email', e.target.value)}
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-3.5 text-slate-400" />
                    <input
                      type="tel"
                      className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                      value={formData.phone}
                      onChange={(e) => handleContactChange('phone', e.target.value)}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Location</label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-3 top-3.5 text-slate-400" />
                    <input
                      type="text"
                      className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                      value={formData.location}
                      onChange={(e) => handleContactChange('location', e.target.value)}
                      placeholder="New York, NY"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">LinkedIn URL</label>
                  <div className="relative">
                    <Linkedin className="w-4 h-4 absolute left-3 top-3.5 text-slate-400" />
                    <input
                      type="text"
                      className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                      value={formData.linkedin}
                      onChange={(e) => handleContactChange('linkedin', e.target.value)}
                      placeholder="linkedin.com/in/janedoe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Portfolio URL</label>
                  <div className="relative">
                    <Globe className="w-4 h-4 absolute left-3 top-3.5 text-slate-400" />
                    <input
                      type="text"
                      className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                      value={formData.portfolio}
                      onChange={(e) => handleContactChange('portfolio', e.target.value)}
                      placeholder="janedoe.com"
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Professional Summary</label>
                <textarea
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all h-32"
                  value={formData.summary}
                  onChange={(e) => handleContactChange('summary', e.target.value)}
                  placeholder="A brief overview of your career highlights and goals..."
                />
              </div>
            </div>
          )}

          {activeSection === 'experience' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <button onClick={addExperience} className="flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
                <Plus className="w-4 h-4" /> Add Experience
              </button>
              <div className="space-y-4">
                {formData.experience.map((exp, index) => (
                  <div key={exp.id} className="border border-slate-200 rounded-xl p-6 bg-slate-50 relative group">
                    <button 
                        onClick={() => removeExperience(exp.id)}
                        className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors p-1"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <input 
                            placeholder="Job Title"
                            className="bg-white border border-slate-300 rounded-lg px-3 py-2"
                            value={exp.title}
                            onChange={e => updateExperience(exp.id, 'title', e.target.value)}
                        />
                        <input 
                            placeholder="Company"
                            className="bg-white border border-slate-300 rounded-lg px-3 py-2"
                            value={exp.company}
                            onChange={e => updateExperience(exp.id, 'company', e.target.value)}
                        />
                        <input 
                            placeholder="Start Date"
                            className="bg-white border border-slate-300 rounded-lg px-3 py-2"
                            value={exp.startDate}
                            onChange={e => updateExperience(exp.id, 'startDate', e.target.value)}
                        />
                        <div className="flex items-center gap-2">
                           <input 
                                placeholder="End Date"
                                className="bg-white border border-slate-300 rounded-lg px-3 py-2 flex-1"
                                value={exp.endDate}
                                onChange={e => updateExperience(exp.id, 'endDate', e.target.value)}
                                disabled={exp.current}
                            />
                            <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer select-none">
                                <input 
                                    type="checkbox"
                                    checked={exp.current}
                                    onChange={e => updateExperience(exp.id, 'current', e.target.checked)}
                                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                />
                                Current
                            </label>
                        </div>
                    </div>
                    <textarea 
                        placeholder="Description of responsibilities and achievements..."
                        className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 h-24"
                        value={exp.description}
                        onChange={e => updateExperience(exp.id, 'description', e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'education' && (
             <div className="space-y-6 animate-in fade-in duration-300">
                <button onClick={addEducation} className="flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
                    <Plus className="w-4 h-4" /> Add Education
                </button>
                <div className="space-y-4">
                    {formData.education.map(edu => (
                        <div key={edu.id} className="border border-slate-200 rounded-xl p-6 bg-slate-50 relative">
                            <button 
                                onClick={() => removeEducation(edu.id)}
                                className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors p-1"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input 
                                    placeholder="Degree / Major"
                                    className="bg-white border border-slate-300 rounded-lg px-3 py-2"
                                    value={edu.degree}
                                    onChange={e => updateEducation(edu.id, 'degree', e.target.value)}
                                />
                                <input 
                                    placeholder="School / University"
                                    className="bg-white border border-slate-300 rounded-lg px-3 py-2"
                                    value={edu.school}
                                    onChange={e => updateEducation(edu.id, 'school', e.target.value)}
                                />
                                <input 
                                    placeholder="Year"
                                    className="bg-white border border-slate-300 rounded-lg px-3 py-2"
                                    value={edu.year}
                                    onChange={e => updateEducation(edu.id, 'year', e.target.value)}
                                />
                            </div>
                        </div>
                    ))}
                </div>
             </div>
          )}

          {activeSection === 'skills' && (
              <div className="space-y-6 animate-in fade-in duration-300 max-w-2xl">
                  <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                      <h3 className="text-sm font-medium text-indigo-900 mb-2">Quick Add Skills</h3>
                      <form onSubmit={addSkill} className="flex gap-2">
                          <input 
                              value={newSkill}
                              onChange={e => setNewSkill(e.target.value)}
                              placeholder="e.g. React, Python, Project Management"
                              className="flex-1 border border-indigo-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                          />
                          <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-medium">
                              Add
                          </button>
                      </form>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                      {formData.skills.map(skill => (
                          <span key={skill} className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-sm border border-slate-200 group">
                              {skill}
                              <button onClick={() => removeSkill(skill)} className="text-slate-400 hover:text-red-500 transition-colors">
                                  <X className="w-3 h-3" />
                              </button>
                          </span>
                      ))}
                  </div>
                  {formData.skills.length === 0 && (
                      <p className="text-slate-400 italic">No skills added yet. Add your core competencies here.</p>
                  )}
              </div>
          )}

          {activeSection === 'projects' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <button onClick={addProject} className="flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
                    <Plus className="w-4 h-4" /> Add Project
                </button>
                <div className="space-y-4">
                    {formData.projects.map(proj => (
                        <div key={proj.id} className="border border-slate-200 rounded-xl p-6 bg-slate-50 relative">
                            <button 
                                onClick={() => removeProject(proj.id)}
                                className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors p-1"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                            <div className="space-y-4">
                                <input 
                                    placeholder="Project Name"
                                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 font-medium"
                                    value={proj.name}
                                    onChange={e => updateProject(proj.id, 'name', e.target.value)}
                                />
                                <textarea 
                                    placeholder="Description of the project, technologies used, and results..."
                                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 h-24"
                                    value={proj.description}
                                    onChange={e => updateProject(proj.id, 'description', e.target.value)}
                                />
                            </div>
                        </div>
                    ))}
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
