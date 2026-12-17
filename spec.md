# AI MYSTERY ROOM

## Master Specification Document

### Spec-Driven Development (SDD)

**Project Name:** AI Mystery Room  
**Project Type:** AI-Powered Interactive Mystery Investigation Platform  
**Architecture:** MERN Stack  
**AI Provider:** Google Gemini API  
**Development Approach:** Spec-Driven Development  
**Primary Development Agent:** OpenAI Codex

**Document Version:** 1.0  
**Status:** Initial Development Specification

---

# 1. PROJECT OVERVIEW

## 1.1 Project Description

AI Mystery Room is an AI-powered interactive mystery investigation platform where users can create their own mystery challenges by providing a short story, scenario, or situation.

Based on the user's input, the AI generates a complete fictional investigation containing:

- A mysterious incident or crime.
- A list of suspects.
- A hidden culprit.
- Suspect backgrounds and motives.
- AI-generated evidence.
- Investigation clues.
- Misleading evidence and red herrings.
- A final investigation challenge.

The user becomes the detective.

They must investigate the generated case by examining different pieces of evidence, connecting clues, identifying contradictions, and determining who committed the fictional crime.

Finally, the user selects the suspected culprit and submits their answer.

The platform evaluates the user's decision and provides an explanation of the actual culprit, the motive, and how the evidence connects to the solution.

## 1.2 Core Concept

The entire experience follows this workflow:

**User Story → AI Mystery Generation → Investigation Room → Evidence Analysis → Suspect Selection → AI Evaluation → Final Verdict**

Example:

A user enters:

"Five friends attended a birthday party. The expensive diamond necklace of the host disappeared during the party. Everyone claims they were somewhere else when it happened."

The AI generates:

1. Case introduction.
2. Five fictional suspects.
3. Suspect profiles.
4. WhatsApp-style conversations.
5. CCTV-style investigation reports.
6. Photographic evidence.
7. Witness statements.
8. Hidden clues.
9. Contradictory statements.
10. One actual culprit.

The user investigates the case and identifies the person responsible.

---

# 2. PROJECT OBJECTIVES

The main objectives are:

1. Allow users to generate personalized mystery investigations using AI.
2. Generate logically connected fictional mysteries.
3. Create multiple types of AI-generated investigation evidence.
4. Provide an interactive investigation interface.
5. Allow users to examine suspects and evidence independently.
6. Challenge users to think critically and connect clues.
7. Evaluate the user's final suspect selection.
8. Explain the mystery solution using evidence-based reasoning.
9. Provide an engaging, game-like investigation experience.
10. Make the platform scalable enough to support additional mystery formats in the future.

---

# 3. TECHNOLOGY STACK

The project MUST use the MERN stack.

## 3.1 Frontend

| Technology        | Purpose                           |
| ----------------- | --------------------------------- |
| React.js          | Frontend application              |
| JavaScript (ES6+) | Frontend programming language     |
| HTML5             | Application structure             |
| CSS3              | Styling                           |
| Tailwind CSS      | UI styling and responsive layouts |
| React Router      | Client-side navigation            |
| Axios             | API communication                 |
| React Context API | Global application state          |
| Lucide React      | Icons                             |

## 3.2 Backend

| Technology               | Purpose                          |
| ------------------------ | -------------------------------- |
| Node.js                  | JavaScript runtime               |
| Express.js               | Backend framework                |
| JavaScript (ES6+)        | Backend programming language     |
| MongoDB                  | Database                         |
| Mongoose                 | MongoDB object modeling          |
| Google Gemini API        | AI mystery generation            |
| Google Generative AI SDK | Gemini integration               |
| JWT                      | Authentication                   |
| bcrypt                   | Password hashing                 |
| Multer                   | File handling, if required       |
| dotenv                   | Environment configuration        |
| Zod                      | Input and AI response validation |

## 3.3 AI Technology

**Primary AI Provider: Google Gemini**

Gemini will be responsible for:

- Understanding the user's scenario.
- Generating mystery stories.
- Creating fictional suspects.
- Assigning a hidden culprit.
- Generating suspect motives.
- Creating evidence and investigation clues.
- Generating conversations.
- Creating CCTV investigation descriptions.
- Creating witness statements.
- Generating misleading evidence.
- Evaluating the user's final verdict.
- Explaining the final investigation.

