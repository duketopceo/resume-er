
import React, { useState, useEffect, useRef } from 'react';
import { Profile, Application, AppView } from './types';
import { ProfileForm } from './components/ProfileForm';
import { ResumePreview } from './components/ResumePreview';
import { generateTailoredResume, generateCoverLetter } from './services/geminiService';
import { LayoutDashboard, UserCircle, FileText, Briefcase, ChevronRight, Plus, Sparkles, Printer, ArrowLeft, Download, FileType, FileJson } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

// Initial Empty State
const emptyProfile: Profile = {
  fullName: '', email: '', phone: '', location: '', linkedin: '', portfolio: '', summary: '',
  skills: [], experience: [], education: [], projects: []
};

const App = () => {
  const [view, setView] = useState<AppView>(AppView.DASHBOARD);
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Persistence
  useEffect(() => {
    const savedProfile = localStorage.getItem('resumate_profile');
    if (savedProfile) setProfile(JSON.parse(savedProfile));

    const savedApps = localStorage.getItem('resumate_apps');
    if (savedApps) setApplications(JSON.parse(savedApps));
  }, []);

  const saveProfile = (newProfile: Profile) => {
    setProfile(newProfile);
    localStorage.setItem('resumate_profile', JSON.stringify(newProfile));
  };

  const saveApplications = (newApps: Application[]) => {
    setApplications(newApps);
    localStorage.setItem('resumate_apps', JSON.stringify(newApps));
  };

  // New Application Form State
  const [newJobData, setNewJobData] = useState({ title: '', company: '', description: '' });

  const handleCreateApplication = async () => {
    if (!newJobData.title || !newJobData.description) return;
    setLoading(true);
    
    const newAppId = Date.now().toString();
    const newApp: Application = {
      id: newAppId,
      jobTitle: newJobData.title,
      company: newJobData.company,
      jobDescription: newJobData.description,
      createdAt: Date.now(),
      generatedResume: null,
      generatedCoverLetter: null
    };

    try {
      // 1. Generate Resume
      const resume = await generateTailoredResume(profile, newJobData.description);
      newApp.generatedResume = resume;

      // 2. Generate Cover Letter (Parallel or sequential)
      const coverLetter = await generateCoverLetter(
          profile, 
          newJobData.description, 
          newJobData.company, 
          newJobData.title
      );
      newApp.generatedCoverLetter = coverLetter;

      saveApplications([newApp, ...applications]);
      setNewJobData({ title: '', company: '', description: '' });
      setSelectedAppId(newAppId);
      setView(AppView.VIEWER);
    } catch (error) {
      console.error(error);
      alert("Failed to generate assets. Please check your API Key and try again.");
    } finally {
      setLoading(false);
    }
  };

  // Export Handlers
  const handlePrint = (mode: 'resume' | 'cl') => {
    const cls = mode === 'resume' ? 'print-mode-resume' : 'print-mode-cl';
    document.body.classList.add(cls);
    window.print();
    
    // Cleanup class after print dialog closes
    // Using 'onafterprint' is the most robust way, but fallback timeout helps in some edge cases
    const cleanup = () => {
        document.body.classList.remove(cls);
        window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    // Fallback for browsers where print might not block or events miss
    setTimeout(cleanup, 1000);
  };

  const downloadCoverLetterDocx = (content: string, filename: string) => {
      // Simple HTML-to-DOCX wrapper
      const header = `<html xmlns:o='urn:schemas-microsoft-com:office:office' 
                           xmlns:w='urn:schemas-microsoft-com:office:word' 
                           xmlns='http://www.w3.org/TR/REC-html40'>
                           <head><meta charset='utf-8'><title>Cover Letter</title>
                           <style>
                                body { font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 1.5; color: #000000; }
                                p { margin-bottom: 1em; }
                           </style>
                           </head><body>`;
      const footer = "</body></html>";
      
      // Convert markdown to basic HTML (simple replacement for paragraphs) or use the rendered HTML if accessible
      // Since we have the raw string, we'll wrap it. A proper markdown parser is better, but for simple CLs:
      const htmlContent = content.split('\n').map(para => para.trim() ? `<p>${para}</p>` : '').join('');
      
      const sourceHTML = header + htmlContent + footer;
      const source = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(sourceHTML);
      
      const link = document.createElement("a");
      link.href = source;
      link.download = `${filename}.doc`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  const downloadJson = (data: any, filename: string) => {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${filename}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  const selectedApp = applications.find(a => a.id === selectedAppId);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                ResuMate AI
            </h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 app-navigation">
            <button 
                onClick={() => setView(AppView.DASHBOARD)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${view === AppView.DASHBOARD ? 'bg-indigo-600 text-white shadow-lg' : 'hover:bg-slate-800'}`}
            >
                <LayoutDashboard className="w-5 h-5" /> Dashboard
            </button>
            <button 
                onClick={() => setView(AppView.PROFILE)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${view === AppView.PROFILE ? 'bg-indigo-600 text-white shadow-lg' : 'hover:bg-slate-800'}`}
            >
                <UserCircle className="w-5 h-5" /> Master Profile
            </button>
            <div className="pt-4 pb-2 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Recent Jobs</div>
            <div className="space-y-1">
                {applications.slice(0, 5).map(app => (
                    <button 
                        key={app.id}
                        onClick={() => { setSelectedAppId(app.id); setView(AppView.VIEWER); }}
                        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all truncate ${selectedAppId === app.id && view === AppView.VIEWER ? 'bg-slate-800 text-white' : 'hover:bg-slate-800'}`}
                    >
                        <FileText className="w-4 h-4 shrink-0" /> 
                        <span className="truncate">{app.company || app.jobTitle}</span>
                    </button>
                ))}
            </div>
        </nav>

        <div className="p-4 border-t border-slate-800 text-xs text-slate-500">
            &copy; 2025 ResuMate AI
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden flex flex-col relative">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 p-4 flex justify-between items-center shrink-0 shadow-sm z-10 no-print">
            <div className="font-semibold text-slate-700 flex items-center gap-2">
                {view === AppView.VIEWER && (
                    <button onClick={() => setView(AppView.DASHBOARD)} className="mr-2 p-1 hover:bg-slate-100 rounded-full">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                )}
                <span>
                    {view === AppView.DASHBOARD && "Your Applications"}
                    {view === AppView.PROFILE && "Editing Master Profile"}
                    {view === AppView.GENERATOR && "New Application"}
                    {view === AppView.VIEWER && selectedApp ? `${selectedApp.jobTitle} @ ${selectedApp.company}` : ""}
                </span>
            </div>
            
            {view === AppView.VIEWER && selectedApp && (
                <div className="flex items-center gap-2">
                    <div className="relative group">
                        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
                            <Download className="w-4 h-4" /> Export
                        </button>
                        <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-lg shadow-xl border border-slate-200 p-1 hidden group-hover:block z-20">
                            <button 
                                onClick={() => handlePrint('resume')}
                                className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-md flex items-center gap-2"
                            >
                                <Printer className="w-4 h-4" /> Resume (PDF)
                            </button>
                             <button 
                                onClick={() => handlePrint('cl')}
                                className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-md flex items-center gap-2"
                            >
                                <Printer className="w-4 h-4" /> Cover Letter (PDF)
                            </button>
                            <div className="h-px bg-slate-100 my-1"></div>
                            <button 
                                onClick={() => selectedApp.generatedCoverLetter && downloadCoverLetterDocx(selectedApp.generatedCoverLetter, `Cover_Letter_${selectedApp.company}`)}
                                className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-md flex items-center gap-2"
                            >
                                <FileType className="w-4 h-4" /> Cover Letter (DOCX)
                            </button>
                             <button 
                                onClick={() => downloadJson(selectedApp, `Application_${selectedApp.company}`)}
                                className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-md flex items-center gap-2"
                            >
                                <FileJson className="w-4 h-4" /> Export Data (JSON)
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </header>

        <div className="flex-1 overflow-auto p-6 relative viewer-container">
            {view === AppView.PROFILE && (
                <ProfileForm profile={profile} onSave={(p) => { saveProfile(p); alert("Profile Saved!"); }} />
            )}

            {view === AppView.DASHBOARD && (
                <div className="max-w-5xl mx-auto space-y-8">
                    <div className="bg-indigo-600 rounded-2xl p-8 text-white shadow-xl flex justify-between items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-2">Land Your Next Role</h2>
                            <p className="text-indigo-100 max-w-md">Create tailored resumes and cover letters in seconds using your master profile and Gemini AI.</p>
                        </div>
                        <button 
                            onClick={() => setView(AppView.GENERATOR)}
                            className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-md flex items-center gap-2"
                        >
                            <Plus className="w-5 h-5" /> Create New Application
                        </button>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-slate-500" /> Application History
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {applications.length === 0 ? (
                                <div className="col-span-full text-center py-12 border-2 border-dashed border-slate-200 rounded-xl text-slate-400">
                                    No applications yet. Start by creating one!
                                </div>
                            ) : (
                                applications.map(app => (
                                    <div 
                                        key={app.id} 
                                        onClick={() => { setSelectedAppId(app.id); setView(AppView.VIEWER); }}
                                        className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group"
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <div className="font-bold text-slate-800 truncate pr-2">{app.jobTitle}</div>
                                            <span className="text-xs text-slate-400 whitespace-nowrap">{new Date(app.createdAt).toLocaleDateString()}</span>
                                        </div>
                                        <div className="text-sm text-slate-600 mb-4 flex items-center gap-2">
                                            <Briefcase className="w-3 h-3" /> {app.company || "Unknown Company"}
                                        </div>
                                        <div className="flex items-center text-indigo-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                            View Assets <ChevronRight className="w-4 h-4 ml-1" />
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}

            {view === AppView.GENERATOR && (
                 <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-6 border-b border-slate-100">
                        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-indigo-500" /> Generate Application Assets
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">Paste the job description below to generate a tailored resume and cover letter.</p>
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Job Title</label>
                                <input 
                                    className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                                    value={newJobData.title}
                                    onChange={e => setNewJobData({...newJobData, title: e.target.value})}
                                    placeholder="e.g. Senior Frontend Engineer"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                                <input 
                                    className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                                    value={newJobData.company}
                                    onChange={e => setNewJobData({...newJobData, company: e.target.value})}
                                    placeholder="e.g. Google"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Job Description</label>
                            <textarea 
                                className="w-full border border-slate-300 rounded-lg px-3 py-2 h-64 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                                value={newJobData.description}
                                onChange={e => setNewJobData({...newJobData, description: e.target.value})}
                                placeholder="Paste the full job description here..."
                            />
                        </div>
                        <div className="flex justify-end pt-4">
                             <button 
                                onClick={() => setView(AppView.DASHBOARD)}
                                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg mr-2"
                                disabled={loading}
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleCreateApplication}
                                disabled={loading || !newJobData.title || !newJobData.description}
                                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Thinking...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-4 h-4" /> Generate
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                 </div>
            )}

            {view === AppView.VIEWER && selectedApp && (
                <div className="max-w-6xl mx-auto h-full flex flex-col">
                    
                    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 overflow-hidden h-full pb-10">
                        {/* Resume Preview */}
                        <div className="flex flex-col h-full resume-section">
                            <div className="flex justify-between items-center mb-2 px-1 no-print">
                                <h3 className="font-bold text-slate-700">Generated Resume</h3>
                            </div>
                            <div className="flex-1 overflow-y-auto bg-slate-200 rounded-xl p-4 shadow-inner resume-container-scroll">
                                {selectedApp.generatedResume ? (
                                    <ResumePreview data={selectedApp.generatedResume} />
                                ) : (
                                    <div className="h-full flex items-center justify-center text-slate-400">No resume generated</div>
                                )}
                            </div>
                        </div>

                        {/* Cover Letter Preview */}
                        <div className="flex flex-col h-full cover-letter-section">
                            <div className="flex justify-between items-center mb-2 px-1 no-print">
                                <h3 className="font-bold text-slate-700">Cover Letter</h3>
                            </div>
                            <div className="flex-1 overflow-y-auto bg-white rounded-xl border border-slate-200 p-8 shadow-sm prose prose-slate max-w-none text-slate-800">
                                {selectedApp.generatedCoverLetter ? (
                                    <div className="whitespace-pre-wrap font-serif leading-relaxed">
                                        <ReactMarkdown>{selectedApp.generatedCoverLetter}</ReactMarkdown>
                                    </div>
                                ) : (
                                    <div className="h-full flex items-center justify-center text-slate-400">No cover letter generated</div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </main>
    </div>
  );
};

export default App;
