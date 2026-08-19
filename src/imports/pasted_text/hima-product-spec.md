You are a senior product designer, UX researcher, frontend engineer, accessibility specialist, and education technology architect.

Build a production-quality MVP called:

HIMA

Tagline:
“Education na for everybody.”

HIMA is an inclusive, offline-first career discovery and guidance platform designed primarily for JSS 1–3 students (approximately ages 12–15) in underserved Nigerian public schools.

The initial pilot context is Jalingo, Taraba State, with Hausa as the primary local-language experience. The architecture must allow additional Nigerian languages to be added later.

IMPORTANT:
Do not build this as a generic career website.
Do not build it as a generic AI chatbot.
Do not make AI the centre of the product.

The core innovation is LAST-MILE ACCESS TO CAREER GUIDANCE.

HIMA should make career discovery accessible regardless of:
- internet connectivity
- device type
- language
- literacy level
- hearing ability
- visual ability
- access to professional counsellors

==================================================
1. PRODUCT VISION
==================================================

HIMA helps young students:

1. Understand themselves
2. Discover their interests and personal traits
3. Identify strengths
4. Explore careers
5. Understand what different careers involve
6. Understand relevant school subjects
7. Understand skills they can begin developing
8. Understand possible education/training pathways
9. Create a simple personal career pathway
10. Request guidance from a teacher/counsellor/mentor

The core student journey is:

DISCOVER ME
     ↓
ASSESSMENT
     ↓
UNDERSTAND MY STRENGTHS
     ↓
EXPLORE CAREERS
     ↓
MATCH CAREERS
     ↓
UNDERSTAND MY PATHWAY
     ↓
CREATE MY PLAN
     ↓
GET HUMAN GUIDANCE

==================================================
2. TARGET USER
==================================================

Primary user:

JSS 1–3 students
Age: approximately 12–15
Location: underserved Nigerian public schools
Initial geographic context: Jalingo, Taraba State
Initial language: Hausa

Typical user characteristics:

- May have limited internet access
- May share a phone with family members
- May use a low-end Android phone
- May have no personal smartphone
- May have limited digital literacy
- May prefer Hausa
- May have limited exposure to different career options
- May have limited access to professional career counsellors
- May be a first-generation tertiary applicant
- May have disabilities affecting hearing, vision, or reading

Design for a young learner.

Do NOT design the interface like an adult HR/career website.

==================================================
3. BRAND IDENTITY
==================================================

Brand name:
HIMA

Tagline:
Education na for everybody.

Primary brand colour:
ROYAL BLUE

Suggested primary:
#2563EB

Use a modern blue-based visual identity.

Supporting colours:
White
Very light blue backgrounds
Dark navy/charcoal for text
Green for successful progress
Orange/yellow sparingly for attention states
Red only for errors

The interface should feel:

- trustworthy
- youthful
- inclusive
- hopeful
- Nigerian/African
- modern
- simple
- friendly
- professional

Avoid excessive gradients.

Use rounded cards, generous spacing, large readable typography and friendly illustrations/icons.

Do not use excessive glassmorphism.

==================================================
4. DESIGN PRINCIPLES
==================================================

Design around these principles:

A. CHILD-FIRST
Every screen should be understandable to a 12–15 year old.

B. ACCESSIBILITY-FIRST
Accessibility is not an add-on.

C. OFFLINE-FIRST
The application should remain useful when internet connectivity disappears.

D. LOW-BANDWIDTH-FIRST
Keep pages lightweight.

E. LANGUAGE-FIRST
Hausa should be a first-class language.

F. HUMAN-CENTRED
Technology supports teachers/counsellors rather than replacing them.

G. PROGRESSIVE DISCLOSURE
Do not overwhelm users with information.

H. ONE CLEAR ACTION
Each screen should have a clear primary action.

==================================================
5. MAIN APPLICATION STRUCTURE
==================================================

Create these main areas:

PUBLIC / STUDENT

- Landing page
- Language selection
- Accessibility preferences
- Student onboarding
- Student dashboard
- Discover Myself
- Psychometric assessment
- Assessment results
- Career discovery
- Career details
- Career recommendations
- My Pathway
- My Action Plan
- Get Guidance
- My Progress
- Settings

COUNSELLOR

- Counsellor login
- Dashboard
- Students
- Student profile
- Assessment insights
- Guidance requests
- Career interest trends
- Resources