The backend must communicate with Gemini through a dedicated AI service layer.

The Gemini API key must NEVER be exposed in frontend code.

## 3.4 Optional AI Image Generation

The architecture should support future integration with an image-generation provider.

This can be used for:

- Suspect photographs.
- Crime scene photographs.
- Object photographs.
- Location images.
- Other visual investigation evidence.

Image generation is an optional extension and must not block the initial working version.

For the initial version, use AI-generated textual descriptions and clearly labelled illustrative visual evidence where actual image generation is unavailable.

## 3.5 Development Tools

- VS Code
- Git and GitHub
- Postman
- MongoDB Atlas
- Vercel (frontend deployment)
- Render (backend deployment)
- Google AI Studio (Gemini API access)

---

# 4. USER ROLES

The initial application will support one primary user role.

## 4.1 Registered User

A registered user can:

- Create an account.
- Log in.
- Generate mystery challenges.
- View generated investigations.
- Explore suspects.
- Examine evidence.
- Submit a final verdict.
- View investigation results.
- Access previous investigations.
- Delete their own investigation records.

## 4.2 Guest User (Optional)

A guest user can:

- Access the landing page.
- Explore a sample mystery.
- Understand how the platform works.

Guest investigation generation is optional and can be introduced later.

---

# 5. APPLICATION MODULES

The application consists of the following major modules.

1. Authentication Module.
2. Dashboard Module.
3. Mystery Creation Module.
4. AI Mystery Generation Engine.
5. Investigation Room Module.
6. Suspect Management Module.
7. Evidence Generation Module.
8. Evidence Investigation Module.
9. Final Verdict Module.
10. AI Evaluation Module.
11. Investigation History Module.

---

# 6. USER JOURNEY

The following is the complete expected user journey.

## STEP 1: Landing Page

When a user visits the website, they should see an attractive landing page.

The landing page should contain:

- Application logo and name.
- Navigation bar.
- Hero section.
- Project introduction.
- How it works section.
- Features section.
- Call-to-action button.
- Login and registration options.

Primary CTA:

"Start Your Investigation"

Clicking this button should redirect the user to authentication or the mystery creation page if already authenticated.

## STEP 2: Authentication

Users should be able to:

- Register using name, email, and password.
- Log in using email and password.
- Log out.
- Maintain authenticated sessions.

Passwords must be hashed using bcrypt.

JWT authentication must protect private application routes.

## STEP 3: Dashboard

After successful authentication, users should reach the dashboard.

The dashboard should display:

- Welcome message.
- Create New Mystery button.
- Previous investigations.
- Investigation status.
- Number of completed investigations.
- Recent investigation cards.

Each investigation card should display:

- Mystery title.
- Incident type.
- Creation date.
- Investigation status.
- View Investigation button.

## STEP 4: Create Mystery

This is the most important user input page.

The user should be able to provide:

**Required fields:**

1. Mystery Scenario:
   A text area where users describe the incident or story.

**Optional fields:**

2. Mystery Category:
   - Murder Mystery (fictional, non-graphic).
   - Theft.
   - Missing Person.
   - Corporate Espionage.
   - Secret Identity.
   - General Mystery.

3. Difficulty:
   - Easy.
   - Medium.
   - Hard.

4. Number of Suspects:
   - 3.
   - 4.
   - 5.
   - 6.

5. Investigation Theme:
   - Modern.
   - Historical.
   - Detective Noir.
   - Corporate.
   - Mystery Thriller.

The application must validate the input before sending it to the backend.

The user clicks:

"Generate Mystery"

A loading screen should appear while the AI creates the investigation.

## STEP 5: AI Mystery Generation

The backend sends the scenario and selected preferences to Gemini.

Gemini generates a complete mystery investigation.

The generated mystery MUST contain:

### A. Case Information

- Unique case ID.
- Mystery title.
- Case description.
- Incident type.
- Incident location.
- Fictional incident background.
- Investigation objective.

### B. Suspect Information

Every suspect must have:

- Unique suspect ID.
- Full name.
- Age.
- Occupation.
- Short biography.
- Relationship with the victim or incident.
- Possible motive.
- Claimed alibi.
- Personality description.
- Suspicion level.

