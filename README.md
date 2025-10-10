# **Take-Home Examination: CV Scanner API**

Welcome to the take-home examination for the TypeScript Developer position. The goal of this exercise is to assess your ability to design, build, debug, and document a RESTful API using modern TypeScript practices.

## **Project Overview**

You are tasked with building a "CV Scanner" API. This service will allow users to manage a list of skills (keywords) and scan CV documents (in PDF format) to see which of those skills are present. The results of the scan should be stored and retrievable.

## **Core Technologies**

* **Language:** TypeScript  
* **Framework:** Node.js / Express.js  
* **Database:** Google Firestore  
* **API Testing:** Postman (or any similar tool)

## **Part 1: Setup, Debugging & Instructions**

Your first task is to get the project running, document your work, and demonstrate your problem-solving skills.

**Important Note:** The initial state of this repository is **intentionally left with missing pieces and potential errors**. Part of your task is to identify and resolve these issues to get the server running correctly. You have the complete freedom to restructure the codebase, add new files, or refactor existing code as you see fit. We encourage you to apply your preferred coding standards and architectural patterns.

**Your Task:**

1. **Clone the Repository:** Start by cloning the project from the following URL:  
   git clone \[https://github.com/parallelqt25/cv-scanner-api-exam.git\](https://github.com/parallelqt25/cv-scanner-api-exam.git)

2. **Create Your Own Public GitHub Repository:** Push this initial code to a new public repository under your own GitHub account. You will submit the link to your repository for review.  
3. **Firebase Setup:**  
   * Create a new Firebase project.  
   * In your project, enable the **Firestore Database**.  
   * Go to Project Settings \-\> Service Accounts.  
   * Click "Generate new private key" and download the JSON file. **Do not commit this file to GitHub.**  
4. **Project Configuration:**  
   * Create a .env file in the root of the project (use .env.example as a template).  
   * Base64-encode the contents of your downloaded Firebase service account JSON. You can use an online tool or a command-line utility.  
   * Set FIREBASE\_SERVICE\_ACCOUNT\_BASE64 in your .env file with the Base64 string.  
   * Set PORT to 8080 or another port of your choice.  
5. **Install, Debug & Run:**  
   * Run npm install.  
   * Attempt to run npm run dev.  
   * **Debug any errors** that prevent the application from starting successfully.  
6. **Complete this README:**  
   * Fill out the **API Documentation** section below with detailed information for every endpoint you build. Explain the request body, query parameters, and show example success/error responses. This is a critical part of the evaluation.  
   * Ensure your setup instructions are clear and repeatable.

## **Part 2: Feature Implementation**

This is the core of the exam. Implement the following features based on the specification.

### **1\. CRUD API for Keywords**

Create a set of endpoints to manage keywords. A keyword represents a skill we want to scan for in a CV.

* **Data Model for a Keyword:**  
  * id (string, Firestore auto-generated)  
  * name (string, e.g., "JavaScript", "Project Management")  
  * isActive (boolean, defaults to true)  
  * createdAt (Timestamp)  
  * updatedAt (Timestamp)  
* **Endpoints:**  
  * POST /keywords: Create a new keyword.  
  * GET /keywords: Retrieve a list of keywords.  
  * GET /keywords/:id: Get a single keyword by its ID.  
  * PUT /keywords/:id: Update a keyword's name.  
  * PATCH /keywords/:id/status: A dedicated endpoint to update the isActive status (activate/deactivate).  
  * DELETE /keywords/:id: Delete a keyword.

### **2\. Advanced Keyword Searching**

Enhance the GET /keywords endpoint to support the following features using query parameters:

* **Filtering:** Filter by isActive status (e.g., /keywords?isActive=true).  
* **Sorting:** Sort by name or createdAt (e.g., /keywords?sortBy=name\&sortOrder=asc).  
* **Pagination:** Support page-based pagination (e.g., /keywords?page=1\&limit=10).

### **3\. CV Scanning Endpoint**

This is the primary feature of the API.

* **Endpoint:** POST /scan  
* **Request:** multipart/form-data containing a single PDF file (.pdf).  
* **Logic:**  
  1. Accept the PDF file.  
  2. Extract all text from the PDF.  
  3. Find an email address in the text. This email will serve as the unique identifier (primary key) for the CV data. If no email is found, return an error.  
  4. (Simplified) Attempt to find the person's name. You can use a simple heuristic, like assuming the first one or two non-email words on the first line are the name.  
  5. Fetch all **active** keywords from Firestore.  
  6. Perform a case-insensitive search for each active keyword within the extracted CV text.  
  7. Store the results in a new Firestore collection called scanned\_cvs. Use the found email as the document ID.  
  * **Data Model for a Scanned CV:**  
    * email (string, the document ID)  
    * extractedName (string)  
    * matchedKeywords (array of strings)  
    * fullText (string, the complete text from the CV for rescanning purposes)  
    * scannedAt (Timestamp)  
    * updatedAt (Timestamp)  
  8. If a CV with the same email already exists, it should be **overwritten** with the new scan results.  
* **Response:** Return the saved Scanned CV object.

### **4\. Rescan Endpoint**

Create an endpoint to re-evaluate a previously scanned CV against the current set of active keywords without requiring a file re-upload.

* **Endpoint:** POST /rescan  
* **Request Body:** { "email": "applicant@example.com" }  
* **Logic:**  
  1. Find the scanned\_cvs document corresponding to the given email.  
  2. Fetch the latest list of **active** keywords from Firestore.  
  3. Re-run the matching logic using the stored fullText from the CV document.  
  4. Update the matchedKeywords and updatedAt fields in the existing Firestore document.  
* **Response:** Return the updated Scanned CV object.

## **Part 3: Plus Points (Optional)**

If you have time and wish to demonstrate additional skills, consider implementing one or more of the following features.

* **/batch/scan Endpoint:** Accept a .zip file containing multiple PDFs and process them all in a single request.  
* **Basic UI:** A simple HTML/JavaScript frontend that allows users to upload a CV and see the scan results.  
* **Authentication:** Protect the API endpoints using JWT (JSON Web Tokens).  
* **Caching:** Implement a caching layer (e.g., in-memory or Redis) for the active keywords to reduce Firestore reads.

## **Submission**

To submit your work, please provide the public URL to your completed GitHub repository. Make sure your final commit history is clean and professional.

Good luck\!

## **API Documentation**

**(This section must be completed by the applicant)**

### **Keywords API**

| Method | Endpoint | Description | Request Body / Params | Success Response (200) | Error Response (4xx/5xx) |
| :---- | :---- | :---- | :---- | :---- | :---- |
| POST | /api/v1/keywords | Create a new keyword entry | {
    "name": "java",
    "isActive": true
} | {
    "message": "Keyword java created succesfully",
    "id": "023OTQSPhk9L3RKlmnFV",
    "data": {
        "name": "java",
        "createdAt": "2025-10-09T14:32:59.325Z",
        "isActive": true
    }
} | {
    "message": "Invalid Request: \"name\" is required and must be a string"
} (400) |
| GET | /api/v1/keywords | Retrieve all keywords. Optional query parameters: Query Parameters (optional): 
- isActive: true/false
- page: number
- limit: number
- sortBy: name/createdAt
- sortOrder: asc/desc | keywords?isActive=true&sortBy=name&sortOrder=asc&page=1&limit=10 | {
    "message": "Keywords retrieved succesfully",
    "page": 1,
    "limit": 10,
    "data": [
        {
            "id": "s1KfQfBUJB6TIG4Mocv0",
            "name": "Database Management",
            "createdAt": "2025-10-09T14:52:37.761Z",
            "isActive": true
        },
        {
            "id": "023OTQSPhk9L3RKlmnFV",
            "createdAt": "2025-10-09T14:32:59.325Z",
            "isActive": true,
            "name": "Java"
        },
        {
            "id": "fY7TbLiaBodZf6MTmHi1",
            "createdAt": "2025-10-09T14:38:35.644Z",
            "isActive": true,
            "name": "Javascript"
        },
        {
            "id": "FpKwplsrwUi3CLYeJ4Kw",
            "name": "Object-Oriented Programming",
            "createdAt": "2025-10-09T14:50:29.370Z",
            "isActive": true
        }
    ]
} | { "message": "Failed to fetch keywords" }  (500) |
| GET | /api/v1/keywords/:id | Get a single keyword by ID | URL param: id | {
    "message": "Keyword retrieved succesfully",
    "keyword": {
        "id": "fY7TbLiaBodZf6MTmHi1",
        "createdAt": "2025-10-09T14:38:35.644Z",
        "isActive": true,
        "name": "Javascript"
    }
} | {
    "message": "Keywords not found"
} (404) |
| PUT | /api/v1/keywords/:id | Update a keyword's name by ID | {
    "name": "Project Management"
}/keywords/:id | {
    "message": "Keyword Updated",
    "updateKeyword": {
        "id": "023OTQSPhk9L3RKlmnFV",
        "name": "Project Management"
    }
} | {
    "message": "Invalid Request: Id and new name must not be empty"
} (400) |
| PATCH | /api/v1/keywords/:id/status | Toggle/Update a keyword’s isActive status | { "isActive": true } | {
    "isActive": true
} | {
    "message": "Invalid Request: Id must be present and isActive must be a boolean"
} (400) |
| DELETE | /api/v1/keywords/:id | Delete a keyword | URL param: id | {
    "message": "Keyword Database Management deleted succesfully",
    "deletedKeyword": {
        "id": "s1KfQfBUJB6TIG4Mocv0"
    }
} | {
    "message": "Keyword not found"
} (404) |

