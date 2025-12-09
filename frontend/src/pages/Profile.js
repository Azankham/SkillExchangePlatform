import React, { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user: authUser } = useContext(AuthContext);
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
    skillsTeach: [],
    skillsLearn: [],
  });
  const [newSkillTeach, setNewSkillTeach] = useState('');
  const [newSkillLearn, setNewSkillLearn] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (authUser) {
      fetchUser();
    }
  }, [authUser]);

  const fetchUser = async () => {
    try {
      const res = await api.get(`/users/${authUser._id}`);
      setUser(res.data);
      setFormData({
        name: res.data.name || '',
        email: res.data.email || '',
        bio: res.data.bio || '',
        skillsTeach: res.data.skillsTeach || [],
        skillsLearn: res.data.skillsLearn || [],
      });
    } catch (error) {
      console.error('Error fetching user:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddSkillTeach = () => {
    if (newSkillTeach.trim() && !formData.skillsTeach.includes(newSkillTeach.trim())) {
      setFormData({
        ...formData,
        skillsTeach: [...formData.skillsTeach, newSkillTeach.trim()],
      });
      setNewSkillTeach('');
    }
  };

  const handleRemoveSkillTeach = (skill) => {
    setFormData({
      ...formData,
      skillsTeach: formData.skillsTeach.filter((s) => s !== skill),
    });
  };

  const handleAddSkillLearn = () => {
    if (newSkillLearn.trim() && !formData.skillsLearn.includes(newSkillLearn.trim())) {
      setFormData({
        ...formData,
        skillsLearn: [...formData.skillsLearn, newSkillLearn.trim()],
      });
      setNewSkillLearn('');
    }
  };

  const handleRemoveSkillLearn = (skill) => {
    setFormData({
      ...formData,
      skillsLearn: formData.skillsLearn.filter((s) => s !== skill),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(`/users/${authUser._id}`, formData);
      setUser(res.data);
      setIsEditing(false);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to update profile');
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

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Edit Profile
            </button>
          )}
        </div>

        {message && (
          <div
            className={`mb-4 p-4 rounded ${
              message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}
          >
            {message}
          </div>
        )}

        {isEditing ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Skills I Can Teach
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newSkillTeach}
                  onChange={(e) => setNewSkillTeach(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkillTeach())}
                  placeholder="Add a skill"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={handleAddSkillTeach}
                  className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skillsTeach.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkillTeach(skill)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Skills I Want to Learn
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newSkillLearn}
                  onChange={(e) => setNewSkillLearn(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkillLearn())}
                  placeholder="Add a skill"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={handleAddSkillLearn}
                  className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skillsLearn.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkillLearn(skill)}
                      className="text-green-600 hover:text-green-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  fetchUser();
                }}
                className="bg-gray-300 text-gray-700 px-6 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-700 mb-2">Name</h2>
              <p className="text-gray-900">{user?.name}</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-700 mb-2">Email</h2>
              <p className="text-gray-900">{user?.email}</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-700 mb-2">Bio</h2>
              <p className="text-gray-900">{user?.bio || 'No bio yet'}</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-700 mb-2">Skills I Can Teach</h2>
              <div className="flex flex-wrap gap-2">
                {user?.skillsTeach?.length > 0 ? (
                  user.skillsTeach.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-gray-500">No skills added yet</p>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-700 mb-2">Skills I Want to Learn</h2>
              <div className="flex flex-wrap gap-2">
                {user?.skillsLearn?.length > 0 ? (
                  user.skillsLearn.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-gray-500">No skills added yet</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;

