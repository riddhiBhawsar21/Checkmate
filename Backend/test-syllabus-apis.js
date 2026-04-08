import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000/api/syllabus';

// Test functions
async function testUpdateAPI() {
  try {
    console.log('Testing UPDATE API...');
    
    // First, get a syllabus to update
    const getResponse = await fetch(`${API_BASE}/`);
    const syllabusList = await getResponse.json();
    
    if (syllabusList.data && syllabusList.data.length > 0) {
      const syllabusId = syllabusList.data[0]._id;
      console.log('Found syllabus ID:', syllabusId);
      
      // Test update without authentication (should fail)
      const updateResponse = await fetch(`${API_BASE}/${syllabusId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: 'Updated Title'
        })
      });
      
      console.log('Update API Status:', updateResponse.status);
      console.log('Update API Response:', await updateResponse.text());
    } else {
      console.log('No syllabus found to test update');
    }
  } catch (error) {
    console.error('Update API Test Error:', error.message);
  }
}

async function testDeleteAPI() {
  try {
    console.log('Testing DELETE API...');
    
    // First, get a syllabus to delete
    const getResponse = await fetch(`${API_BASE}/`);
    const syllabusList = await getResponse.json();
    
    if (syllabusList.data && syllabusList.data.length > 0) {
      const syllabusId = syllabusList.data[0]._id;
      console.log('Found syllabus ID:', syllabusId);
      
      // Test delete without authentication (should fail)
      const deleteResponse = await fetch(`${API_BASE}/${syllabusId}`, {
        method: 'DELETE'
      });
      
      console.log('Delete API Status:', deleteResponse.status);
      console.log('Delete API Response:', await deleteResponse.text());
    } else {
      console.log('No syllabus found to test delete');
    }
  } catch (error) {
    console.error('Delete API Test Error:', error.message);
  }
}

// Run tests
testUpdateAPI();
testDeleteAPI();