### **Scan API**

| Method | Endpoint | Description | Request Body / Params | Success Response (200) | Error Response (4xx/5xx) |
| :---- | :---- | :---- | :---- | :---- | :---- |
| POST | /api/v1/scan | Scans a CV PDF, extracts email, name, and matches keywords. 
The name extraction feature uses a simple heuristic that assumes the candidate’s name appears within the first few readable lines of the CV. This works well for PDF resumes exported directly from Word or other text-based editors since their structure remains intact.

However, resumes created with design tools like Canva often have complex layouts or fragmented text layers, which can cause the extracted text to appear jumbled or out of order. Because of this, name detection from these types of PDFs may not always be accurate. | Form-Data: cv (PDF file) | {
    "email": "clarknvls@gmail.com",
    "extractedName": "Experience",
    "matchedKeywords": [
        "Python",
        "Javascript"
    ],
    "totalKeywordsMatched": 2
} | {
    "message": "No CV file uploaded."
} (400) |
| POST | /api/v1/rescan | Re-scans a CV from an existing record (updates matched keywords) | {
    "email": "clarknvls@gmail.com"
}
 | {
    "email": "clarknvls@gmail.com",
    "extractedName": "Experience",
    "matchedKeywords": [
        "Python",
        "Javascript"
    ],
    "totalKeywordsMatched": 2,
    "updatedAt": "2025-10-10T04:27:09.592Z"
} | {
    "message": "Email is required for rescan."
} (400) |

