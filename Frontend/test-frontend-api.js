import axios from 'axios';

const testFrontendAPI = async () => {
  try {
    console.log('Testing frontend API access...');
    const API = "http://localhost:5000/api";
    console.log('API URL:', API);
    
    const response = await axios.get(`${API}/classes`);
    console.log('✅ Frontend API Response:');
    console.log(JSON.stringify(response.data, null, 2));
    
    if (response.data.data && response.data.data.length > 0) {
      console.log('\n✅ Classes accessible from frontend:');
      response.data.data.forEach(cls => {
        console.log(`- ${cls.name}: ${cls.subjects.length} subjects`);
      });
    } else {
      console.log('\n❌ No classes found');
    }
  } catch (error) {
    console.error('❌ Frontend API Error:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
};

testFrontendAPI();
