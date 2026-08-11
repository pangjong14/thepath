import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { InstituteCard } from '../components/common/InstituteCard';
import { RecommendationQuiz, RecommendationResult } from '../types';
import { Sparkles, ArrowRight, RotateCcw, CheckCircle2, Award, Building2, MapPin, DollarSign, Home, BookOpen, GraduationCap } from 'lucide-react';
import { NAGALAND_DISTRICTS } from '../data/mockData';

export const RecommendationPage: React.FC = () => {
  const { institutes, navigateTo } = useApp();

  const [step, setStep] = useState(1);
  const [quizData, setQuizData] = useState<RecommendationQuiz>({
    course: 'BCA (Computer Applications)',
    preferredDistrict: 'All Nagaland',
    outsideDistrictOk: 'Yes',
    maxBudget: 100000,
    govtPrivate: 'Any',
    hostelRequired: false,
    studyMode: 'Offline',
    academicQualification: '12th Pass (HSSLC)',
    academicPercentage: 75
  });

  const [results, setResults] = useState<RecommendationResult[] | null>(null);

  const calculateRecommendations = () => {
    const calculated: RecommendationResult[] = institutes.map(inst => {
      let score = 40; // Base score
      const reasons: string[] = [];

      // 1. Nagaland Domicile check
      if (inst.state === 'Nagaland') {
        score += 10;
      }

      // 2. Course / Field Interest Match
      const searchCourse = quizData.course.toLowerCase();
      const courseMatchInPopular = (inst.popularCourses || []).some(c => 
        c && (c.toLowerCase().includes(searchCourse) || searchCourse.includes(c.toLowerCase()))
      );
      const courseMatchInList = (inst.coursesList || []).some(c => 
        c && c.name && (c.name.toLowerCase().includes(searchCourse) || searchCourse.includes(c.name.toLowerCase()))
      );

      if (courseMatchInList || courseMatchInPopular) {
        score += 25;
        reasons.push(`Offers exact/relevant program: "${quizData.course}"`);
      } else if (searchCourse.includes('any')) {
        score += 15;
        reasons.push('Broad academic offerings matching general interest');
      }

      // 3. District & Location Match
      const isDistrictMatch = quizData.preferredDistrict === 'All Nagaland' || 
        inst.district?.toLowerCase() === quizData.preferredDistrict.toLowerCase() ||
        (inst.location && inst.location.toLowerCase().includes(quizData.preferredDistrict.toLowerCase()));

      if (isDistrictMatch) {
        score += 15;
        reasons.push(`Located in preferred district: ${inst.district || inst.location}`);
      } else if (quizData.outsideDistrictOk === 'Yes') {
        score += 8;
        reasons.push(`Accessible option in ${inst.district || inst.city} (Open to relocating)`);
      }

      // 4. Budget Match
      if (inst.minFees <= quizData.maxBudget) {
        score += 12;
        reasons.push(`Fits annual budget (~₹${(inst.minFees / 1000).toFixed(0)}k - ₹${(inst.maxFees / 1000).toFixed(0)}k/year)`);
      }

      // 5. Government / Private Preference
      if (quizData.govtPrivate === 'Any') {
        score += 5;
      } else if (inst.type && inst.type.toLowerCase().includes(quizData.govtPrivate.toLowerCase())) {
        score += 10;
        reasons.push(`Matches institution structure (${inst.type})`);
      }

      // 6. Hostel Requirement
      if (quizData.hostelRequired) {
        if (inst.hostelAvailable) {
          score += 10;
          reasons.push('Has on-campus residential hostel facilities');
        } else {
          score -= 10;
        }
      } else {
        score += 5;
      }

      // 7. Study Mode
      if (quizData.studyMode === 'Any' || inst.studyMode === quizData.studyMode) {
        score += 5;
        reasons.push(`Supports ${inst.studyMode} learning mode`);
      }

      // Cap at 98%
      const finalScore = Math.min(Math.round(score), 98);

      return {
        institute: inst,
        score: finalScore,
        matchReasons: reasons.length > 0 ? reasons : ['General academic compatibility in Nagaland']
      };
    })
    .filter(res => res.score >= 50)
    .sort((a, b) => b.score - a.score);

    setResults(calculated);
  };

  const handleNext = () => {
    if (step < 8) {
      setStep(step + 1);
    } else {
      calculateRecommendations();
    }
  };

  const handleReset = () => {
    setStep(1);
    setResults(null);
  };

  const courseOptions = [
    'B.A. (Bachelor of Arts)',
    'B.Sc (Bachelor of Science)',
    'B.Com (Bachelor of Commerce)',
    'BCA (Computer Applications)',
    'BBA (Business Administration)',
    'B.Tech (Engineering)',
    'B.Ed (Teacher Education)',
    'M.A. (Master of Arts)',
    'M.Sc (Master of Science)',
    'M.Com (Master of Commerce)',
    'MCA (Master of Computer Applications)',
    'MBA (Master of Business Administration)',
    'LL.B (Law)',
    'Nursing / B.Sc Nursing',
    'Agriculture & Forestry',
    'Vocational & Skill Trades',
    'NPSC / Competitive Exam Coaching'
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
          <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
          <span>Find My Institute — AI Recommendation Engine</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-sans tracking-tight">
          Personalized Nagaland <span className="text-[#879A77]">Institute Matcher</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Answer 8 quick questions about your course choice, district, budget, and hostel needs to find top ranked matching Nagaland institutions.
        </p>
      </div>

      {!results ? (
        /* QUESTIONNAIRE WIZARD */
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-10 max-w-2xl mx-auto space-y-8">
          
          {/* Progress Indicator Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-600">
              <span>Step {step} of 8</span>
              <span className="text-[#879A77] font-sans">{Math.round((step / 8) * 100)}% Completed</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#879A77] transition-all duration-300 rounded-full"
                style={{ width: `${(step / 8) * 100}%` }}
              />
            </div>
          </div>

          {/* Question 1: Course */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center gap-2 text-[#879A77]">
                <BookOpen className="w-5 h-5" />
                <h3 className="text-base font-bold text-slate-900 font-sans">
                  1. What course or field of study do you want to pursue?
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-80 overflow-y-auto pr-1">
                {courseOptions.map(option => (
                  <button
                    key={option}
                    onClick={() => setQuizData({ ...quizData, course: option })}
                    className={`p-3 rounded-xl border text-xs font-bold text-left transition-all ${
                      quizData.course === option
                        ? 'border-[#879A77] bg-[#E8EDE4] text-[#263129] shadow-xs'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 2: Preferred District */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center gap-2 text-[#879A77]">
                <MapPin className="w-5 h-5" />
                <h3 className="text-base font-bold text-slate-900 font-sans">
                  2. Select your preferred district in Nagaland:
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-72 overflow-y-auto pr-1">
                <button
                  onClick={() => setQuizData({ ...quizData, preferredDistrict: 'All Nagaland' })}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                    quizData.preferredDistrict === 'All Nagaland'
                      ? 'border-[#879A77] bg-[#E8EDE4] text-[#263129]'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  🌟 All Nagaland
                </button>
                {NAGALAND_DISTRICTS.map(dist => (
                  <button
                    key={dist.id}
                    onClick={() => setQuizData({ ...quizData, preferredDistrict: dist.name })}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all text-left ${
                      quizData.preferredDistrict === dist.name
                        ? 'border-[#879A77] bg-[#E8EDE4] text-[#263129]'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {dist.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 3: Willingness to study outside home district */}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center gap-2 text-[#879A77]">
                <Building2 className="w-5 h-5" />
                <h3 className="text-base font-bold text-slate-900 font-sans">
                  3. Are you willing to study outside your home district?
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { label: 'Yes — Open to any top institute across Nagaland', val: 'Yes' as const },
                  { label: 'Prefer Nearby — Prefer home/neighboring districts only', val: 'Prefer Nearby' as const },
                  { label: 'No — Strict location requirement in preferred district', val: 'No' as const }
                ].map(item => (
                  <button
                    key={item.val}
                    onClick={() => setQuizData({ ...quizData, outsideDistrictOk: item.val })}
                    className={`p-4 rounded-xl border text-xs font-bold text-left transition-all ${
                      quizData.outsideDistrictOk === item.val
                        ? 'border-[#879A77] bg-[#E8EDE4] text-[#263129]'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 4: Budget */}
          {step === 4 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center gap-2 text-[#879A77]">
                <DollarSign className="w-5 h-5" />
                <h3 className="text-base font-bold text-slate-900 font-sans">
                  4. What is your approximate annual tuition budget?
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: 'Under ₹25,000 / year (Government / Highly Subsidized)', val: 25000 },
                  { label: '₹25,000 - ₹50,000 / year (Standard Government / Govt-Aided)', val: 50000 },
                  { label: '₹50,000 - ₹1.0 Lakh / year (Standard Private / Autonomous)', val: 100000 },
                  { label: 'Above ₹1.0 Lakh / year (Technical / Skill)', val: 250000 }
                ].map(item => (
                  <button
                    key={item.val}
                    onClick={() => setQuizData({ ...quizData, maxBudget: item.val })}
                    className={`p-3.5 rounded-xl border text-xs font-bold text-left transition-all ${
                      quizData.maxBudget === item.val
                        ? 'border-[#879A77] bg-[#E8EDE4] text-[#263129]'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 5: Govt / Private Preference */}
          {step === 5 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center gap-2 text-[#879A77]">
                <Award className="w-5 h-5" />
                <h3 className="text-base font-bold text-slate-900 font-sans">
                  5. Do you prefer Government or Private institutions?
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { label: 'Government ITI & Institutes', val: 'Government' as const },
                  { label: 'Private Coaching & Training Centres', val: 'Private' as const },
                  { label: 'Any — No specific preference', val: 'Any' as const }
                ].map(item => (
                  <button
                    key={item.val}
                    onClick={() => setQuizData({ ...quizData, govtPrivate: item.val })}
                    className={`p-4 rounded-xl border text-xs font-bold text-center transition-all ${
                      quizData.govtPrivate === item.val
                        ? 'border-[#879A77] bg-[#E8EDE4] text-[#263129]'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 6: Hostel Requirement */}
          {step === 6 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center gap-2 text-[#879A77]">
                <Home className="w-5 h-5" />
                <h3 className="text-base font-bold text-slate-900 font-sans">
                  6. Do you require on-campus hostel accommodation?
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: 'Yes — Residential hostel is essential', val: true },
                  { label: 'No — Day scholar / Private accommodation', val: false }
                ].map(item => (
                  <button
                    key={String(item.val)}
                    onClick={() => setQuizData({ ...quizData, hostelRequired: item.val })}
                    className={`p-4 rounded-xl border text-xs font-bold text-left transition-all ${
                      quizData.hostelRequired === item.val
                        ? 'border-[#879A77] bg-[#E8EDE4] text-[#263129]'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 7: Study Mode */}
          {step === 7 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center gap-2 text-[#879A77]">
                <Building2 className="w-5 h-5" />
                <h3 className="text-base font-bold text-slate-900 font-sans">
                  7. What is your preferred study mode?
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { label: 'Offline Campus Classes', val: 'Offline' as const },
                  { label: 'Hybrid (Regular + Distance)', val: 'Hybrid' as const },
                  { label: 'Online / Remote Learning', val: 'Online' as const }
                ].map(item => (
                  <button
                    key={item.val}
                    onClick={() => setQuizData({ ...quizData, studyMode: item.val })}
                    className={`p-4 rounded-xl border text-xs font-bold text-center transition-all ${
                      quizData.studyMode === item.val
                        ? 'border-[#879A77] bg-[#E8EDE4] text-[#263129]'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 8: Qualification & Score */}
          {step === 8 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center gap-2 text-[#879A77]">
                <GraduationCap className="w-5 h-5" />
                <h3 className="text-base font-bold text-slate-900 font-sans">
                  8. Academic Qualification & Marks Percentage:
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: '12th (HSSLC) - 80%+ Aggregate (High Merit)', pct: 85, qual: '12th Pass' },
                  { label: '12th (HSSLC) - 65% - 80% Aggregate (Good)', pct: 72, qual: '12th Pass' },
                  { label: '12th (HSSLC) - 50% - 65% Aggregate (Standard)', pct: 58, qual: '12th Pass' },
                  { label: 'Graduation / Degree Completed (for PG/B.Ed/LLB)', pct: 60, qual: 'Graduate' }
                ].map(item => (
                  <button
                    key={item.pct}
                    onClick={() => setQuizData({ ...quizData, academicPercentage: item.pct, academicQualification: item.qual })}
                    className={`p-3.5 rounded-xl border text-xs font-bold text-left transition-all ${
                      quizData.academicPercentage === item.pct
                        ? 'border-[#879A77] bg-[#E8EDE4] text-[#263129]'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Controls */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Back
              </button>
            ) : <div />}

            <button
              onClick={handleNext}
              className="px-6 py-2.5 bg-[#879A77] hover:bg-[#344238] text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span>{step === 8 ? 'Calculate Matches' : 'Next Question'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      ) : (
        /* RESULTS DISPLAY */
        <div className="space-y-8 animate-in fade-in duration-200">
          <div className="bg-[#344238] text-white p-6 rounded-3xl shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#879A77] text-white font-bold text-[11px] mb-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>AI Recommendation Engine (Ready for Gemini Integration)</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-sans">
                Top Recommended Nagaland Institutions
              </h2>
              <p className="text-xs text-emerald-100 mt-1">
                Matched for {quizData.course} in {quizData.preferredDistrict} with max fee ~₹{(quizData.maxBudget/1000).toFixed(0)}k/year.
              </p>
            </div>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-white text-[#344238] font-bold text-xs rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Questionnaire</span>
            </button>
          </div>

          <div className="space-y-6">
            {results.slice(0, 6).map((res, idx) => (
              <div
                key={res.institute.id}
                className="bg-white rounded-3xl border border-[#D9DED5] p-6 shadow-xs hover:shadow-md transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-[#879A77] text-white text-xs font-extrabold flex items-center justify-center">
                      #{idx + 1}
                    </span>
                    <span className="text-base font-bold text-[#263129] font-sans">{res.institute.name}</span>
                  </div>

                  <div className="px-3.5 py-1 rounded-full bg-[#E8EDE4] text-[#263129] border border-[#A9B69C] font-extrabold text-xs inline-flex items-center gap-1.5 self-start sm:self-auto">
                    <Award className="w-4 h-4 text-[#879A77]" />
                    <span>{res.score}% Compatibility Score</span>
                  </div>
                </div>

                {/* Match Reasons */}
                <div className="space-y-1.5 bg-[#F7F5EF] p-3.5 rounded-xl border border-[#EDE9DF]">
                  <span className="text-xs font-extrabold text-[#263129] uppercase tracking-wider block">
                    Why this institute is recommended for you:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
                    {res.matchReasons.map((reason, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#879A77] shrink-0" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <InstituteCard institute={res.institute} />
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