IVR

- IVR flow representation
- Hausa voice flow
- English voice flow
- Career discovery flow
- Guidance request flow

==================================================
6. LANDING PAGE
==================================================

Create a compelling landing page.

Hero:

HIMA

“Education na for everybody.”

Headline:

“Discover what you can become.”

Supporting text:

“HIMA helps students discover their strengths, explore careers and build pathways for the future — even when connectivity, language, device or accessibility create barriers.”

Primary CTA:

“Start Your Journey”

Secondary CTA:

“Explore Careers”

Show visual indicators:

✓ Works online
✓ Works offline
✓ Hausa voice support
✓ Accessible by design

Include a section:

“Career guidance shouldn't depend on your internet connection, device, language or ability.”

Include three feature cards:

DISCOVER
Understand your interests and strengths.

EXPLORE
Discover careers that may fit your interests.

PLAN
Build a simple pathway toward your goals.

==================================================
7. LANGUAGE EXPERIENCE
==================================================

Language selection should appear during onboarding.

Languages:

English
Hausa

Make Hausa prominent because it is the initial pilot language.

Architecture must support adding:

Yoruba
Igbo
Fulfulde
and other Nigerian languages later.

Do not hard-code language strings throughout components.

Create a proper translation/i18n structure.

Example:

/locales/en
/locales/ha

Use translation keys.

==================================================
8. ACCESSIBILITY ONBOARDING
==================================================

Ask:

“How can we make HIMA easier for you to use?”

Options:

- Larger text
- High contrast
- Screen reader support
- Voice instructions
- Captions
- Standard mode

Allow users to change these settings later.

Make all controls keyboard accessible.

Use semantic HTML.

Use proper ARIA labels.

Maintain sufficient colour contrast.

Never communicate important information using colour alone.

==================================================
9. STUDENT ONBOARDING
==================================================

Collect only necessary information.

Fields:

First name
Age
Class

Class options:

JSS 1
JSS 2
JSS 3

Optional:

School

Avoid collecting unnecessary sensitive information.

After onboarding:

“Welcome to HIMA, [Name] 👋”

==================================================
10. STUDENT DASHBOARD
==================================================

Create a friendly dashboard.

Header:

HIMA logo
Student name
Language
Accessibility
Offline status

Main greeting:

“Hi Aisha 👋”

Question:

“What would you like to discover today?”

Main cards:

1. Discover Myself
“Find your interests and strengths.”

2. Explore Careers
“Discover careers you may enjoy.”

3. My Pathway
“See how your interests connect to your future.”

4. Get Guidance
“Talk to someone who can help.”

Show progress:

“My HIMA Journey”

Example:

Discover Myself     ✓
Explore Careers     60%
My Pathway          20%

Bottom navigation:

Home
Discover
Careers
Pathway
Profile

==================================================
11. PSYCHOMETRIC ASSESSMENT
==================================================

This is a core feature.

Call it:

“Discover Myself”

Do not make it feel like an examination.

Introduction:

“There are no right or wrong answers. Just choose what feels most like you.”

The assessment should evaluate at least:

1. INTERESTS
2. PERSONAL TRAITS
3. CREATIVITY

The system should use the assessment responses to generate career recommendations.

IMPORTANT:
Do not claim that the assessment provides a clinical diagnosis or scientifically definitive career prediction.

It should be presented as a career exploration and self-discovery tool.

Use simple language suitable for JSS students.

Example questions:

INTERESTS:

“What do you enjoy doing?”

- Building or fixing things
- Helping people
- Drawing or creating
- Solving puzzles
- Working with computers
- Working with animals/plants
- Speaking or leading
- Working with numbers

PERSONAL TRAITS:

“When you face a difficult problem, what do you usually do?”

- Try different solutions
- Ask someone for help
- Keep trying until I solve it
- Think about it quietly first

CREATIVITY:

“You are given a box that is not being used. What would you rather do?”

- Turn it into something useful
- Draw on it
- Build something from it
- Use it for an experiment
- Think of many different uses

Make the assessment interactive.

One question per screen.

Show progress:

Question 4 of 15

Progress bar.

Allow:

Previous
Next

Include voice playback.

==================================================
12. ASSESSMENT ENGINE
==================================================

Create a simple scoring system.

Each answer should contribute points to dimensions such as:

