import React, { useState, useEffect } from "react";
import { getAllSurveys } from "../api/Survey/surveyApi.js";
import { useNavigate } from "react-router-dom"; 

const SurveyCard = ({ survey }) => {
  const { id, subject, dateClose, maxPeople, respondentId } = survey;
  const navigate = useNavigate();

  const closeDate = new Date(dateClose);
  const isClosed = closeDate < new Date();
  
  const currentParticipants = respondentId ? respondentId.length : 0;
  const isMaxReached = currentParticipants >= maxPeople;

  return (
    <div style={{ 
      border: '1px solid #ccc', padding: '20px', margin: '15px', 
      borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', 
      width: '300px', display: 'flex', flexDirection: 'column', gap: '10px' 
    }}> 
    
      <h3>{subject}</h3>
      <p>Closes: {closeDate.toLocaleDateString()}</p>
      <p>Participants: {currentParticipants} / {maxPeople}</p>

      <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
     
        <button 
          onClick={() => navigate(`/survey/${id}/results`)}
          style={{ flex: 1, backgroundColor: '#6c757d', color: 'white', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer' }}
        >
          Results
        </button>

        <button 
          onClick={() => navigate(`/survey/${id}/fill`)}
          disabled={isClosed || isMaxReached}
          style={{ 
            flex: 1, 
            backgroundColor: (isClosed || isMaxReached) ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none', padding: '8px', borderRadius: '4px',
            cursor: (isClosed || isMaxReached) ? 'not-allowed' : 'pointer'
          }}
        >
          {isClosed ? "Closed" : isMaxReached ? "Full" : "Answer"}
        </button>

      </div>
    </div>
  );
};

const SurveysPage = () => {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAllSurveys();
        setSurveys(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: '20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
        <h1>All Surveys</h1>
        
        <button 
            onClick={() => navigate("/add-survey")}
            style={{ 
                backgroundColor: '#28a745', 
                color: 'white', 
                padding: '10px 20px', 
                borderRadius: '5px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold'
            }}
        >
            + Create New Survey
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {surveys.length > 0 ? (
            surveys.map(s => <SurveyCard key={s.id} survey={s} />)
        ) : (
            <p>No surveys available. Click "Create New Survey" to start.</p>
        )}
      </div>
    </div>
  );
};

export default SurveysPage;