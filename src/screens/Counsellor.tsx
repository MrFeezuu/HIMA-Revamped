import { useState } from 'react';
import type { Screen, Language } from '../types';
import { useTranslation } from '../locales';

interface Props {
  language: Language;
  onNavigate: (s: Screen) => void;
}

interface DemoStudent {
  id: string;
  name: string;
  class: string;
  school: string;
  topStrengths: string[];
  careerInterests: string[];
  request: string | null;
  status: 'pending' | 'resolved';
  avatar: string;
}

const demoStudents: DemoStudent[] = [
  {
    id: '1',
    name: 'Aisha Mohammed',
    class: 'JSS 2',
    school: 'GSS Jalingo',
    topStrengths: ['Problem Solving', 'Creativity'],
    careerInterests: ['Technology', 'Engineering'],
    request: 'Which subjects should I focus on to become a software developer?',
    status: 'pending' as const,
    avatar: '👧',
  },
  {
    id: '2',
    name: 'Ibrahim Adamu',
    class: 'JSS 3',
    school: 'GSS Jalingo',
    topStrengths: ['Empathy', 'Communication'],
    careerInterests: ['Health', 'Social'],
    request: 'How do I prepare for nursing school?',
    status: 'pending' as const,
    avatar: '👦',
  },
  {
    id: '3',
    name: 'Fatima Umar',
    class: 'JSS 1',
    school: 'Model Primary Jalingo',
    topStrengths: ['Curiosity', 'Leadership'],
    careerInterests: ['Science', 'Education'],
    request: 'What careers involve helping animals?',
    status: 'resolved' as const,
    avatar: '👧',
  },
  {
    id: '4',
    name: 'Yusuf Bello',
    class: 'JSS 2',
    school: 'GSS Jalingo',
    topStrengths: ['Organisation', 'Persistence'],
    careerInterests: ['Business', 'Agriculture'],
    request: null,
    status: 'pending' as const,
    avatar: '👦',
  },
  {
    id: '5',
    name: 'Amina Suleiman',
    class: 'JSS 3',
    school: 'GSS Jalingo',
    topStrengths: ['Collaboration', 'Communication'],
    careerInterests: ['Creative Arts', 'Technology'],
    request: 'Can I be both an artist and work in tech?',
    status: 'pending' as const,
    avatar: '👧',
  },
];