Important:

Each suspect should have a believable background.

Not every suspect should appear equally suspicious.

At least one suspect must have misleading evidence against them.

### C. Hidden Solution

The AI must internally determine:

- Actual culprit.
- Real motive.
- How the incident happened.
- Important events leading to the incident.
- Evidence that establishes the culprit.
- Explanation of the culprit's actions.

CRITICAL REQUIREMENT:

The actual culprit and complete solution must NEVER be returned to the frontend during the investigation stage.

They must remain securely stored on the backend.

### D. Evidence Generation

The AI must generate multiple evidence items.

Each evidence item should contain:

- Unique evidence ID.
- Evidence title.
- Evidence category.
- Evidence description.
- Related suspect.
- Evidence discovery location.
- Evidence timestamp, where applicable.
- Investigation relevance.
- Whether the evidence is authentic, misleading, or incomplete.

Evidence should be logically connected to the mystery.

---

# 7. EVIDENCE TYPES

The evidence system is one of the most important features of AI Mystery Room.

The platform should support different evidence formats.

## 7.1 WhatsApp-Style Conversations

The AI generates fictional conversations between suspects.

Example:

Person A:
"Did you see what happened near the living room?"

Person B:
"I was outside the house. I didn't notice anything."

Person A:
"Are you sure? Someone saw you near the room."

The conversation should include:

- Sender name.
- Receiver name or group.
- Message content.
- Timestamp.
- Conversation context.

UI presentation:

Display conversations in a chat interface similar to messaging applications.

Important: Use fictional messaging data and original branding. Do not impersonate real users or access actual WhatsApp accounts.

## 7.2 CCTV Evidence

The platform should generate fictional CCTV investigation records.

Example:

Camera: Main Entrance.

Time: 8:45 PM.

Observation:
A person wearing a black jacket enters the building.

Time: 9:10 PM.

Observation:
The same person leaves through the side entrance.

The CCTV evidence can contain:

- Camera location.
- Recording timestamp.
- Observation.
- Person description.
- Relevant activity.
- Related suspect.

For the initial version, CCTV evidence can be represented using investigation reports and illustrative images.

Actual video generation is not mandatory.

## 7.3 Photographic Evidence

The system should support:

- Crime scene photographs.
- Object photographs.
- Location photographs.
- Suspect-related photographs.
- Damaged or missing objects.

Each image should have:

- Image title.
- Image description.
- Evidence ID.
- Investigation relevance.

All generated images must be clearly labelled as fictional AI-generated evidence.

## 7.4 Witness Statements

The AI generates statements from fictional witnesses.

Each statement includes:

- Witness name.
- Witness role.
- Statement.
- Time of observation.
- Related suspect.
- Reliability description.

Some witnesses may provide incomplete or misleading information.

## 7.5 Documents and Reports

Examples:

- Entry logs.
- Security reports.
- Personal notes.
- Emails.
- Receipts.
- Attendance records.
- Incident reports.

These should be presented as readable documents inside the investigation interface.

## 7.6 Physical Evidence

Examples:

- Missing keys.
- Broken objects.
- Footprints.
- Unusual fingerprints (fictional descriptions only).
- Personal belongings.
- Damaged locks.

The AI should generate descriptions and relationships between these clues.

---

# 8. INVESTIGATION ROOM UI

After the AI finishes generating the mystery, the user enters the Investigation Room.

This is the primary gameplay interface.

## 8.1 Investigation Layout

The interface should contain:

**Left Sidebar:**

- Case overview.
- Suspects.
- Evidence.
- Investigation notes.

**Main Content Area:**
Displays the currently selected investigation content.

**Right Sidebar:**

- Investigation progress.
- Suspect list.
- Evidence count.
- Submit Final Verdict button.

## 8.2 Case Overview Tab

Displays:

- Mystery title.
- Incident summary.
- Case background.
- Incident location.
- Investigation objectives.

## 8.3 Suspects Tab

Display suspects as individual cards.

Each card should show:

- Suspect name.
- Profile image or placeholder.
- Occupation.
- Relationship with the incident.
- Background.
- Stated alibi.
- Motive information.

