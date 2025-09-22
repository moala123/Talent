const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';

export const api = {
  async getTalents() {
    try {
      const response = await fetch(`${API_BASE_URL}/talents`);
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error('Error fetching talents:', error);
      throw error;
    }
  },

  async createTalent(talentData) {
    try {
      const response = await fetch(`${API_BASE_URL}/talents`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(talentData),
      });
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error('Error creating talent:', error);
      throw error;
    }
  }
};