export default function Counsellor({ language, onNavigate }: Props) {
  const [selectedStudent, setSelectedStudent] = useState<DemoStudent | null>(null);
  const [noteText, setNoteText] = useState('');
  const [students, setStudents] = useState<DemoStudent[]>(demoStudents);

  const stats = {
    total: students.length,
    assessments: 4,
    requests: students.filter(s => s.request && s.status === 'pending').length,
    followUp: 2,
  };

  const pendingRequests = students.filter(s => s.request && s.status === 'pending');

  const markResolved = (id: string) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: 'resolved' as const } : s));
    if (selectedStudent?.id === id) setSelectedStudent(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 max-w-[430px] mx-auto pb-8">
      {/* Header */}
      <div className="bg-slate-800 px-5 pt-10 pb-5">
        <div className="flex items-center justify-between mb-1">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-white text-xl font-black font-display">HIMA</span>
              <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">COUNSELLOR</span>
            </div>
            <p className="text-slate-400 text-xs">Good morning, Mr. Musa 👋</p>
          </div>
          <button
            onClick={() => onNavigate('landing')}
            className="text-slate-400 text-xs bg-slate-700 px-3 py-1.5 rounded-lg hover:bg-slate-600"
          >
            ← Exit
          </button>
        </div>
      </div>

      <div className="px-4 py-4 flex flex-col gap-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Students', value: stats.total, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Requests', value: stats.requests, color: 'text-orange-600', bg: 'bg-orange-50' },
            { label: 'Assessments', value: stats.assessments, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Follow-up', value: stats.followUp, color: 'text-violet-600', bg: 'bg-violet-50' },
          ].map((stat, i) => (
            <div key={i} className={`${stat.bg} rounded-2xl p-4`}>
              <p className={`text-3xl font-black font-display ${stat.color}`}>{stat.value}</p>
              <p className="text-slate-600 text-xs font-semibold mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Follow-up queue */}
        {pendingRequests.length > 0 && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-orange-100">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-slate-800 font-display">⏳ Follow-up Queue</h2>
              <span className="text-xs text-orange-600 font-semibold bg-orange-50 px-2 py-0.5 rounded-full">{pendingRequests.length}</span>
            </div>
            <div className="flex flex-col gap-2">
              {pendingRequests.slice(0, 3).map(student => (
                <button
                  key={student.id}
                  onClick={() => setSelectedStudent(student)}
                  className="flex items-start gap-2 text-left p-2.5 rounded-xl bg-orange-50 hover:bg-orange-100 transition-colors"
                >
                  <span className="text-xl flex-shrink-0">{student.avatar}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-800">{student.name} ({student.class})</p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">"{student.request}"</p>
                  </div>
                  <span className="text-orange-400 text-xs flex-shrink-0">→</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* All students */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-3">👥 All Students</h2>
          <div className="flex flex-col gap-2">
            {students.map(student => (
              <button
                key={student.id}
                onClick={() => setSelectedStudent(student)}
                className={`flex items-center gap-3 p-3 rounded-xl text-left transition-all ${selectedStudent?.id === student.id ? 'bg-blue-50 border border-blue-200' : 'bg-slate-50 hover:bg-slate-100'}`}
              >
                <span className="text-2xl flex-shrink-0">{student.avatar}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-800">{student.name}</p>
                  <p className="text-xs text-slate-500">{student.class} • {student.careerInterests.join(', ')}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  {student.request && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${student.status === 'resolved' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-600'}`}>
                      {student.status === 'resolved' ? '✓' : '!'}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Student detail panel */}
        {selectedStudent && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{selectedStudent.avatar}</span>
              <div>
                <h3 className="font-bold text-slate-800 font-display">{selectedStudent.name}</h3>
                <p className="text-xs text-slate-500">{selectedStudent.class} • {selectedStudent.school}</p>
              </div>
              <button onClick={() => setSelectedStudent(null)} className="ml-auto text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <div className="flex flex-col gap-3">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Top Strengths</p>
                <div className="flex gap-2 flex-wrap">
                  {selectedStudent.topStrengths.map(s => (
                    <span key={s} className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">{s}</span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Career Interests</p>
                <div className="flex gap-2 flex-wrap">
                  {selectedStudent.careerInterests.map(s => (
                    <span key={s} className="bg-violet-50 text-violet-700 text-xs font-semibold px-2.5 py-1 rounded-full">{s}</span>
                  ))}
                </div>
              </div>

              {selectedStudent.request && (
                <div className="bg-orange-50 rounded-xl p-3 border border-orange-100">
                  <p className="text-xs font-bold text-orange-700 mb-1">Guidance request:</p>
                  <p className="text-xs text-slate-700">"{selectedStudent.request}"</p>
                </div>
              )}

              {/* Counsellor note */}
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">Add Note</label>
                <textarea
                  value={noteText}
                  onChange={e => setNoteText(e.target.value)}
                  placeholder="Add guidance notes..."
                  rows={2}
                  className="w-full border-2 border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => markResolved(selectedStudent.id)}
                  className="flex-1 bg-green-500 text-white text-xs font-bold py-2.5 rounded-xl hover:bg-green-600 transition-colors"
                >
                  ✓ Mark Resolved
                </button>
                <button className="flex-1 bg-blue-100 text-blue-700 text-xs font-bold py-2.5 rounded-xl hover:bg-blue-200 transition-colors">
                  📅 Schedule Follow-up
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Career trends */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-3">📊 Career Interest Trends</h2>
          {[
            { label: 'Technology', pct: 60, color: 'bg-blue-500' },
            { label: 'Health', pct: 45, color: 'bg-rose-500' },
            { label: 'Engineering', pct: 35, color: 'bg-orange-500' },
            { label: 'Creative Arts', pct: 25, color: 'bg-purple-500' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-3 mb-2">
              <span className="text-xs text-slate-600 w-24 flex-shrink-0">{item.label}</span>
              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
              </div>
              <span className="text-xs font-bold text-slate-500 w-8 text-right">{item.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