Interest dimensions:
- Technology
- Health
- Science
- Agriculture
- Creative Arts
- Business
- Education
- Social/Public Service
- Engineering/Technical
- Environment

Trait dimensions:
- Problem solving
- Communication
- Leadership
- Empathy
- Persistence
- Curiosity
- Organisation
- Collaboration

Creativity dimensions:
- Idea generation
- Experimentation
- Design thinking
- Adaptability

Store results locally so the assessment can work offline.

After assessment completion, calculate the user's strongest dimensions.

Do not use random recommendations.

Recommendations should be based on the student's actual assessment scores.

==================================================
13. ASSESSMENT RESULTS
==================================================

Show:

“Here's what we discovered about you.”

Example:

Your strongest areas:

🧩 Problem Solving
█████████░

🎨 Creativity
████████░░

🤝 Helping Others
███████░░░

Then:

“You may enjoy exploring careers that involve these strengths.”

Show 3–5 recommended career areas.

For example:

Software Development
Engineering
Product Design
Architecture
Data Analysis

Do not say:

“You should become a Software Developer.”

Instead say:

“You may enjoy exploring Software Development.”

This avoids deterministic career claims.

==================================================
14. CAREER DISCOVERY
==================================================

Create career categories.

Categories:

Technology
Health
Engineering
Agriculture
Creative Arts
Business
Education
Science
Environment
Public Service
Skilled Trades

Career cards should show:

Career name
Short description
Relevant interests
Relevant strengths

Example:

SOFTWARE DEVELOPER

“Creates websites, apps and digital tools that solve problems.”

You may enjoy this if you like:

Problem solving
Technology
Creating things

==================================================
15. CAREER DETAILS
==================================================

Each career page should include:

Career title

What does this person do?

Why might you enjoy it?

Useful school subjects

Skills to develop

Possible education/training routes

Related careers

Real-world Nigerian context where appropriate

Example:

SOFTWARE DEVELOPER

What do they do?

“Software developers create digital tools such as websites, mobile apps and computer programs.”

Subjects to explore:

Mathematics
Computer Studies
English
Science

Skills:

Problem solving
Coding
Communication
Creativity

Pathways:

Secondary school
→ Further education/training
→ Skills development
→ Entry-level opportunities

==================================================
16. CAREER RECOMMENDATION ENGINE
==================================================

Recommendations must use:

- Interest scores
- Trait scores
- Creativity scores
- Student's selected interests

Calculate a compatibility score.

However, do NOT present the score as a scientifically validated probability.

Instead show:

“Strong match”
“Good match”
“Worth exploring”

Allow students to save careers.

==================================================
17. MY PATHWAY
==================================================

This is one of HIMA's most important differentiating features.

For a selected career, show:

MY PATHWAY

You are here:

JSS 1–3
↓
Build subject foundations
↓
Explore skills
↓
Further education/training
↓
Career preparation
↓
Future career

Example:

Career:
Software Developer

Relevant subjects:
Mathematics
Computer Studies
English

Skills to explore:
Coding
Problem solving
Communication

Next steps:

1. Strengthen Mathematics
2. Explore beginner coding
3. Build a small digital project

Allow students to save the pathway.

==================================================
18. PERSONAL ACTION PLAN
==================================================

Allow the student to create simple goals.

Example:

“My next goal”

☐ Learn basic coding
☐ Improve Mathematics
☐ Talk to my teacher
☐ Explore another technology career

Show progress.

Keep this simple.

==================================================
19. GET GUIDANCE
==================================================

HIMA should clearly communicate:

“Technology doesn't replace the counsellor.”

Provide:

Talk to Teacher
Request Counsellor
Find Mentor
Listen to Guidance

Allow student to submit:

“I need help understanding…”

Categories:

Career choice
School subjects
Education pathway
Skills
Other

==================================================
20. COUNSELLOR DASHBOARD
==================================================

Create a separate counsellor interface.

Dashboard metrics:

Total Students
Completed Assessments
Students Requesting Guidance
Students Needing Follow-up

Show:

Student name
Class
Top interests
Top strengths
Selected career interests
Guidance request

Example:

Aisha Mohammed
JSS 2

Top strengths:
Problem Solving
Creativity

Career interests:
Technology
Engineering

Guidance request:
“Which subjects should I focus on?”

Counsellor can:

