import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createSurvey } from "../api/Survey/surveyApi";
import { getUserIdFromToken } from "../utils/authUtils";

const QUESTION_TYPES = [
  { value: 0, label: "Text Answer (Input Text)" },
  { value: 1, label: "Number Answer (Input Number)" },
  { value: 2, label: "Checkbox (Yes/No)" },
  { value: 3, label: "Dropdown (Select)" },
  { value: 4, label: "Radio Buttons" }
];

const AddSurveyPage = () => {
  const navigate = useNavigate();
  const userId = getUserIdFromToken();

  const [surveyData, setSurveyData] = useState({
    subject: "",
    dateClose: "",
    maxPeople: 100,
  });


  const [questions, setQuestions] = useState([]);

  const [currentQuestion, setCurrentQuestion] = useState({
    label: "",
    typeTag: 0, 
    isRequired: false,
    options: "" 
  });

  const handleSurveyChange = (e) => {
    setSurveyData({ ...surveyData, [e.target.name]: e.target.value });
  };

  const handleQuestionChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCurrentQuestion({
      ...currentQuestion,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const addQuestionToList = () => {
    if (!currentQuestion.label) {
      alert("Please enter a question label");
      return;
    }

    if ((currentQuestion.typeTag == 3 || currentQuestion.typeTag == 4) && !currentQuestion.options.trim()) {
        alert("Please provide options separated by commas for this question type.");
        return;
    }

    setQuestions([...questions, { ...currentQuestion, typeTag: parseInt(currentQuestion.typeTag) }]);
    
    setCurrentQuestion({
      label: "",
      typeTag: 0,
      isRequired: false,
      options: ""
    });
  };

  const removeQuestion = (index) => {
    const newQuestions = questions.filter((_, i) => i !== index);
    setQuestions(newQuestions);
  };

  const handleSubmitSurvey = async (e) => {
    e.preventDefault();

    if (questions.length === 0) {
      alert("Please add at least one question to the survey.");
      return;
    }

    if (!userId) {
        alert("User not logged in.");
        return;
    }

    const finalSurveyDto = {
        subject: surveyData.subject,
        dateClose: surveyData.dateClose,
        maxPeople: parseInt(surveyData.maxPeople),
        surveyorId: parseInt(userId),
        questions: questions, 
        respondentId: [] 
    };

    try {
        await createSurvey(finalSurveyDto);
        alert("Survey created successfully!");
        navigate("/");
    } catch (error) {
        console.error(error);
        alert("Failed to create survey.");
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>Create New Survey</h1>
      
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px', borderRadius: '8px' }}>
        <h3>1. Survey Details</h3>
        <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
            <label>Subject: <input type="text" name="subject" value={surveyData.subject} onChange={handleSurveyChange} required /></label>
            <label>Closing Date: <input type="date" name="dateClose" value={surveyData.dateClose} onChange={handleSurveyChange} required /></label>
            <label>Max People: <input type="number" name="maxPeople" value={surveyData.maxPeople} onChange={handleSurveyChange} required /></label>
        </div>
      </div>

      <div style={{ border: '1px solid #007bff', padding: '15px', marginBottom: '20px', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
        <h3>2. Add Questions</h3>
        <div style={{ display: 'grid', gap: '10px' }}>
            
            <label>Question Text (Label):
                <input type="text" name="label" value={currentQuestion.label} onChange={handleQuestionChange} placeholder="e.g., What is your favorite color?" style={{width: '100%'}} />
            </label>

            <label>Question Type:
                <select name="typeTag" value={currentQuestion.typeTag} onChange={handleQuestionChange}>
                    {QUESTION_TYPES.map(type => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                </select>
            </label>

            {(currentQuestion.typeTag == 3 || currentQuestion.typeTag == 4) && (
                <label style={{color: '#d9534f', fontWeight: 'bold'}}>
                    Options (Comma separated):
                    <input 
                        type="text" 
                        name="options" 
                        value={currentQuestion.options} 
                        onChange={handleQuestionChange} 
                        placeholder="e.g., Red, Blue, Green, Yellow" 
                        style={{width: '100%', borderColor: '#d9534f'}}
                    />
                    <small style={{fontWeight: 'normal', color: 'black'}}>* Must be separated by commas</small>
                </label>
            )}

            <label>
                <input type="checkbox" name="isRequired" checked={currentQuestion.isRequired} onChange={handleQuestionChange} />
                 Is Required?
            </label>

            <button type="button" onClick={addQuestionToList} style={{backgroundColor: '#28a745', color: 'white', marginTop: '10px'}}>
                + Add Question to Survey
            </button>
        </div>
      </div>

      <div>
        <h3>Questions Preview ({questions.length})</h3>
        {questions.length === 0 && <p>No questions added yet.</p>}
        <ul>
            {questions.map((q, index) => (
                <li key={index} style={{ marginBottom: '10px', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>
                    <strong>{index + 1}. {q.label}</strong> 
                    <span> [{QUESTION_TYPES.find(t => t.value == q.typeTag)?.label}]</span>
                    {q.options && <div style={{color: 'gray', fontSize: '0.9em'}}>Options: {q.options}</div>}
                    <button type="button" onClick={() => removeQuestion(index)} style={{marginLeft: '10px', color: 'red', border: 'none', background: 'none', cursor: 'pointer'}}>
                        (Remove)
                    </button>
                </li>
            ))}
        </ul>
      </div>

      <hr />
      <button onClick={handleSubmitSurvey} style={{ padding: '15px 30px', fontSize: '1.2em', backgroundColor: '#007bff', color: 'white', width: '100%' }}>
          Create Survey
      </button>
    </div>
  );
};

export default AddSurveyPage;