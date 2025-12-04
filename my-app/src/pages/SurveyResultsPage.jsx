import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSurveyById } from "../api/Survey/surveyApi";
import { getSurveyResults } from "../api/Logic/logicApi";
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

// Graph colors
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

// --- Component 1: Text Answer Display (with expand button) ---
const TextResults = ({ answers }) => {
  const [show, setShow] = useState(false);

  if (!answers || answers.length === 0) return <p style={{ color: '#777' }}>No text answers provided.</p>;

  return (
    <div>
      <p style={{ fontStyle: 'italic', marginBottom: '10px' }}>
        Total answers: {answers.length} (Free text)
      </p>
      <button 
        onClick={() => setShow(!show)}
        style={{
          backgroundColor: '#6c757d', color: 'white', border: 'none', 
          padding: '8px 15px', borderRadius: '4px', cursor: 'pointer', marginBottom: '10px'
        }}
      >
        {show ? "Hide Answers" : "Show All Answers"}
      </button>
      
      {show && (
        <ul style={{ maxHeight: '200px', overflowY: 'auto', border: '1px solid #ddd', padding: '10px', borderRadius: '5px', backgroundColor: '#f9f9f9' }}>
          {answers.map((txt, index) => (
            <li key={index} style={{ marginBottom: '8px', borderBottom: '1px solid #eee', paddingBottom: '4px' }}>
              "{txt}"
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// --- Component 2: Numeric Data Display (Text + Bar Chart) ---
const NumericResults = ({ data }) => {
  // data = [average, median, mode, standardDeviation]
  if (!data || data.length < 4) return <p>Invalid numeric data</p>;

  // Preparing chart data
  const chartData = [
    { name: 'Average', value: data[0] },
    { name: 'Median', value: data[1] },
    { name: 'Mode', value: data[2] },
    { name: 'Std Dev', value: data[3] },
  ];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center' }}>
      
      {/* Part A: Text stats */}
      <div style={{ flex: 1, minWidth: '200px', backgroundColor: '#e9ecef', padding: '15px', borderRadius: '8px' }}>
        <p><strong>Average:</strong> {data[0]?.toFixed(2)}</p>
        <p><strong>Median:</strong> {data[1]?.toFixed(2)}</p>
        <p><strong>First Mode:</strong> {data[2]?.toFixed(2)}</p>
        <p><strong>Standard Deviation:</strong> {data[3]?.toFixed(2)}</p>
      </div>

      {/* Part B: Bar Chart */}
      <div style={{ flex: 1, minWidth: '300px', height: '250px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#8884d8">
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// --- Component 3: Categorical Data Display (Pie + Bars) ---
const CategoricalResults = ({ data }) => {
  // data = { "Yes": 60, "No": 40 }
  const entries = Object.entries(data);
  
  // Convert to chart format
  const pieData = entries.map(([name, value]) => ({ name, value }));

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', alignItems: 'center' }}>
      
      {/* Part A: Pie Chart */}
      <div style={{ width: '250px', height: '250px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Part B: Progress Bars */}
      <div style={{ flex: 1, minWidth: '250px' }}>
        {entries.map(([option, percentage], index) => (
            <div key={option} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                    <span style={{ fontWeight: '500' }}>{option}</span>
                    <strong>{percentage}%</strong>
                </div>
                <div style={{ width: '100%', backgroundColor: '#eee', height: '12px', borderRadius: '6px', overflow: 'hidden' }}>
                    <div style={{ 
                        width: `${percentage}%`, 
                        backgroundColor: COLORS[index % COLORS.length], 
                        height: '100%', 
                    }}></div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

// --- Main Component ---
const SurveyResultsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [survey, setSurvey] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [surveyData, resultsData] = await Promise.all([
          getSurveyById(id),
          getSurveyResults(id)
        ]);
        setSurvey(surveyData);
        setResults(resultsData);
      } catch (err) {
        console.error("Failed to load results:", err);
        alert("Error loading results.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const renderResultContent = (question) => {
    // Extract specific result
    const resultData = results ? results[question.id.toString()] || results[question.id] : null;
    if (!resultData) return <p>No data available yet.</p>;

    // 1. INPUT_NUMBER (1)
    if (question.typeTag === 1) {
      if (!Array.isArray(resultData)) return <p>Invalid format</p>;
      return <NumericResults data={resultData} />;
    }

    // 2. INPUT_TEXT (0)
    if (question.typeTag === 0) {
      if (!Array.isArray(resultData)) return <p>No text answers.</p>;
      return <TextResults answers={resultData} />;
    }

    // 3. SELECT (3), RADIO (4), CHECKBOX (2)
    if ([2, 3, 4].includes(question.typeTag)) {
        return <CategoricalResults data={resultData} />;
    }

    return <p>Unsupported result type.</p>;
  };

  if (loading) return <div style={{textAlign:'center', marginTop: '50px'}}>Loading Results...</div>;
  if (!survey) return <div>Survey not found.</div>;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <button onClick={() => navigate("/all-surveys")} style={{ 
          marginBottom: '20px', cursor: 'pointer', padding: '10px 15px', 
          border: 'none', backgroundColor: '#f0f0f0', borderRadius: '5px' 
      }}>
          &larr; Back to Surveys
      </button>
      
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ color: '#333' }}>Results: {survey.subject}</h1>
          <p style={{ color: '#666' }}>Total Respondents: {survey.respondents ? survey.respondents.length : 0}</p>
      </div>
      
      <div>
        {survey.questions && survey.questions.map((q, idx) => (
          <div key={q.id} style={{ 
              marginBottom: '40px', 
              padding: '25px', 
              border: '1px solid #e0e0e0', 
              borderRadius: '12px',
              backgroundColor: '#fff',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
          }}>
            <h3 style={{ borderBottom: '2px solid #f0f0f0', paddingBottom: '15px', marginTop: 0, color: '#444' }}>
                {idx + 1}. {q.label}
            </h3>
            
            <div style={{ marginTop: '20px' }}>
                {renderResultContent(q)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SurveyResultsPage;