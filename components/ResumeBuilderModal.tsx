import React, { useState, useEffect, useRef } from 'react';
import { ResumeData, ResumeExperience, ResumeEducation } from '../types';
import CrossIcon from './icons/CrossIcon';
import TrashIcon from './icons/TrashIcon';

// Declare jspdf and html2canvas from window since they are loaded via CDN
declare const jspdf: any;
declare const html2canvas: any;

const initialResumeData: ResumeData = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  linkedIn: '',
  summary: '',
  skills: [],
  experiences: [],
  educations: [],
};

const ResumeBuilderModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [isLoadingPdf, setIsLoadingPdf] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('resumeData');
    if (savedData) {
      setResumeData(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
  }, [resumeData]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setResumeData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const skills = e.target.value.split(',').map(skill => skill.trim());
    setResumeData(prev => ({...prev, skills }));
  };

  // Fix: Correctly handle dynamic updates for different sections (experiences, educations)
  // The original generic function had a flaw where `keyof T` for a union type `T`
  // resulted in an intersection of keys, causing type errors at call sites.
  // This new implementation uses a wider type for `field` and a type-safe `if/else`
  // block to handle updates for each section correctly.
  const handleDynamicChange = (
    section: 'experiences' | 'educations',
    index: number,
    field: keyof ResumeExperience | keyof ResumeEducation,
    value: string
  ) => {
    setResumeData(prev => {
      if (section === 'experiences') {
        const newSection = [...prev.experiences];
        newSection[index] = {
          ...newSection[index],
          [field as keyof ResumeExperience]: value,
        };
        return { ...prev, experiences: newSection };
      } else {
        const newSection = [...prev.educations];
        newSection[index] = {
          ...newSection[index],
          [field as keyof ResumeEducation]: value,
        };
        return { ...prev, educations: newSection };
      }
    });
  };

  const addSectionItem = (section: 'experiences' | 'educations') => {
    setResumeData(prev => {
      const newItem = section === 'experiences'
        ? { id: `exp-${Date.now()}`, jobTitle: '', company: '', location: '', startDate: '', endDate: '', description: '' }
        : { id: `edu-${Date.now()}`, school: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '' };
      return { ...prev, [section]: [...prev[section], newItem] };
    });
  };

  const removeSectionItem = (section: 'experiences' | 'educations', index: number) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index),
    }));
  };

  const handleDownloadPdf = async () => {
    if (!previewRef.current) return;
    setIsLoadingPdf(true);
    try {
      const { jsPDF } = jspdf;
      const canvas = await html2canvas(previewRef.current, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height],
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`${resumeData.fullName.replace(/\s/g, '_') || 'resume'}.pdf`);
    } catch (error) {
      console.error("Failed to generate PDF", error);
      alert("Sorry, there was an error generating the PDF.");
    } finally {
        setIsLoadingPdf(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full h-full max-w-7xl max-h-[95vh] rounded-lg shadow-2xl flex flex-col relative overflow-hidden">
        <header className="flex justify-between items-center p-4 border-b">
          <h2 className="text-2xl font-bold">Resume Builder</h2>
          <div className="flex items-center gap-4">
            <button
                onClick={handleDownloadPdf}
                disabled={isLoadingPdf}
                className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors duration-300 disabled:bg-gray-400"
            >
                {isLoadingPdf ? 'Generating...' : 'Download as PDF'}
            </button>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
                <CrossIcon className="w-6 h-6" />
            </button>
          </div>
        </header>
        <div className="flex-grow flex overflow-hidden">
          {/* Form Section */}
          <div className="w-1/2 p-6 overflow-y-auto space-y-6">
            <h3 className="text-lg font-semibold border-b pb-2">Personal Details</h3>
            <div className="grid grid-cols-2 gap-4">
                <input type="text" name="fullName" placeholder="Full Name" value={resumeData.fullName} onChange={handleInputChange} className="p-2 border rounded"/>
                <input type="email" name="email" placeholder="Email Address" value={resumeData.email} onChange={handleInputChange} className="p-2 border rounded"/>
                <input type="tel" name="phone" placeholder="Phone Number" value={resumeData.phone} onChange={handleInputChange} className="p-2 border rounded"/>
                <input type="text" name="location" placeholder="Location (e.g., Mumbai, India)" value={resumeData.location} onChange={handleInputChange} className="p-2 border rounded"/>
                <input type="url" name="linkedIn" placeholder="LinkedIn Profile URL" value={resumeData.linkedIn} onChange={handleInputChange} className="p-2 border rounded col-span-2"/>
            </div>

            <h3 className="text-lg font-semibold border-b pb-2 pt-4">Summary</h3>
            <textarea name="summary" placeholder="A brief professional summary..." value={resumeData.summary} onChange={handleInputChange} className="w-full p-2 border rounded h-24"/>

            <h3 className="text-lg font-semibold border-b pb-2 pt-4">Skills</h3>
            <input type="text" placeholder="e.g., React, Node.js, Python (comma-separated)" value={resumeData.skills.join(', ')} onChange={handleSkillsChange} className="w-full p-2 border rounded"/>
            
            <h3 className="text-lg font-semibold border-b pb-2 pt-4">Work Experience</h3>
            {resumeData.experiences.map((exp, index) => (
                <div key={exp.id} className="p-4 border rounded relative space-y-2 bg-gray-50">
                    <input type="text" placeholder="Job Title" value={exp.jobTitle} onChange={e => handleDynamicChange('experiences', index, 'jobTitle', e.target.value)} className="w-full p-2 border rounded"/>
                    <div className="grid grid-cols-2 gap-2">
                        <input type="text" placeholder="Company" value={exp.company} onChange={e => handleDynamicChange('experiences', index, 'company', e.target.value)} className="p-2 border rounded"/>
                        <input type="text" placeholder="Location" value={exp.location} onChange={e => handleDynamicChange('experiences', index, 'location', e.target.value)} className="p-2 border rounded"/>
                        <input type="text" placeholder="Start Date (e.g., Jan 2020)" value={exp.startDate} onChange={e => handleDynamicChange('experiences', index, 'startDate', e.target.value)} className="p-2 border rounded"/>
                        <input type="text" placeholder="End Date (e.g., Present)" value={exp.endDate} onChange={e => handleDynamicChange('experiences', index, 'endDate', e.target.value)} className="p-2 border rounded"/>
                    </div>
                    <textarea placeholder="Description of responsibilities..." value={exp.description} onChange={e => handleDynamicChange('experiences', index, 'description', e.target.value)} className="w-full p-2 border rounded h-20"/>
                    <button onClick={() => removeSectionItem('experiences', index)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"><TrashIcon className="w-4 h-4" /></button>
                </div>
            ))}
            <button onClick={() => addSectionItem('experiences')} className="w-full text-purple-600 font-semibold p-2 border-2 border-dashed border-purple-400 rounded hover:bg-purple-50">
                + Add Experience
            </button>

            <h3 className="text-lg font-semibold border-b pb-2 pt-4">Education</h3>
             {resumeData.educations.map((edu, index) => (
                <div key={edu.id} className="p-4 border rounded relative space-y-2 bg-gray-50">
                    <input type="text" placeholder="School or University" value={edu.school} onChange={e => handleDynamicChange('educations', index, 'school', e.target.value)} className="w-full p-2 border rounded"/>
                    <div className="grid grid-cols-2 gap-2">
                         <input type="text" placeholder="Degree (e.g., Bachelor of Science)" value={edu.degree} onChange={e => handleDynamicChange('educations', index, 'degree', e.target.value)} className="p-2 border rounded"/>
                         <input type="text" placeholder="Field of Study (e.g., Computer Science)" value={edu.fieldOfStudy} onChange={e => handleDynamicChange('educations', index, 'fieldOfStudy', e.target.value)} className="p-2 border rounded"/>
                         <input type="text" placeholder="Start Date (e.g., Aug 2016)" value={edu.startDate} onChange={e => handleDynamicChange('educations', index, 'startDate', e.target.value)} className="p-2 border rounded"/>
                         <input type="text" placeholder="End Date (e.g., May 2020)" value={edu.endDate} onChange={e => handleDynamicChange('educations', index, 'endDate', e.target.value)} className="p-2 border rounded"/>
                    </div>
                     <button onClick={() => removeSectionItem('educations', index)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"><TrashIcon className="w-4 h-4" /></button>
                </div>
            ))}
            <button onClick={() => addSectionItem('educations')} className="w-full text-purple-600 font-semibold p-2 border-2 border-dashed border-purple-400 rounded hover:bg-purple-50">
                + Add Education
            </button>
          </div>

          {/* Preview Section */}
          <div className="w-1/2 bg-gray-200 p-6 overflow-y-auto">
            <div ref={previewRef} className="bg-white p-12 shadow-lg mx-auto" style={{ width: '210mm', minHeight: '297mm', fontFamily: 'Arial, sans-serif' }}>
                <h1 className="text-4xl font-bold text-center border-b-2 pb-2">{resumeData.fullName || 'Your Name'}</h1>
                <div className="flex justify-center flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600 py-2">
                    {resumeData.email && <span>{resumeData.email}</span>}
                    {resumeData.phone && <span>{resumeData.phone && <span className="hidden sm:inline">| </span>}{resumeData.phone}</span>}
                    {resumeData.location && <span>{resumeData.location && <span className="hidden sm:inline">| </span>}{resumeData.location}</span>}
                    {resumeData.linkedIn && <span>{resumeData.linkedIn && <span className="hidden sm:inline">| </span>}<a href={resumeData.linkedIn} className="text-blue-600">LinkedIn</a></span>}
                </div>
                
                {resumeData.summary && (
                    <div className="mt-6">
                        <p className="text-sm text-justify">{resumeData.summary}</p>
                    </div>
                )}
                
                {resumeData.skills.length > 0 && resumeData.skills.some(s => s) && (
                     <div className="mt-6">
                        <h2 className="text-xl font-bold border-b pb-1">Skills</h2>
                        <div className="flex flex-wrap gap-2 mt-2">
                           {resumeData.skills.filter(s => s).map(skill => (
                                <span key={skill} className="bg-gray-200 text-sm px-3 py-1 rounded-full">{skill}</span>
                           ))}
                        </div>
                    </div>
                )}

                 {resumeData.experiences.length > 0 && (
                     <div className="mt-6">
                        <h2 className="text-xl font-bold border-b pb-1">Work Experience</h2>
                        {resumeData.experiences.map(exp => (
                            <div key={exp.id} className="mt-3 break-inside-avoid">
                                <div className="flex justify-between items-baseline">
                                    <h3 className="text-lg font-semibold">{exp.jobTitle || 'Job Title'}</h3>
                                    <p className="text-sm text-gray-600 text-right whitespace-nowrap">{exp.startDate}{exp.endDate && ` - ${exp.endDate}`}</p>
                                </div>
                                <div className="flex justify-between items-baseline">
                                    <p className="font-medium italic">{exp.company || 'Company'}</p>
                                    <p className="text-sm text-gray-600">{exp.location}</p>
                                </div>
                                <p className="text-sm mt-1 whitespace-pre-wrap">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                 )}

                 {resumeData.educations.length > 0 && (
                     <div className="mt-6">
                        <h2 className="text-xl font-bold border-b pb-1">Education</h2>
                        {resumeData.educations.map(edu => (
                            <div key={edu.id} className="mt-3 break-inside-avoid">
                                 <div className="flex justify-between items-baseline">
                                    <h3 className="text-lg font-semibold">{edu.school || 'School/University'}</h3>
                                     <p className="text-sm text-gray-600 text-right whitespace-nowrap">{edu.startDate}{edu.endDate && ` - ${edu.endDate}`}</p>
                                </div>
                                <p className="font-medium italic">{edu.degree || 'Degree'}{edu.fieldOfStudy && ` in ${edu.fieldOfStudy}`}</p>
                            </div>
                        ))}
                    </div>
                 )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilderModal;