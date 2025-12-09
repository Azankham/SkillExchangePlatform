import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';

const SkillDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [skill, setSkill] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchSkill();
  }, [id]);

  const fetchSkill = async () => {
    try {
      const res = await api.get(`/skills/${id}`);
      setSkill(res.data);
    } catch (error) {
      console.error('Error fetching skill:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRequest = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await api.post('/requests', {
        toUser: skill.createdBy._id,
        skill: skill._id,
      });
      setMessage('Request sent successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to send request');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!skill) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-red-600">Skill not found</div>
      </div>
    );
  }

  const isOwnSkill = user && skill.createdBy._id === user._id;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white rounded-lg shadow-md p-8">
        <button
          onClick={() => navigate('/')}
          className="text-blue-600 hover:text-blue-800 mb-4"
        >
          ← Back to Skills
        </button>

        {message && (
          <div
            className={`mb-4 p-4 rounded ${
              message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}
          >
            {message}
          </div>
        )}

        <div className="mb-4">
          <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded">
            {skill.category}
          </span>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-4">{skill.title}</h1>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Description</h2>
          <p className="text-gray-600 whitespace-pre-wrap">{skill.description}</p>
        </div>

        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Taught by</h2>
          <p className="text-gray-900 font-medium">{skill.createdBy?.name}</p>
          <p className="text-gray-600 text-sm">{skill.createdBy?.email}</p>
          {skill.createdBy?.bio && (
            <p className="text-gray-600 mt-2">{skill.createdBy.bio}</p>
          )}
        </div>

        {user && !isOwnSkill && (
          <button
            onClick={handleRequest}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
          >
            Request to Learn This Skill
          </button>
        )}

        {isOwnSkill && (
          <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded">
            This is your skill listing.
          </div>
        )}

        {!user && (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded">
            Please <a href="/login" className="underline">login</a> to request this skill.
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillDetails;

