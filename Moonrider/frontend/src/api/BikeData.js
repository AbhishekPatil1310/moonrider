import axios from 'axios';

export const getBikeData = () => {
  return axios.get('http://localhost:5000/api/bikedata/data', { withCredentials: true });
};
  