The interface should not directly reveal the actual culprit.

## 8.4 Evidence Tab

Evidence should be displayed in an organized collection.

Evidence categories:

- Messages.
- CCTV Reports.
- Photographs.
- Witness Statements.
- Documents.
- Physical Evidence.

Users can click on individual evidence cards to open detailed evidence views.

## 8.5 Investigation Notes

Users should be able to write and save their own investigation notes.

Notes must be saved to the backend and associated with the relevant case and user.

## 8.6 Evidence Relationships

The interface should make it easy to navigate between evidence and related suspects.

For example:

A WhatsApp conversation mentions Suspect A.

Clicking Suspect A should open their profile.

This creates a connected investigation experience.

---

# 9. FINAL VERDICT SYSTEM

After examining the available evidence, the user can submit a final verdict.

The final verdict page should contain:

- Suspect selection.
- Reasoning text area.
- Submit Verdict button.

The user must select one suspect.

The reasoning field should allow the user to explain why they believe that person is responsible.

Example:

"I believe John is responsible because the CCTV report contradicts his alibi, and the messages indicate that he knew about the missing necklace."

Before submission, show a confirmation dialog.

The user should not be able to see the actual solution before submitting their verdict.

---

# 10. AI EVALUATION SYSTEM

After the user submits their verdict, the backend evaluates the answer.

Gemini receives:

- Actual culprit.
- User-selected suspect.
- User reasoning.
- Relevant evidence.
- Investigation solution.

Gemini generates an evaluation.

The evaluation should include:

1. Whether the selected suspect is correct.
2. Whether the user's reasoning is logically valid.
3. Important evidence supporting the actual culprit.
4. Contradictions in the user's investigation.
5. Explanation of the real motive.
6. Complete mystery resolution.

## 10.1 Evaluation Result

If the user selects the correct culprit:

Display:

"Case Solved!"

If the user selects the wrong culprit:

Display:

"Investigation Failed!"

Both results should provide constructive explanations.

## 10.2 Investigation Score

The application should generate a score out of 100.

Suggested scoring:

| Evaluation Criteria       | Weight |
| ------------------------- | -----: |
| Correct culprit selection |     60 |
| Evidence-based reasoning  |     30 |
| Logical explanation       |     10 |
| Total                     |    100 |

The final score must be calculated using backend logic.

Gemini can evaluate the quality of the reasoning, but the backend must independently verify the culprit selection.

## 10.3 Final Case Report

After evaluation, display:

- Final verdict.
- Correct culprit.
- Actual motive.
- Investigation timeline.
- Important evidence.
- Evidence connections.
- Explanation of misleading clues.
- User's score.
- Final case resolution.

The complete solution should only become accessible after verdict submission.

---

# 11. AI MYSTERY GENERATION ENGINE

This module handles all AI interactions.

The backend must contain a dedicated Gemini service.

Suggested structure:

backend/
src/
services/
gemini.service.js
mystery.service.js
evidence.service.js
evaluation.service.js

## 11.1 Mystery Generation Workflow

1. Receive user scenario.
2. Validate input.
3. Prepare Gemini prompt.
4. Send request to Gemini.
5. Receive structured JSON response.
6. Validate response using Zod.
7. Verify required suspects and evidence.
8. Verify that a valid culprit exists.
9. Store the mystery in MongoDB.
10. Return only the investigation-safe information to the frontend.

## 11.2 AI Output Requirements

Gemini MUST return structured JSON.

It must not return unstructured paragraphs when the backend expects structured mystery data.

The backend must validate:

- Required fields.
- Suspect count.
- Evidence count.
- Unique IDs.
- Valid suspect references.
- Culprit existence.
- Consistency of the mystery solution.

If the AI response is invalid, the backend should attempt controlled regeneration or return a meaningful error.

Never assume Gemini always returns valid output.

## 11.3 Mystery Logic Requirements

Every mystery must satisfy these conditions:

1. Exactly one canonical culprit.
2. At least three suspects.
3. At least five evidence items.
4. At least two meaningful clues supporting the actual culprit.
5. At least one red herring.
6. At least one contradiction between evidence and a suspect's statement.
7. A logically consistent timeline.
8. A clear motive.
9. A solution that can reasonably be deduced from the available evidence.

