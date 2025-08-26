import axios from 'axios';
import { decryptData } from '.';

const axiosClient = axios.create({
  baseURL: process.env.REACT_APP_API_DOMAIN_URL,
  headers: {
    'x-company-id': process.env.REACT_APP_COMPANY_ID,
    // 'x-version': "~4"
  },
  
});

axiosClient.interceptors.request.use(
  async (config) => {
    if (process.env.REACT_APP_COMPANY_ID) {
      config.headers['company-id'] = process.env.REACT_APP_COMPANY_ID;

      if (config?.data) {
        config.data.companyId = process.env.REACT_APP_COMPANY_ID;
      }

      let token = localStorage.getItem('user-token');

      // RETRIVE RESPECTIVE TOKENS FOR EACH USER TYPE
      if (config.url?.split('/')[1] === 'dsr') {
        token = localStorage.getItem('dsr-token');
      } else if (config.url?.split('/')[1] === 'retailer') {
        token = localStorage.getItem('retailer-token');
      }

      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }

      return config;
    }
  },
  (error) => {
    console.log('error', error);
    return Promise.reject(error);
  }
)

axiosClient.interceptors.response.use(async (response) => {
  try {
    let token = localStorage.getItem('user-token');
    if (response.data && response.data.encrypted) {
      const res = await decryptData(response.data, token || '');
      
      return { ...response, data: res };
    }    
    return response;
  } catch (error) {
    return Promise.reject(error); 
  } 
}, (error) => {
  console.log('error', error);

  if(error?.response.data.message === 'Token Expired' && error?.response.data.statusCode === 403)  {
    localStorage.clear()
    window.location.reload();
  }
  

  return Promise.reject(error);
})



export default axiosClient;