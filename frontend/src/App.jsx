import React, { useState, useRef } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import InputForm from './components/InputForm';
import PredictionCards from './components/PredictionCards';
import Loader from './components/Loader';
import SummaryTables from './components/SummaryTables';
import AnalyticsCharts from './components/AnalyticsCharts';
import FeatureImportance from './components/FeatureImportance';
import ModelInfoCards from './components/ModelInfoCards';
import History from './components/History';
import AboutProject from './components/AboutProject';
import './App.css';

function App() {
  const [activePage, setActivePage]             = useState('dashboard');
  const [results, setResults]                   = useState(null);
  const [isLoading, setIsLoading]               = useState(false);
  const [error, setError]                       = useState(null);
  const [lastFormData, setLastFormData]         = useState(null);
  const [predictionTime, setPredictionTime]     = useState(null);
  const [predictionSuccess, setPredictionSuccess] = useState(null);

  const analyticsRef = useRef(null);

  const handlePredict = async (formData) => {
    setLastFormData(formData);
    setIsLoading(true);
    setError(null);
    setResults(null);
    setPredictionSuccess(null);

    const t0 = performance.now();

    try {
      const response = await axios.post('http://localhost:8000/predict', formData);
      const elapsed = Math.round(performance.now() - t0);
      setResults(response.data);
      setPredictionTime(elapsed);
      setPredictionSuccess(true);

      // Scroll to analytics section after a short delay
      setTimeout(() => {
        analyticsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 400);

    } catch (err) {
      console.error(err);
      setPredictionSuccess(false);
      setPredictionTime(null);
      if (err.response?.data?.detail) {
        setError(err.response.data.detail);
      } else {
        setError('Failed to connect to the prediction service. Make sure the backend is running.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadToDashboard = (record) => {
    setLastFormData(record.inputs);
    setResults(record.outputs);
    setPredictionTime(parseFloat(record.prediction_time) || null);
    setPredictionSuccess(record.status === "Success");
    setActivePage('dashboard');
  };

  return (
    <div className="app-container">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="main-content">
        <Navbar />

        {activePage === 'dashboard' ? (
          <main className="dashboard-layout">
            <div className="top-section">
              {/* ── LEFT: Input Form ── */}
              <section className="left-panel">
                <InputForm
                  onSubmit={handlePredict}
                  isLoading={isLoading}
                  error={error}
                  initialData={lastFormData}
                />
              </section>

              {/* ── RIGHT: Results ── */}
              <section className="right-panel">
                <div className="results-header">
                  <h2>Prediction Results</h2>
                  <p>Estimated physical properties of the ablation</p>
                </div>

                <div className="results-content">
                  {isLoading ? (
                    <Loader />
                  ) : (
                    <PredictionCards results={results} formData={lastFormData} />
                  )}
                </div>
              </section>
            </div>

            {/* ── FULL WIDTH ANALYTICS SECTION ── */}
            {results && !isLoading && (
              <section ref={analyticsRef} className="full-width-analytics">
                <SummaryTables formData={lastFormData} results={results} />
                <AnalyticsCharts results={results} formData={lastFormData} />
                <FeatureImportance />
                <ModelInfoCards
                  predictionTime={predictionTime}
                  predictionSuccess={predictionSuccess}
                />
              </section>
            )}
          </main>
        ) : activePage === 'history' ? (
          <History onLoadToDashboard={handleLoadToDashboard} />
        ) : (
          <AboutProject />
        )}

        <Footer />
      </div>
    </div>
  );
}

export default App;
