import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, Trash2, FileText, Download, Upload, ExternalLink, Calendar, CheckCircle, Database, LayoutDashboard } from 'lucide-react';
import HistoryModal from './HistoryModal';
import { generatePDF } from '../utils/generatePDF';
import { generateCSV } from '../utils/generateCSV';
import './History.css';

const History = ({ onLoadToDashboard }) => {
  const [predictions, setPredictions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState('All');
  const [sortOrder, setSortOrder] = useState('Newest First');
  const [selectedRecord, setSelectedRecord] = useState(null);
  
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get('http://localhost:8000/history');
      setPredictions(res.data);
    } catch (err) {
      console.error('Error fetching history:', err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const filteredPredictions = predictions.filter(pred => {
     const searchLower = searchTerm.toLowerCase();
     const matchesSearch = pred.prediction_id.toLowerCase().includes(searchLower) || 
                           (pred.inputs?.Material || '').toLowerCase().includes(searchLower) ||
                           new Date(pred.timestamp).toLocaleDateString().includes(searchLower);
                           
     const predDate = new Date(pred.timestamp);
     const today = new Date();
     let matchesDate = true;
     
     if (filterDate === 'Today') {
       matchesDate = predDate.toDateString() === today.toDateString();
     } else if (filterDate === 'Last 7 Days') {
       const diff = today - predDate;
       matchesDate = diff <= 7 * 24 * 60 * 60 * 1000;
     } else if (filterDate === 'Last 30 Days') {
       const diff = today - predDate;
       matchesDate = diff <= 30 * 24 * 60 * 60 * 1000;
     }
     
     return matchesSearch && matchesDate;
  }).sort((a, b) => {
     const dateA = new Date(a.timestamp);
     const dateB = new Date(b.timestamp);
     if (sortOrder === 'Newest First') return dateB - dateA;
     return dateA - dateB;
  });

  const handleDelete = async (id) => {
    if (window.confirm(`Are you sure you want to delete prediction ${id}?`)) {
      try {
        await axios.delete(`http://localhost:8000/history/${id}`);
        fetchHistory();
      } catch (err) {
        console.error('Error deleting:', err);
      }
    }
  };

  const handleDeleteAll = async () => {
    if (window.confirm('Are you sure you want to delete ALL saved predictions? This cannot be undone.')) {
      try {
        await axios.delete('http://localhost:8000/history');
        fetchHistory();
      } catch (err) {
        console.error('Error deleting all:', err);
      }
    }
  };

  const handleDownloadPDF = (record) => {
    if (window.confirm("Generating a visual PDF report requires rendering the charts first. This will load the prediction into the Dashboard and trigger the download. Proceed?")) {
      onLoadToDashboard(record);
      setTimeout(() => {
        generatePDF(record.inputs, record.outputs);
      }, 1500); 
    }
  };

  const handleDownloadCSV = (record) => {
    generateCSV(record.inputs, record.outputs);
  };

  return (
    <div className="history-page">
      <div className="history-header">
        <div>
          <h1>Prediction Management</h1>
          <p>View, manage, and export your saved laser process optimization predictions.</p>
        </div>
        {predictions.length > 0 && (
          <button className="btn btn-danger" onClick={handleDeleteAll}>
            <Trash2 size={16} /> Delete All
          </button>
        )}
      </div>

      <div className="history-controls">
        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search by ID, Material, or Date..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filters">
          <div className="filter-group">
            <Filter size={16} />
            <select value={filterDate} onChange={(e) => setFilterDate(e.target.value)}>
              <option value="All">All Time</option>
              <option value="Today">Today</option>
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="Last 30 Days">Last 30 Days</option>
            </select>
          </div>
          <div className="filter-group">
            <Calendar size={16} />
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="Newest First">Newest First</option>
              <option value="Oldest First">Oldest First</option>
            </select>
          </div>
        </div>
      </div>

      <div className="history-list">
        {isLoading ? (
          <div className="loading-state">Loading predictions...</div>
        ) : filteredPredictions.length === 0 ? (
          <div className="empty-state">
            <Database size={48} className="empty-icon" />
            <h3>No saved predictions available.</h3>
            <p>You haven't run any predictions that match your filters.</p>
            <button className="btn btn-primary" onClick={() => onLoadToDashboard(null)}>
              Go to Dashboard
            </button>
          </div>
        ) : (
          filteredPredictions.map(record => (
            <div key={record.prediction_id} className="history-card">
              <div className="history-card-header">
                <div className="history-id">
                  <FileText size={18} />
                  <span>{record.prediction_id}</span>
                </div>
                <div className="history-status">
                  <CheckCircle size={16} className="status-icon" />
                  {record.status}
                </div>
              </div>
              
              <div className="history-card-body">
                <div className="history-info">
                  <span className="label">Date:</span>
                  <span className="value">{new Date(record.timestamp).toLocaleDateString()}</span>
                </div>
                <div className="history-info">
                  <span className="label">Time:</span>
                  <span className="value">{new Date(record.timestamp).toLocaleTimeString()}</span>
                </div>
                <div className="history-info">
                  <span className="label">Material:</span>
                  <span className="value font-bold">{record.inputs?.Material}</span>
                </div>
                <div className="history-info">
                  <span className="label">Model:</span>
                  <span className="value">{record.model_name}</span>
                </div>
                <div className="history-info">
                  <span className="label">Prediction Time:</span>
                  <span className="value">{record.prediction_time}</span>
                </div>
              </div>

              <div className="history-card-actions">
                <button className="action-btn" onClick={() => setSelectedRecord(record)}>
                  <ExternalLink size={16} /> View
                </button>
                <button className="action-btn primary-text" onClick={() => onLoadToDashboard(record)}>
                  <LayoutDashboard size={16} /> Load to Dashboard
                </button>
                <button className="action-btn" onClick={() => handleDownloadPDF(record)}>
                  <FileText size={16} /> PDF
                </button>
                <button className="action-btn" onClick={() => handleDownloadCSV(record)}>
                  <Download size={16} /> CSV
                </button>
                <button className="action-btn danger-text" onClick={() => handleDelete(record.prediction_id)}>
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedRecord && (
        <HistoryModal 
          record={selectedRecord} 
          onClose={() => setSelectedRecord(null)} 
          onLoadToDashboard={() => onLoadToDashboard(selectedRecord)}
        />
      )}
    </div>
  );
};

export default History;
