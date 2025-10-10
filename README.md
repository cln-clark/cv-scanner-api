## **API Documentation**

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

