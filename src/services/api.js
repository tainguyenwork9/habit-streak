const API_BASE = 'http://localhost:5000/api';

const handleResponse = async (response) => {
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `API error (status: ${response.status})`);
  }
  return response.json();
};

export const api = {
  // Fetch user profile info
  fetchUser: async () => {
    const response = await fetch(`${API_BASE}/user`);
    return handleResponse(response);
  },

  // Update user display name
  updateUser: async (name) => {
    const response = await fetch(`${API_BASE}/user`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    return handleResponse(response);
  },

  // Fetch habits for a given date
  fetchHabits: async (todayStr) => {
    const response = await fetch(`${API_BASE}/habits?today=${todayStr}`);
    return handleResponse(response);
  },

  // Add new habit
  addHabit: async (habitData) => {
    const response = await fetch(`${API_BASE}/habits`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(habitData),
    });
    return handleResponse(response);
  },

  // Edit habit
  editHabit: async (id, habitData) => {
    const response = await fetch(`${API_BASE}/habits/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(habitData),
    });
    return handleResponse(response);
  },

  // Delete habit
  deleteHabit: async (id) => {
    const response = await fetch(`${API_BASE}/habits/${id}`, {
      method: 'DELETE',
    });
    return handleResponse(response);
  },

  // Complete a habit
  completeHabit: async (id, date) => {
    const response = await fetch(`${API_BASE}/habits/${id}/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date }),
    });
    return handleResponse(response);
  },

  // Undo habit completion
  undoHabit: async (id, date) => {
    const response = await fetch(`${API_BASE}/habits/${id}/undo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date }),
    });
    return handleResponse(response);
  },

  // Fetch weekly completion stats
  fetchWeeklyStats: async (todayStr) => {
    const response = await fetch(`${API_BASE}/stats/weekly?today=${todayStr}`);
    return handleResponse(response);
  },

  // Fetch 365-day contribution heatmap logs
  fetchHeatmapLogs: async (todayStr) => {
    const response = await fetch(`${API_BASE}/stats/heatmap?today=${todayStr}`);
    return handleResponse(response);
  },

  // Fetch achievements list
  fetchAchievements: async () => {
    const response = await fetch(`${API_BASE}/achievements`);
    return handleResponse(response);
  },

  // Reset all database info
  resetDatabase: async () => {
    const response = await fetch(`${API_BASE}/reset`, {
      method: 'POST',
    });
    return handleResponse(response);
  }
};