The system must not generate a mystery where the culprit is impossible to identify using the evidence provided.

---

# 12. DATABASE DESIGN

MongoDB will store application data.

Mongoose will define the database schemas.

## 12.1 User Collection

Fields:

- \_id
- name
- email
- passwordHash
- createdAt
- updatedAt

## 12.2 Mystery Collection

Fields:

- \_id
- userId
- title
- scenario
- category
- difficulty
- theme
- caseDescription
- incidentLocation
- suspects
- evidence
- solution
- status
- createdAt
- updatedAt

The solution object must contain:

- culpritId
- motive
- incidentExplanation
- actualTimeline
- evidenceReasoning

The solution must never be included in normal investigation API responses.

## 12.3 Suspect Schema

Fields:

- suspectId
- name
- age
- occupation
- biography
- relationship
- motive
- alibi
- personality
- suspicionLevel

## 12.4 Evidence Schema

Fields:

- evidenceId
- title
- category
- description
- relatedSuspectIds
- discoveryLocation
- timestamp
- authenticity
- investigationRelevance
- mediaUrl
- metadata

## 12.5 Investigation Notes Collection

Fields:

- \_id
- userId
- mysteryId
- content
- createdAt
- updatedAt

## 12.6 Verdict Collection

Fields:

- \_id
- userId
- mysteryId
- selectedSuspectId
- reasoning
- isCorrect
- reasoningScore
- finalScore
- AIExplanation
- submittedAt

## 12.7 Data Relationships

- One user can create multiple mysteries.
- One mystery contains multiple suspects.
- One mystery contains multiple evidence items.
- One mystery has one canonical culprit.
- One mystery can have one final verdict per user in the initial version.
- One mystery can have multiple investigation notes.

All private mystery data must be accessible only to its owner.

---

# 13. BACKEND API DESIGN

All APIs must use the `/api/v1` prefix.

## 13.1 Authentication APIs

| Method | Endpoint              | Purpose          |
| ------ | --------------------- | ---------------- |
| POST   | /api/v1/auth/register | Register user    |
| POST   | /api/v1/auth/login    | Login user       |
| GET    | /api/v1/auth/me       | Get current user |
| POST   | /api/v1/auth/logout   | Logout user      |

## 13.2 Mystery APIs

| Method | Endpoint                   | Purpose                        |
| ------ | -------------------------- | ------------------------------ |
| POST   | /api/v1/mysteries/generate | Generate new mystery           |
| GET    | /api/v1/mysteries          | Get user's mysteries           |
| GET    | /api/v1/mysteries/:id      | Get investigation-safe mystery |
| DELETE | /api/v1/mysteries/:id      | Delete mystery                 |

## 13.3 Evidence APIs

| Method | Endpoint                                   | Purpose               |
| ------ | ------------------------------------------ | --------------------- |
| GET    | /api/v1/mysteries/:id/evidence             | Get all evidence      |
| GET    | /api/v1/mysteries/:id/evidence/:evidenceId | Get specific evidence |

## 13.4 Notes APIs

| Method | Endpoint                            | Purpose                 |
| ------ | ----------------------------------- | ----------------------- |
| GET    | /api/v1/mysteries/:id/notes         | Get investigation notes |
| POST   | /api/v1/mysteries/:id/notes         | Create note             |
| PUT    | /api/v1/mysteries/:id/notes/:noteId | Update note             |
| DELETE | /api/v1/mysteries/:id/notes/:noteId | Delete note             |

## 13.5 Verdict APIs

| Method | Endpoint                      | Purpose                        |
| ------ | ----------------------------- | ------------------------------ |
| POST   | /api/v1/mysteries/:id/verdict | Submit final verdict           |
| GET    | /api/v1/mysteries/:id/result  | Get final investigation result |

All protected endpoints must require valid authentication.

The verdict endpoint must prevent duplicate submissions in the initial version.

The result endpoint must only return the solution after a verdict has been submitted.

---

# 14. FRONTEND PAGE STRUCTURE

The React application should contain the following pages:

