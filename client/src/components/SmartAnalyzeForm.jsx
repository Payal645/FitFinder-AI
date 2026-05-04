import React, { useState } from "react";
import axios from "axios";
import PrepVideos from "./PrepVideos";

// --- Icons ---
const CheckIcon = () => (
  <span className="text-green-500 mr-2">✔</span>
);

const CrossIcon = () => (
  <span className="text-red-500 mr-2">✖</span>
);

const InfoIcon = () => (
  <span className="text-blue-500 mr-2">ℹ</span>
);

const SuggestionItem = ({ suggestion }) => {
  return (
    <div className="flex items-start text-slate-600">
      <InfoIcon />
      <span>{suggestion}</span>
    </div>
  );
};

const SmartAnalyzeForm = () => {
  const [file, setFile] = useState(null);
  const [jdText, setJdText] = useState("");
  const [aiFeedback, setAiFeedback] = useState(null);
  const [skillGapsVideos, setSkillGapsVideos] = useState(null);
  const [achievements, setAchievements] = useState(null);
  const [resumeText, setResumeText] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [showParsed, setShowParsed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) return alert("Upload PDF");
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    if (!userInfo) return alert("Login first");

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jdText", jdText);

    setLoading(true);

    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/resume/analyze`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      setResumeText(data.resumeText);
      setAiFeedback(data.aiFeedback);
      setSkillGapsVideos(data.skillGapsVideos);
      setAchievements(data.achievements);
      setResumeUrl(data.resumeUrl);
    } catch (err) {
      console.error(err);
      alert("Error analyzing resume");
    }

    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />

        <textarea
          placeholder="Paste Job Description here..."
          value={jdText}
          onChange={(e) => setJdText(e.target.value)}
          className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
          rows="6"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      </form>

      {/* NEW ENHANCED RESULT */}
      {aiFeedback && (
        <div className="mt-8 border-t pt-6 space-y-6">
          {/* Overall Score */}
          {aiFeedback.overallScore !== undefined && (
            <div className="mb-6 text-center">
              <h2 className="text-xl font-bold">Overall Score</h2>
              <div className="text-4xl text-blue-600 font-bold">
                {aiFeedback.overallScore}/10
              </div>
            </div>
          )}

          {/* SUMMARY */}
          {aiFeedback.summary && (
            <div className="mb-4">
              <h3 className="font-semibold">Summary</h3>
              <p>{aiFeedback.summary}</p>
            </div>
          )}

          {/* SECTION-WISE ANALYSIS */}
          {aiFeedback.sections && aiFeedback.sections.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-4">Section-wise Analysis</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {aiFeedback.sections.map((section, i) => (
                  <div key={i} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
                    <h4 className="font-bold text-slate-800">{section.name}</h4>
                    <div className="text-2xl font-bold text-blue-600 mb-2">{section.score}/10</div>
                    <div className="text-sm text-slate-600 mb-2">Match: {section.match}%</div>
                    {section.feedback && (
                      <p className="text-sm">{section.feedback}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NEW: Skill Gaps & Videos */}
          {skillGapsVideos && skillGapsVideos.skillGaps && skillGapsVideos.skillGaps.length > 0 && (
            <div>
              <h3 className="font-semibold text-lg mb-4">🎯 Skill Gaps & Prep Videos</h3>
              <p className="text-slate-600 mb-4 italic">{skillGapsVideos.overallGaps}</p>
              <PrepVideos videos={skillGapsVideos.skillGaps.map(g => g.video)} />
            </div>
          )}

          {/* NEW: Achievements */}
          {achievements && achievements.achievements && achievements.achievements.length > 0 && (
            <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-200">
              <h3 className="font-semibold text-lg mb-4 flex items-center">🏆 Suggested Achievements</h3>
              <ul className="space-y-2">
                {achievements.achievements.map((ach, i) => (
                  <li key={i} className="flex items-start bg-white p-3 rounded-lg shadow-sm border">
                    <span className="text-emerald-500 mr-3 mt-0.5 font-bold text-lg">⭐</span>
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* OLD FIELDS */}
          {aiFeedback.pros?.length > 0 && (
            <div className="mb-4">
              <h3 className="font-semibold">Pros</h3>
              <ul>
                {aiFeedback.pros.map((p, i) => (
                  <li key={i} className="flex items-center">
                    <CheckIcon /> {p}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* NEW Resume Toggle */}
          <button
            onClick={() => setShowParsed(!showParsed)}
            className="mt-4 text-blue-600 font-semibold hover:underline"
          >
            {showParsed ? "Hide Resume Preview" : "Show Resume Preview"}
          </button>
        </div>
      )}

      {/* RESUME VIEW */}
      {showParsed && (
        <div className="mt-6">
          {resumeUrl ? (
            <iframe
              src={resumeUrl}
              title="Resume"
              className="w-full h-[500px]"
            />
          ) : (
            <pre>{resumeText}</pre>
          )}
        </div>
      )}
    </div>
  );
};

export default SmartAnalyzeForm;