View student
Add guidance note
Mark request as resolved
Schedule follow-up

IMPORTANT:
Do not expose unnecessary student information.

==================================================
21. OFFLINE-FIRST FUNCTIONALITY
==================================================

This is a core technical requirement.

The application must behave as an installable Progressive Web App.

Implement:

Service Worker
Cache-first strategy for core static assets
Local storage or IndexedDB
Offline detection
Local assessment storage
Local career content
Local pathway storage
Sync when internet returns

The following should work offline:

- Student onboarding
- Discover Myself assessment
- Assessment results
- Saved careers
- Career information already cached
- My Pathway
- Action plan
- Progress

When connection returns:

Synchronize locally stored data.

Show a clear status:

🟢 Online

or

🟠 Offline

Example:

“You're offline. Don't worry — you can continue using HIMA.”

==================================================
22. LOW-BANDWIDTH DESIGN
==================================================

Optimize aggressively for weak networks.

Requirements:

- Minimal JavaScript
- Optimized images
- Lazy loading
- Compressed assets
- Avoid unnecessary animations
- Avoid autoplay video
- Avoid large background images
- Cache essential resources
- Use system fonts where possible
- Lightweight SVG icons
- Minimize API calls

The application should feel fast on low-end Android devices.

==================================================
23. IVR
==================================================

There is NO USSD.

Do not mention USSD anywhere.

HIMA must support an IVR concept for students without smartphones.

IVR should allow a basic-phone user to call a HIMA number and navigate through voice prompts.

Main IVR flow:

CALL HIMA
↓
Welcome
↓
Language selection
1 Hausa
2 English
↓
Main Menu

1 Discover Myself
2 Explore Careers
3 My Pathway
4 Request Guidance

Example Hausa welcome:

“Barka da zuwa HIMA.”

Provide a clearly labelled prototype/demo IVR flow.

The actual telecommunications backend may be mocked for the MVP.

If building a frontend prototype, create an IVR simulator that allows judges to experience the flow.

==================================================
24. VOICE AND HAUSA
==================================================

Hausa is a first-class language.

Provide Hausa translations for the core student journey:

Welcome
Navigation
Assessment
Assessment instructions
Career categories
Career descriptions
Pathway instructions
Guidance requests

Provide text-to-speech controls where browser/device support exists.

Voice button:

🔊 Listen

The architecture should make it possible to connect to a proper Hausa voice/IVR provider later.

Do not pretend browser speech synthesis is a production Hausa IVR system.

Clearly separate:

MVP prototype voice capability

from

future production IVR infrastructure.

==================================================
25. DEAF ACCESSIBILITY
==================================================

Include accessibility for deaf students.

Where audio/video content exists:

Provide real-time captions or text transcripts.

Never make audio the only way to receive information.

All voice instructions should have equivalent text.

==================================================
26. BLIND / LOW-VISION ACCESSIBILITY
==================================================

Implement:

Semantic HTML
ARIA labels
Keyboard navigation
Screen-reader compatibility
Logical heading hierarchy
Focus indicators
Alt text
High contrast
Scalable text
Accessible buttons

Do not rely on icons alone.

==================================================
27. RESPONSIVE DESIGN
==================================================

The application must work on:

Small Android phones
Large smartphones
Tablets
Laptops
Desktop

Design mobile-first.

The UI must gracefully adapt to different screen sizes.

==================================================
28. TECHNICAL STACK
==================================================

Use a modern lightweight stack.

Preferred:

React
TypeScript
Vite or Next.js
Tailwind CSS
PWA support
IndexedDB for offline data
LocalStorage where appropriate

Use reusable components.

Structure the project cleanly.

Example:

src/
  components/
  pages/
  features/
    assessment/
    careers/
    pathway/
    guidance/
    ivr/
  data/
  locales/
    en/
    ha/
  hooks/
  services/
  utils/

==================================================
29. DATA ARCHITECTURE
==================================================

Create realistic seed data.

Include at least:

30 career profiles

Each career should have:

id
name
hausaName if available
category
description
interests
traits
creativity
subjects
skills
pathway
relatedCareers

Create at least:

15 assessment questions.

Use a structured JSON/data layer so the assessment and career recommendation engine can be modified easily.

==================================================
30. DEMO DATA
==================================================

Create a demo student:

Name:
Aisha

Age:
13

