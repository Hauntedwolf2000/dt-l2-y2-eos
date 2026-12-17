// Level 2 Design Thinking, End of Skill. 18 questions in 6 ILMs of 3, in order (Recall, Application, HOTS).
// Content: sheet "L2DT YOL2", rows marked EoS, ILMs L2DT06 to L2DT11. Wording is unchanged; only the A/B/C labels,
// stray spaces and line breaks are removed. "correct" is the position of the right option as it appears in the sheet.
// Options are shuffled on screen (see order.js); every right answer has a fixed place so they are spread evenly.
const ILM_NAMES=[
  "Empathy Unlocked: Creative Solutions in Design Thinking",
  "Problem-Solving Toolkit: Exploring 4W1H",
  "Sketch & Structure: Wireframing for layouts",
  "Frames First: Designing Website Layouts",
  "Dream, Design, Deliver: Ideation & Prototyping",
  "Tracking problems: Analysing the Root Cause"
];
const R="Recall/Understand",A="Application",H="HOTS";
const QUESTIONS=[
  // L2DT06 Empathy Unlocked
  {ilm:0,thinking:R,type:"MCQ",question:"Which part of an empathy map records what users directly express during feedback?",
   options:["Section that records what users 'hear' around them","Section that captures statements users 'say'","Section that records ideas users 'think' silently"],correct:1},
  {ilm:0,thinking:A,type:"MCQ",question:"While mapping feedback, students note that users reported 'The instructions were confusing'. Where should this be placed?",
   options:["It should be placed in the section capturing what users say","It should be placed in the section capturing what users think","It should be placed in the section capturing what users feel"],correct:0},
  {ilm:0,thinking:H,type:"MCQ",question:"Students gathered rich empathy data but still can't define the core problem. Which action would best help them move forward?",
   options:["Identify a pattern within the data available","Prioritise the most frequent user needs","Organise data into clear separate sections"],correct:0},
  // L2DT07 4W1H
  {ilm:1,thinking:R,type:"MCQ",question:"What does the ‘Why’ question help designers understand in the 4W1H framework?",
   options:["Identifies the location of the problem","Identifies the time the problem occurs","Identifies the reason behind the problem"],correct:2},
  {ilm:1,thinking:A,type:"MCQ",question:"Students focus only on 'who' and 'where' but still don’t clearly understand the problem. Which question should they ask next?",
   options:["What exactly is the problem in this situation?","Why is this problem occurring in this case?","How can this problem be solved effectively?"],correct:0},
  {ilm:1,thinking:H,type:"MCQ",question:"Students answer all 4W questions but forget the 1H question. Which important step is missing?",
   options:["Planning how the solution will be carried out step by step","Defining who is affected and where the problem occurs","Identifying what the problem is and why it matters"],correct:0},
  // L2DT08 Sketch & Structure
  {ilm:2,thinking:R,type:"MCQ",question:"What does spatial design mainly focus on?",
   options:["It focuses on how space is arranged and used effectively","It focuses on how visual elements are arranged in the space","It focuses on how materials are used for building the space"],correct:0},
  {ilm:2,thinking:A,type:"MCQ",question:"Students are designing entry and exit points for a crowded space. What should they plan carefully?",
   options:["Adding signs to indicate the entry and exit areas","Bright colours to highlight pathways","Clear pathways to guide entry and exit flow"],correct:2},
  {ilm:2,thinking:H,type:"MCQ",question:"A hall has many entry points and visitors get confused. Which layout change would best improve navigation?",
   options:["Add a central help desk to guide visitors","Create one main route connecting key areas","Decorate entry areas to make them attractive"],correct:1},
  // L2DT09 Frames First
  {ilm:3,thinking:R,type:"MCQ",question:"What does good navigation help users do in a layout?",
   options:["It helps users find information across sections","It helps users move between different sections","It helps users view multiple sections at once"],correct:1},
  {ilm:3,thinking:A,type:"MCQ",question:"A layout has clear sections but users still feel confused. What should be improved?",
   options:["Connections between sections for smoother flow","Labels and navigation between sections for clarity","Visual hierarchy within sections for better focus"],correct:0},
  {ilm:3,thinking:H,type:"MCQ",question:"Students made a wireframe for a school event space. Which change would best improve movement and crowd flow?",
   options:["Place activity zones along a clear main pathway","Spread activities evenly across the entire hall","Keep empty spaces between all activity areas"],correct:0},
  // L2DT10 Dream, Design, Deliver
  {ilm:4,thinking:R,type:"MCQ",question:"What is the main goal of testing a prototype with users?",
   options:["To gather feedback and identify areas for improvement","To evaluate visual appeal and overall design quality","To confirm the design is ready without further changes"],correct:0},
  {ilm:4,thinking:A,type:"MCQ",question:"Students receive feedback that their packaging is convenient but not sustainable. What should they do next?",
   options:["Keep the design since it works well for users","Modify the design to balance usability and sustainability","Strengthen the packaging by adding more material layers"],correct:1},
  {ilm:4,thinking:H,type:"MCQ",question:"Two prototypes solve the same problem—one reusable and one single-use. Why is the reusable prototype a better choice?",
   options:["It reduces environmental impact when used many times","It is faster and lowers the cost of mass production","It requires fewer design decisions during development"],correct:0},
  // L2DT11 Tracking problems
  {ilm:5,thinking:R,type:"MCQ",question:"What does Root Cause Analysis mainly help identify in a problem?",
   options:["The main reason behind why the problem occurs","The number of people affected by the problem","The place where the problem is happening"],correct:0},
  {ilm:5,thinking:A,type:"MCQ",question:"Students find that group work often fails. Which step shows correct use of the 5 Whys technique?",
   options:["Identifying possible reasons based on initial observations","Asking repeated why questions to trace the root cause","Gathering feedback from students about group challenges"],correct:1},
  {ilm:5,thinking:H,type:"MCQ",question:"Students ask 'why' repeatedly but get different answers each time. What should they do next?",
   options:["Review evidence to identify the most likely root cause","Collect more data to validate and compare possible causes","Select the cause that appears most frequently in responses"],correct:1}
];
