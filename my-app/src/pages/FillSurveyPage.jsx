import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSurveyById } from "../api/Survey/surveyApi";
import { postAnswer } from "../api/Answer/answerApi";
import { getUserIdFromToken } from "../utils/authUtils"; 

const FillSurveyPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [survey, setSurvey] = useState(null);
  const [answers, setAnswers] = useState({}); 
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchSurvey = async () => {
      try {
        const data = await getSurveyById(id);
        setSurvey(data);
      } catch (error) {
        alert("Failed to load survey");
      } finally {
        setLoading(false);
      }
    };
    fetchSurvey();
  }, [id]);

  const handleInputChange = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const userId = getUserIdFromToken(); 

    if (!userId) {
      alert("User not identified. Please log in again.");
      setSubmitting(false);
      return;
    }

    try {
   
      const promises = survey.questions.map(async (q) => {
        const value = answers[q.id];

        if (q.isRequired && !value) {
           return; 
        }

        if (value) {
          const answerDto = {
            id: 0,
            isAnswered: true, 
            answerValue: value.toString(), 
            questionId: q.id, 
            userId: parseInt(userId) 
          };
          await postAnswer(answerDto);
        }
      });

      await Promise.all(promises); 
      alert("Survey submitted successfully!");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Error submitting answers");
    } finally {
      setSubmitting(false);
    }
  };

  const renderQuestionInput = (q) => {
    const optionsArray = q.options ? q.options.split(',') : [];

    switch (q.typeTag) {
      case 0: // INPUT_TEXT
        return (
          <input
            type="text"
            required={q.isRequired}
            onChange={(e) => handleInputChange(q.id, e.target.value)}
          />
        );
      case 1: // INPUT_NUMBER
        return (
          <input
            type="number"
            required={q.isRequired}
            onChange={(e) => handleInputChange(q.id, e.target.value)}
          />
        );
      case 2: // CHECKBOX
        return (
          <input
            type="checkbox"
            onChange={(e) => handleInputChange(q.id, e.target.checked ? "true" : "false")}
          />
        );
      case 3: // SELECT
        return (
          <select 
            required={q.isRequired}
            onChange={(e) => handleInputChange(q.id, e.target.value)}
            defaultValue=""
          >
            <option value="" disabled>Select an option</option>
            {optionsArray.map((opt, idx) => (
              <option key={idx} value={opt.trim()}>{opt.trim()}</option>
            ))}
          </select>
        );
      case 4: // RADIO
        return (
          <div style={{ display: 'flex', gap: '10px' }}>
            {optionsArray.map((opt, idx) => (
              <label key={idx}>
                <input
                  type="radio"
                  name={`q_${q.id}`}
                  value={opt.trim()}
                  required={q.isRequired}
                  onChange={(e) => handleInputChange(q.id, e.target.value)}
                />
                {opt.trim()}
              </label>
            ))}
          </div>
        );
      default:
        return <p>Unknown question type</p>;
    }
  };

  if (loading) return <div>Loading Survey...</div>;
  if (!survey) return <div>Survey not found</div>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>{survey.subject}</h1>
      <form onSubmit={handleSubmit}>
        {survey.questions && survey.questions.map((q) => (
          <div key={q.id} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #eee', borderRadius: '5px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>
              {q.label} {q.isRequired && <span style={{color:'red'}}>*</span>}
            </label>
            {renderQuestionInput(q)}
          </div>
        ))}
        
        <button type="submit" disabled={submitting} style={{ padding: '10px 20px', fontSize: '16px' }}>
          {submitting ? "Submitting..." : "Submit Survey"}
        </button>
      </form>
    </div>
  );
};

export default FillSurveyPage;