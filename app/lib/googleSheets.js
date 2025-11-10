import { google } from 'googleapis';

// Initialize the Google Sheets API client
const initializeGoogleSheets = () => {
  try {
    // Create JWT client using service account credentials
    const auth = new google.auth.JWT({
      email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    // Create sheets instance
    const sheets = google.sheets({ version: 'v4', auth });

    return sheets;
  } catch (error) {
    console.error('Failed to initialize Google Sheets:', error);
    throw error;
  }
};

// Get the next available ID
const getNextId = async (sheets) => {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: 'A:A', // Get all values from column A (ID column)
    });

    const values = response.data.values || [];

    // If sheet is empty or only has headers, start with ID 1
    if (values.length <= 1) {
      return 1;
    }

    // Get the last ID and increment it
    const lastId = parseInt(values[values.length - 1][0]) || 0;
    return lastId + 1;
  } catch (error) {
    console.error('Error getting next ID:', error);
    // If we can't get the ID, start with 1
    return 1;
  }
};

// Format date for display
const formatDate = (date) => {
  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };
  return date.toLocaleDateString('en-US', options);
};

// Format UTC time for display
const formatUTCDateTime = (date) => {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const hours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const seconds = String(date.getUTCSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

// Format Pakistan time (UTC+5) for display
const formatPakistanDateTime = (date) => {
  // Create a new date object with UTC+5 offset
  const pakistanTime = new Date(date.getTime() + (5 * 60 * 60 * 1000));

  // Use UTC methods since we manually added the offset
  const year = pakistanTime.getUTCFullYear();
  const month = String(pakistanTime.getUTCMonth() + 1).padStart(2, '0');
  const day = String(pakistanTime.getUTCDate()).padStart(2, '0');
  const hours = String(pakistanTime.getUTCHours()).padStart(2, '0');
  const minutes = String(pakistanTime.getUTCMinutes()).padStart(2, '0');
  const seconds = String(pakistanTime.getUTCSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

// Add a new entry to the Google Sheet
export const addToGoogleSheet = async (email, purpose) => {
  try {
    // Initialize Google Sheets
    const sheets = initializeGoogleSheets();

    // Get the next ID
    const nextId = await getNextId(sheets);

    // Get current date/time
    const now = new Date();

    // Format purpose for display
    const purposeLabels = {
      'user-interviews': 'User Interviews',
      'experience-testing': 'Experience Testing',
      'messaging-experimentation': 'Messaging Experimentation'
    };
    const purposeLabel = purposeLabels[purpose] || purpose;

    // Prepare the row data
    const rowData = [
      nextId,                           // ID
      email,                            // Email
      purposeLabel,                     // Purpose (formatted)
      formatUTCDateTime(now),           // UTC Time
      formatPakistanDateTime(now),      // Pakistan Time (UTC+5)
      formatDate(now)                   // Submission Date
    ];

    // Append the row to the sheet
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: 'A:F', // Append to columns A through F
      valueInputOption: 'USER_ENTERED',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [rowData],
      },
    });

    console.log('Successfully added to Google Sheet:', {
      id: nextId,
      email,
      purpose: purposeLabel,
      updatedRange: response.data.updates?.updatedRange
    });

    return {
      success: true,
      id: nextId,
      range: response.data.updates?.updatedRange
    };
  } catch (error) {
    console.error('Error adding to Google Sheet:', error);

    // Return error but don't throw - we want email to still work
    return {
      success: false,
      error: error.message
    };
  }
};