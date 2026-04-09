import axios from 'axios';

const testClassesAPI = async () => {
  try {
    console.log('Testing classes API...');
    const response = await axios.get('http://localhost:5000/api/classes');
    console.log('✅ Classes API Response:');
    console.log(JSON.stringify(response.data, null, 2));
    
    if (response.data.data && response.data.data.length > 0) {
      console.log('\n✅ Classes found in database:');
      response.data.data.forEach(cls => {
        console.log(`- ${cls.name}: ${cls.subjects.join(', ')}`);
      });
    } else {
      console.log('\n❌ No classes found in database');
    }
  } catch (error) {
    console.error('❌ Error testing classes API:', error.message);
  }
};

testClassesAPI();