1. Landing Page.
2. Registration Page.
3. Login Page.
4. Dashboard Page.
5. Create Mystery Page.
6. Mystery Generation Loading Page.
7. Investigation Room Page.
8. Suspect Details Page or Panel.
9. Evidence Details Page or Panel.
10. Investigation Notes Panel.
11. Final Verdict Page.
12. Investigation Results Page.
13. Profile Page.
14. Not Found Page.

## 14.1 Suggested Frontend Folder Structure

frontend/
src/
components/
common/
layout/
mystery/
suspects/
evidence/
investigation/
verdict/

    pages/
      LandingPage.jsx
      LoginPage.jsx
      RegisterPage.jsx
      DashboardPage.jsx
      CreateMysteryPage.jsx
      InvestigationPage.jsx
      ResultPage.jsx

    context/
      AuthContext.jsx

    services/
      api.js
      auth.service.js
      mystery.service.js
      verdict.service.js

    hooks/
    utils/
    assets/
    App.jsx
    main.jsx

---

# 15. BACKEND FOLDER STRUCTURE

backend/
src/
config/
db.js
env.js

    controllers/
      auth.controller.js
      mystery.controller.js
      evidence.controller.js
      notes.controller.js
      verdict.controller.js

    models/
      User.js
      Mystery.js
      InvestigationNote.js
      Verdict.js

    routes/
      auth.routes.js
      mystery.routes.js
      evidence.routes.js
      notes.routes.js
      verdict.routes.js

    middleware/
      auth.middleware.js
      error.middleware.js
      validate.middleware.js

    services/
      gemini.service.js
      mystery.service.js
      evidence.service.js
      evaluation.service.js

    validators/
      auth.validator.js
      mystery.validator.js
      verdict.validator.js

    utils/
      generateToken.js
      apiResponse.js

    app.js
    server.js

.env
package.json

---

# 16. UI/UX DESIGN REQUIREMENTS

## 16.1 Design Direction

The application should feel like a modern detective investigation platform.

The design should create a mysterious atmosphere without making the interface difficult to use.

Suggested visual direction:

- Dark background.
- Charcoal and deep navy surfaces.
- Muted gold highlights.
- White and grey typography.
- Red accents for suspicious elements.
- Subtle animations.
- Card-based layouts.
- Professional dashboard design.

## 16.2 Landing Page

The landing page should feel cinematic.

Include:

- Dark detective-themed background.
- Large heading: "Every Mystery Has a Secret."
- Supporting description.
- Start Investigating button.
- How It Works section.
- Feature cards.
- Sample mystery preview.

## 16.3 Investigation Interface

The investigation interface should resemble a detective's case-management workspace.

Use:

- Evidence cards.
- Suspect profiles.
- Case files.
- Timeline displays.
- Chat-style evidence.
- Document previews.
- Investigation progress indicators.

## 16.4 Responsive Design

The website must support:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

The investigation interface should adapt to smaller screens using collapsible sidebars and responsive evidence cards.

---

# 17. SECURITY REQUIREMENTS

Security is mandatory.

1. Gemini API keys must remain on the backend.
2. Passwords must be hashed using bcrypt.
3. JWT authentication must protect private APIs.
4. Users must only access their own mysteries.
5. Users must not access another user's investigation data.
6. The actual culprit must remain hidden before verdict submission.
7. The complete solution must never be exposed through frontend state or browser API responses before submission.
8. All user inputs must be validated.
9. AI-generated responses must be validated before database storage.
10. API rate limiting must prevent excessive AI requests.
11. Environment variables must be used for secrets.
12. CORS must be configured correctly.
13. Error messages must not expose internal server details.
14. All investigation media must be treated as fictional generated content.

---

# 18. ERROR HANDLING

The system must gracefully handle:

- Invalid user input.
- Invalid login credentials.
- Expired JWT tokens.
- MongoDB connection failure.
- Gemini API failure.
- Gemini rate limits.
- Invalid AI-generated JSON.
- Missing investigation records.
- Unauthorized requests.
- Duplicate verdict submissions.
- Network errors.
- Missing evidence.

Every API must return a consistent error response.

Example:

{
"success": false,
"message": "Unable to generate mystery. Please try again.",
"errorCode": "MYSTERY_GENERATION_FAILED"
}

Do not expose API keys, database credentials, or internal stack traces.

---