Class:
JSS 2

Language:
Hausa

Use this demo account/data to make the prototype easy to demonstrate.

==================================================
31. OFFLINE DEMO MODE
==================================================

Add a developer/demo toggle that allows the hackathon team to simulate:

ONLINE

and

OFFLINE

When OFFLINE is enabled:

Display:

“Offline Mode”

Disable features that genuinely require a backend.

Keep:

Assessment
Career discovery
Saved careers
Pathway
Action plan

working.

This is important for the hackathon demonstration.

==================================================
32. EMPTY STATES
==================================================

Design thoughtful empty states.

Example:

No saved careers:

“You haven't saved a career yet.”

[Explore Careers]

No pathway:

“Choose a career to start building your pathway.”

No guidance requests:

“You don't have any active guidance requests.”

==================================================
33. ERROR HANDLING
==================================================

Do not show technical errors to students.

Instead use friendly messages.

Example:

“We couldn't connect right now, but your progress is safe.”

“Your progress has been saved on this device.”

==================================================
34. SECURITY AND PRIVACY
==================================================

Because the users are minors:

Minimize data collection.

Do not collect unnecessary personal information.

Do not expose student data publicly.

Do not include unnecessary tracking.

Do not make assessment results publicly visible.

Clearly indicate that HIMA is a guidance/exploration tool, not a professional psychological diagnosis.

==================================================
35. MVP PRIORITY
==================================================

Do not overbuild.

PRIORITY 1:

Student onboarding
Language
Accessibility
Assessment
Assessment scoring
Career recommendations
Career details
Pathway
Offline mode

PRIORITY 2:

Hausa localization
Voice playback
Guidance request
Counsellor dashboard

PRIORITY 3:

IVR simulator
Advanced analytics
Mentorship
Additional languages

Build the core experience first.

==================================================
36. UI QUALITY
==================================================

The finished application must NOT look like a generic AI-generated dashboard.

Use:

- strong spacing
- consistent component hierarchy
- clear typography
- thoughtful empty states
- beautiful cards
- accessible forms
- responsive layouts
- consistent iconography
- meaningful microcopy
- Nigerian context

Make it feel like a real startup product.

==================================================
37. FINAL DEMO FLOW
==================================================

The finished MVP must allow us to demonstrate this story:

1. Open HIMA
2. Select Hausa
3. Set accessibility preference
4. Create student profile
5. Start “Discover Myself”
6. Complete assessment
7. View strengths
8. Receive career recommendations
9. Open a career
10. See subjects and skills
11. Build pathway
12. Save action plan
13. Request guidance
14. Switch to Offline Mode
15. Demonstrate that assessment/career/pathway still work
16. Open IVR simulator
17. Demonstrate Hausa voice journey
18. Show counsellor dashboard

==================================================
38. IMPORTANT PRODUCT POSITIONING
==================================================

HIMA is NOT:

- just an AI chatbot
- just a psychometric test
- just a career directory
- just an education website
- just an offline application

HIMA IS:

An inclusive last-mile career guidance ecosystem.

Its differentiation is the combination of:

PERSONALISED DISCOVERY
+
CAREER EXPLORATION
+
PATHWAY MAPPING
+
OFFLINE-FIRST ACCESS
+
IVR/VOICE ACCESS
+
HAUSA LANGUAGE
+
ACCESSIBILITY
+
HUMAN COUNSELLOR SUPPORT

The key message:

“Most career platforms are designed around the learner who can already access them.

HIMA is designed around the learner who cannot.”

==================================================
39. DEVELOPMENT INSTRUCTION
==================================================

First build the complete student experience.

Then build the counsellor dashboard.

Then build the IVR simulator.

Use mock/local data where backend services are not yet available.

Do not leave buttons that do nothing.

If a production API is unavailable, create a realistic mock implementation.

Ensure the application can run locally.

Ensure there are no TypeScript errors.

Ensure there are no broken routes.

Ensure the responsive layout works.

Ensure offline functionality can be demonstrated.

At the end, provide:

1. Project structure
2. Setup instructions
3. How to run locally
4. How to test offline mode
5. How to test Hausa
6. How to test the assessment
7. How to demonstrate the IVR simulator
8. How to access the counsellor dashboard

Build HIMA as if it will be presented to hackathon judges tomorrow.
Prioritize a polished, working MVP over unnecessary features.