# 19. ENVIRONMENT VARIABLES

Backend `.env`:

PORT=5000

NODE_ENV=development

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GEMINI_API_KEY=your_gemini_api_key

CLIENT_URL=http://localhost:5173

The application must use environment-based configuration.

Never commit `.env` files to GitHub.

Provide a `.env.example` file with placeholder values.

---

# 20. PERFORMANCE REQUIREMENTS

1. The frontend should load quickly.
2. API responses should be optimized.
3. Database queries should use appropriate indexes.
4. Mystery generation should display a loading state.
5. Gemini calls should use reasonable timeouts.
6. Long-running generation should not block unrelated API requests.
7. Evidence images should be optimized.
8. Previous investigations should load efficiently.
9. Pagination should be supported for investigation history.

The initial version can use synchronous mystery generation with a clear loading interface. Background job processing can be introduced in a future version.

---

# 21. TESTING REQUIREMENTS

The project must include testing for important application functionality.

## Authentication Testing

- User registration.
- Duplicate email prevention.
- Login validation.
- Invalid password handling.
- Protected route access.

## Mystery Generation Testing

- Valid scenario submission.
- Invalid scenario rejection.
- Gemini API response handling.
- AI JSON validation.
- Correct suspect count.
- Culprit existence.
- Evidence consistency.
- Solution privacy.

## Investigation Testing

- Suspect information loading.
- Evidence loading.
- Evidence details.
- Investigation notes.
- Unauthorized access prevention.

## Verdict Testing

- Correct suspect selection.
- Incorrect suspect selection.
- Reasoning evaluation.
- Score calculation.
- Duplicate verdict prevention.
- Solution visibility after submission.

---

# 22. ACCEPTANCE CRITERIA

The project is considered successfully implemented when the following conditions are satisfied.

### Authentication

- Users can register and log in.
- Authentication persists correctly.
- Private pages are protected.

### Mystery Generation

- Users can enter a custom scenario.
- Gemini generates a complete mystery.
- The mystery contains the required number of suspects.
- The mystery includes multiple evidence formats.
- There is exactly one canonical culprit.
- The mystery is logically solvable.

### Investigation

- Users can view the case description.
- Users can explore every suspect.
- Users can examine evidence.
- Users can write investigation notes.
- The culprit remains hidden.

### Verdict

- Users can select one suspect.
- Users can submit their reasoning.
- The backend verifies the selected suspect.
- The AI evaluates reasoning.
- The final result is displayed correctly.

### Results

- The actual culprit is revealed.
- The motive is explained.
- Supporting evidence is displayed.
- Misleading evidence is explained.
- The investigation score is displayed.

### Security

- API keys are not exposed.
- User data is protected.
- Solution data is not exposed before verdict submission.
- Users cannot access other users' investigations.

---

# 23. DEVELOPMENT PHASES

Codex must implement the application incrementally.

Do not attempt to build the entire application in one step.

## PHASE 1: Project Setup

- Initialize React frontend.
- Initialize Express backend.
- Configure MongoDB.
- Configure environment variables.
- Set up frontend/backend communication.
- Establish folder structures.

Deliverable: Running MERN application.

## PHASE 2: Authentication

- Registration.
- Login.
- JWT authentication.
- Protected routes.
- User dashboard.

Deliverable: Working authentication system.

## PHASE 3: Mystery Creation

- Mystery creation form.
- Scenario validation.
- Difficulty selection.
- Category selection.
- Suspect count selection.

Deliverable: Working mystery creation interface.

## PHASE 4: Gemini Integration

- Configure Gemini API.
- Create mystery generation service.
- Design structured prompts.
- Generate suspects.
- Generate hidden solutions.
- Generate evidence.
- Validate AI output.
- Store generated mysteries.

Deliverable: Functional AI mystery generation engine.

## PHASE 5: Investigation Room

- Case overview.
- Suspect profiles.
- Evidence categories.
- Evidence details.
- Chat-style evidence.
- CCTV reports.
- Investigation notes.

Deliverable: Fully functional investigation interface.

## PHASE 6: Verdict System

- Suspect selection.
- Reasoning input.
- Verdict submission.
- Backend answer verification.
- AI reasoning evaluation.
- Score calculation.

Deliverable: Working investigation evaluation.

## PHASE 7: Results and History

- Final case report.
- Correct culprit reveal.
- Evidence explanations.
- Investigation score.
- Previous investigation history.

Deliverable: Complete investigation experience.

## PHASE 8: Testing and Deployment

- Fix bugs.
- Test APIs.
- Test authentication.
- Test AI generation.
- Test security.
- Optimize UI.
- Deploy frontend.
- Deploy backend.
- Configure production environment variables.

Deliverable: Production-ready application.

---

# 24. FUTURE ENHANCEMENTS

The following features are outside the initial development scope.

They may be implemented after the core application is working.

1. AI-generated suspect photographs.
2. AI-generated CCTV video clips.
3. Interactive crime scene exploration.
4. Drag-and-drop evidence connection board.
5. Multiplayer investigation mode.
6. Real-time collaborative detective investigations.
7. Time-limited investigation challenges.
8. Leaderboards.
9. Daily mystery challenges.
10. AI-powered hint system.
11. Multiple investigation endings.
12. Voice-based witness interrogation.
13. AI-generated interrogation conversations.
14. Advanced investigation analytics.

---

# 25. IMPORTANT DEVELOPMENT RULES FOR CODEX

This section is mandatory.

Codex must follow these rules throughout development.

## Rule 1: Follow This Specification

This document is the single source of truth.

Do not introduce major features or change the application architecture without updating the specification.

## Rule 2: MERN Stack Only

Use:

- MongoDB.
- Express.js.
- React.js.
- Node.js.
- JavaScript.

Do not replace the stack with Next.js, Python, Django, Flask, or other backend frameworks.

## Rule 3: Gemini Integration

Use Google Gemini as the primary AI provider.

All Gemini API calls must happen on the backend.

## Rule 4: Modular Architecture

Maintain separate components, controllers, services, models, routes, and middleware.

Avoid putting the entire application inside a single file.

## Rule 5: Structured AI Responses

AI-generated mysteries must follow a predefined JSON schema.

Validate all AI-generated responses before using them.

## Rule 6: Never Reveal the Culprit Early

The culprit and solution must remain private until the user submits their final verdict.

This is a critical application requirement.

## Rule 7: Build Incrementally

Complete one development phase at a time.

After completing each phase:

1. Verify the implementation.
2. Run the application.
3. Test the implemented functionality.
4. Fix errors.
5. Update the project documentation.
6. Proceed to the next phase.

## Rule 8: Do Not Use Fake Backend Functionality

Do not use hardcoded mystery results as a replacement for actual Gemini integration.

Temporary mock data is permitted only during frontend development and must be clearly separated from production functionality.

## Rule 9: Maintain Code Quality

- Use reusable components.
- Use meaningful variable names.
- Handle errors.
- Validate API inputs.
- Maintain consistent response formats.
- Avoid duplicated code.
- Keep secrets secure.

## Rule 10: Update Documentation

Maintain:

- README.md
- API documentation.
- Environment setup instructions.
- Database documentation.
- Development progress.

## Rule 11: Follow the Acceptance Criteria

Do not mark a phase as completed until its acceptance criteria have been tested.

## Rule 12: Do Not Introduce Unapproved Dependencies

Use the specified stack and dependencies wherever possible.

If an additional package is genuinely required, explain its purpose before introducing it.

---

# 26. FINAL PROJECT DEFINITION

AI Mystery Room is an AI-powered interactive detective investigation platform that transforms user-provided scenarios into fictional, evidence-driven mystery challenges.

Using the MERN stack and Google Gemini, the application dynamically generates suspects, motives, investigation evidence, misleading clues, and hidden solutions.

Users interact with the generated investigation through an immersive detective interface, examine evidence, connect clues, and submit their final verdict.

The AI evaluates the user's reasoning and reveals the actual mystery solution.

**Core Product Identity:**

"Your Story. Your Mystery. Your Investigation."

**Primary Technical Objective:**

Build a complete, functional, scalable AI mystery generation and investigation platform using the MERN stack and Google Gemini API.

**Final Development Principle:**

The application must be genuinely AI-powered, logically consistent, secure, interactive, and fully functional. It must not be merely a static website displaying predefined mystery stories.
