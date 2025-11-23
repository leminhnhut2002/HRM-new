// ====== Ngân hàng câu hỏi (demo) ======
const questions = [
    {
    question: "Hãy chọn 3 đáp án đúng: When creating a pay package for a role, an HR professional will consider the total compensation. What does this total compensation include?",
    options: ["Wages or salary", "Incentives", "Benefits", "Outside income"],
    correct: [0,1,2]
  },
  {
    question: "Which of the following is NOT one of the standard checks organizations use before hiring candidates?",
    options: ["Nationality check", "Credit check", "Criminal check", "Motor vehicle check"],
    correct: [0]
  },
  {
    question: "What type of background check would an organization use to determine if an application is suitable to work with children or be a security guard?",
    options: ["Criminal record check", "Motor vehicle record check", "Credit check", "Medical check"],
    correct: [0]
  },
  {
    question: "An HR professional creates a training program in which employees learn individual tasks and concepts and then teach the concepts to others in the group. Which type of learning structure does this refer to?",
    options: ["Cooperative learning", "Simulated learning", "Competitive learning", "Independent learning"],
    correct: [0]
  },
  {
    question: "According to OSHA, which of the following is one thing that businesses with more than ten employees are required to do?",
    options: ["Maintain complete and accurate records of work-related illnesses and injuries", "Conduct monthly safety inspections and submit reports", "Conduct weekly fire drills", "Share yearly records of existing and previous employees"],
    correct: [0]
  },
  {
    question: "An HR manager uses talent management systems to automate compensation management. What does compensation management involve?",
    options: ["The legal requirements, pay equity within an organization, and competitive pay within an industry", "Ensuring employees know what they need to do to achieve the organization's goals", "What training, education, and experience those employees will need to occupy executive roles in the organization", "The performance review process across each department in an organization"],
    correct: [0]
  },
  {
    question: "Hãy chọn 3 đáp án đúng: Which of the following are the most common types of childcare benefits an organization might offer?",
    options: ["Assistance finding information", "Vouchers or discounts", "Onsite care", "Tutoring services"],
    correct: [0,1,2]
  },
  {
    question: "Fill in the blank: A ______ can be used to assess the economic feasibility of a training program by comparing the total expense associated with the training program to the outcomes derived from the program.",
    options: ["cost-benefit analysis", "training experience", "SMART goal", "Feedback form"],
    correct: [0]
  },
  {
    question: "Fill in the blank: A ______ is a mandatory suspension from work.",
    options: ["furlough", "lay off", "divestiture", "leave of absence"],
    correct: [0]
  },
  {
    question: "An HR team analyzes potential threats to an organization and develops strategies to prevent those threats from causing harm. What process is the HR team following?",
    options: ["Risk management", "Project management", "Employee assessment", "Hazard prevention"],
    correct: [0]
  },
  {
    question: "An organization outlines its reporting structure and key roles in a manual. What is this manual referred to as?",
    options: ["Employee handbook", "Company guide", "Company directory", "Employee spec sheet"],
    correct: [0]
  },
  {
    question: "Which of the following help organizations create and maintain an inclusive and diverse workplace?",
    options: ["Targeted recruiting", "Team-building activities", "Designate diversity to one department", "Encourage employees to conform"],
    correct: [0]
  },
  {
    question: "An organization creates a few salary groups with a large difference between the minimum and maximum pay levels. What is this pay structure known as?",
    options: ["Broadbanding", "Red Circle Pay Rate", "Linear compensation", "Hierarchical pay"],
    correct: [0]
  },
  {
    question: "What term describes the legislation and policies that require all employees be treated the same regardless of race, national origin, age, religion, or sex?",
    options: ["Equal Employment Opportunity (EEO)", "Health Insurance Portability and Accountability Act (HIPAA)", "Federal Trade Commission (FTC)", "Employee Assistance Program (EAP)"],
    correct: [0]
  },
  {
    question: "When defining HR goals, which of the following is most important to remember?",
    options: ["HR goals should align with the overall organizational goals", "HR goals should focus on reducing the number of employees", "HR goals should align with the organization's marketing goals", "HR goals should prioritize gender equality above all else"],
    correct: [0]
  },
  {
    question: "You need to hire a new employee that does not currently work at your organization. What type of recruitment should you use?",
    options: ["External recruitment", "Internal recruitment", "In-house recruitment", "Intra-team advancement"],
    correct: [0]
  },
  {
    question: "An organization offers childcare benefits in the form of a subsidy for employees who have been at the company for a certain amount of time. What childcare benefits do they offer?",
    options: ["Vouchers or discounts", "Unlimited vacation days", "A monthly stipend", "Childcare account"],
    correct: [2]
  },
  {
    question: "Which type of training includes policies and procedures related to unconscious bias and cultural sensitivity?",
    options: ["Diversity and inclusion training", "Code of conduct/ethics training", "Morality/self-discovery training", "Health and safety training"],
    correct: [0]
  },
  {
    question: "What is the agreed upon compensation given to an employee when they join a company?",
    options: ["Base pay", "Bonus pay", "Joining fee", "New hire pay"],
    correct: [0]
  },
  {
    question: "An HR team manages employees' pay and additional offerings. What type of tasks would the HR team typically perform to manage pay and additional offerings?",
    options: ["Establish and maintain compensation and benefits programs for all employees", "Recruit and select new employees", "Facilitate performance management and appraisal systems", "Resolve conflicts among staff members"],
    correct: [0]
  },
  {
    question: "Which type of incentive pays employees a percentage of sales?",
    options: ["Commission", "Annual bonus", "Stock options", "Overtime pay"],
    correct: [0]
  },
  {
    question: "An employee earns a red circle pay rate. What does this mean?",
    options: ["The employee is paid above the maximum compensation for their salary range", "The organization pays employees appropriate compensation based on qualifications and performance", "The employee has insufficient skills or experience", "The employee's pay falls within the pay range for employees with comparable skills and experience"],
    correct: [0]
  },
  {
    question: "Which statement best describes the difference between training and development?",
    options: ["Training focuses on increasing knowledge and skills, and development focuses on sharpening professional skills for future performance.", "Training focuses on long-term growth, and development focuses on immediate skills shortages.", "Training focuses on new employees and development focuses on experienced employees.", "Training is performed in-house while development is performed by an external party."],
    correct: [0]
  },
  {
    question: "What is hostile work environment harassment?",
    options: ["When coworkers or supervisors engage in unwelcome sexually charged behavior making the workplace atmosphere intimidating, unpleasant, or offensive.", "When coworkers or supervisors hire and promote their friends and family.", "When coworkers or supervisors date each other and proceed to discuss their relationship with friends at work.", "When coworkers or supervisors make more money than other people in a similar position with similar responsibilities."],
    correct: [0]
  },
  {
    question: "While creating a code of ethics for an organization, which of the following should you include?",
    options: ["The organization's social responsibilities and obligations", "The organization's financial expectations and budgeting strategies", "Employee vacation and time-off policies", "An organization's sales targets and performance metrics"],
    correct: [0]
  },
  {
    question: "True or false: A manager should always wait for the victim of sexual harassment to come forward themselves.",
    options: ["True", "False"],
    correct: [1]
  },
  {
    question: "Which of the following benefits allows employees to work from somewhere other than an office, usually their home?",
    options: ["Remote work", "Volunteer time off", "FMLA", "Employee assistance programs"],
    correct: [0]
  },
  {
    question: "Fill in the blank: Organizations can contain costs by shifting to a _____ benefits package, where employees can opt for more paid time off, or other benefits that are less costly than healthcare, in lieu of participating in the organization's health insurance plan.",
    options: ["cafeteria-style", "randomized", "a la carte", "Customizable"],
    correct: [0]
  },
  {
    question: "Which of the following is where an employee's misbehavior, and any corrective conversations or actions are documented.",
    options: ["Disciplinary records", "Managerial hearings", "Punishment appeals", "Performance reports"],
    correct: [0]
  },
  {
    question: "Hãy chọn 2 đáp án đúng: You are an HR professional responsible for implementing an organization's anti-harassment and discrimination training program. What does the training program entail?",
    options: ["Preventing and responding to unfair treatment based on gender, race, beliefs, or other characteristics", "Protecting sensitive information and preventing data breaches", "Ensuring workplace health and safety when handling hazardous materials", "Addressing unconscious bias and cultural sensitivity, and promoting inclusivity"],
    correct: [0,3]
  },
  {
    question: "Fill in the blank: In ______ training; a manager or another experienced team member provides real-time instruction on a specific topic.",
    options: ["on-the-job", "self-paced", "external", "Mandatory"],
    correct: [0]
  },
  {
    question: "What are the two most commonly used pay periods used for employee compensation?",
    options: ["Weekly and bi-weekly", "Hourly and annually", "Daily and quarterly", "Monthly and bi-monthly"],
    correct: [0]
  },
  {
    question: "Hãy chọn 3 đáp án đúng: An HR manager designs engaging learning experiences for employees. What formats might they consider to engage employees and improve their knowledge retention?",
    options: ["Role-playing exercises", "Gamification", "Team-building activities", "Lectures"],
    correct: [0,1,2]
  },
  {
    question: "Fill in the blank: A _______ is the process of helping people complete tasks to the best of their abilities, which begins by defining a job, and ends when an employee leaves the organization.",
    options: ["Performance management system", "Performance engagement system", "Performance manipulation strategy", "Performance engagement survey"],
    correct: [0]
  },
  {
    question: "When would an organization consider group incentive pay?",
    options: ["When it is difficult to measure individual employee performance", "When employees manage their work without supervision", "When the organization wants to reward employees solely based on seniority", "When the organization wants to measure managers' performance"],
    correct: [0]
  },
  {
    question: "Which of the following metrics in training can be described as 'a comparison of profit versus loss in relation to a particular investment'?",
    options: ["Return on investment", "Learner engagement", "Cost per investment", "Training experience satisfaction"],
    correct: [0]
  },
  {
    question: "An organization offers employees career development opportunities including coaching to learn skills to grow their careers. What type of career development tool does this refer to?",
    options: ["Mentorship", "Promotion", "Subsidized education", "Job Rotation"],
    correct: [0]
  },
  {
    question: "An HR team introduces team meetings as part of an organization's communication strategy. What role do team meetings play in this process?",
    options: ["Meetings bring employees together to discuss updates, share insights, and align efforts toward shared goals.", "Team meetings allow employees to socialize and discuss personal matters, such as hobbies and weekend plans.", "Team meetings celebrate employees' achievements and milestones, such as birthdays and anniversaries.", "Meetings provide employees with training and development opportunities to enhance their personal hobbies outside of work."],
    correct: [0]
  },
  {
    question: "Which of the following rating systems is based on the extent to which employees meet their personal performance goals?",
    options: ["Management by Objectives system", "BARS appraisal system", "BOS scale", "Critical incident method"],
    correct: [0]
  },
  {
    question: "Hãy chọn 3 đáp án đúng: An HR Manager plans a training program for employees with diverse learning styles. They identify employees who are tactile or kinesthetic learners and aim to ensure that the training methods are effective for this specific group of employees. Which training method works best for tactile or kinesthetic learners?",
    options: ["Movement-based learning tools like virtual reality", "Physical props, like puzzles", "Group activities, such as team-building exercises", "Handouts, books, and articles with illustrations"],
    correct: [0,1,2]
  },
  {
    question: "Hãy chọn 2 đáp án đúng: Which of the following actions are considered unfair labor practice when employees decide to unionize?",
    options: ["Making promises on the condition that employees don't unionize", "Asking employees about their reasons for unionizing", "Creating a positive work environment", "Offering employees' performance-based bonuses"],
    correct: [0,1]
  },
  {
    question: "An employee suffers from an injury that is unrelated to their work. What benefit are they eligible for?",
    options: ["Disability benefits", "Family and Medical Leave Act (FMLA)", "Wage and hour", "Workers' compensation"],
    correct: [0]
  },
  {
    question: "Which of the following methods allows HR to collect feedback from employees?",
    options: ["Exit interview", "Social media reviews", "Employee hotlines", "Team building activities"],
    correct: [0]
  },
  {
    question: "When an employee joins an organization, the HR team places them on payroll, signs them up for benefits, and introduces them to the organization's culture. What is this process known as?",
    options: ["Onboarding", "Orientation", "Company culture", "Welcoming"],
    correct: [0]
  },
  {
    question: "Fill in the blank: A ........... is a group brought together to research problems and recommend solutions.",
    options: ["task force", "weekly employee meeting", "employee group", "work committee"],
    correct: [0]
  },
  {
    question: "Which of the following employee types has meaningful connections with their manager and coworkers, feels valued as a member of the organization, and has an emotional commitment to the organization's success?",
    options: ["Engaged employee", "Satisfied employee", "Well-compensated employee", "New employee"],
    correct: [0]
  },
  {
    question: "An HR manager sends a candidate an offer letter, and the candidate requests a change to the initial offer. What is the candidate doing?",
    options: ["Extending the notice period", "Declining the job offer", "Requesting information about the role", "Making a counteroffer"],
    correct: [3]
  },
  {
    question: "A hiring team determines a reservation price before sending candidates an offer letter. What does the reservation price indicate?",
    options: ["The candidate's preferred compensation package", "The maximum amount of hours the candidate can work", "The highest possible benefits or salary they can offer a candidate", "The candidate's skills and previous work experience"],
    correct: [2]
  },
  {
    question: "An HR manager sends a candidate a legally binding document that includes their salary, benefits, and scope of duties. What did they send?",
    options: ["Employment contract", "Job description", "Offer letter", "Termination letter"],
    correct: [0]
  },
  {
    question: "True or False: Adult learning is generally conceptual and theoretical, avoiding skills-based, practical education.",
    options: ["True", "False"],
    correct: [1]
  },
  {
    question: "Which of the following is a best practice when offering employees benefits?",
    options: ["Offering a comprehensive package that includes employee benefits, family-friendly benefits, and employee assistance programs", "Offering only basic healthcare benefits without any additional employee perks", "Offering benefits to select groups of employees based on seniority or job position", "Prioritizing monetary benefits instead of non-monetary benefits such as work-life balance initiatives"],
    correct: [0]
  },
  {
    question: "Which of the following is a category of employee personal files?",
    options: ["Payroll administration", "Employee benefits", "Performance reviews", "Disciplinary hearings"],
    correct: [0]
  },
  {
    question: "Hãy chọn 3 đáp án đúng: Which of the following would you typically include in an employment contract?",
    options: ["Length of employment", "Conditions under which an employee may be fired", "Non-cash compensation and perks", "Company mission statement"],
    correct: [0,1,2]
  },
  {
    question: "Hãy chọn 2 đáp án đúng: Which of the following are some of the benefits of the performance appraisal process?",
    options: ["Reinforce good behavior", "Provide constructive criticism", "Set new expectations", "Give the employee their end-of-year rating"],
    correct: [0,1]
  },
  {
    question: "Which of the following tasks would an organization's finance and accounting team fulfill?",
    options: ["Provide managers with the information they need to allocate resources", "Manages employee rewards and compensation packages", "Develops marketing strategies and promotional campaigns", "Handle inventory management and supply chain logistics"],
    correct: [0]
  },
  {
    question: "Hãy chọn 3 đáp án đúng: An organization motivates its employees by offering them raises. Which of the following are raises the organization may provide to their employees?",
    options: ["Annual raises", "Performance-based raises", "Merit increases", "Profit-sharing bonuses"],
    correct: [0,1,2]
  },
  {
    question: "Hãy chọn 2 đáp án đúng: Employers can offer optional health-related benefits. These benefits can include dental, vision, and which of the following?",
    options: ["Life insurance", "Disability insurance", "Car insurance", "Renters' insurance"],
    correct: [0,1]
  },
  {
    question: "Hãy chọn 2 đáp án đúng: An HR professional creates an employment contract template for all future employees. Which of the following would they include in the contract?",
    options: ["Disability or death of employee clauses", "Corporate social responsibility initiatives", "Company registration information", "Common restrictive clauses"],
    correct: [0,3]
  },
  {
    question: "Hãy chọn 3 đáp án đúng: Which of the following should be included in an employee handbook?",
    options: ["Conduct expectations", "Vision and mission statements", "Disclaimer", "Employees' personal emails"],
    correct: [0,1,2]
  },
  {
    question: "Hãy chọn 3 đáp án đúng: Which of the following should be included in an employee handbook?",
    options: ["Detailed compensation policies", "Employee contracts", "Work holidays and time off", "Overview of benefits"],
    correct: [0,2,3]
  },
  {
    question: "Hãy chọn 3 đáp án đúng: An HR rep creates a communication strategy with the aim of effectively sharing information such as the company's values and ethics. Which three primary delivery methods should they include?",
    options: ["An employee handbook", "Email", "Training", "Social media"],
    correct: [0,1,2]
  },
  {
    question: "Hãy chọn 3 đáp án đúng: An HR manager aims to onboard new hires and provide them with the necessary resources. What questions should they consider before creating an onboarding plan?",
    options: ["What is the employee's salary?", "What is HR's role in the process?", "How should new employees feel?", "What should new employees know about the organization's culture and atmosphere?"],
    correct: [1,2,3]
  },
  {
    question: "Which of the following refers to a face-to-face interview with employees about why they continue to work with an organization?",
    options: ["Stay interview", "Succession interview", "Tenure interview", "Panel interview"],
    correct: [0]
  },
  {
    question: "What happens during the maintenance stage of a career lifecycle?",
    options: ["Individuals reach a point in their careers where their talent is optimized", "Individuals assess their values, interests, preferences, and available career opportunities", "Individuals consider leaving their organization and finding different work", "Individuals identify the type of work they would like to pursue"],
    correct: [0]
  },
  {
    question: "Why is succession planning considered a tactic for retaining employees?",
    options: ["It offers employees training and development and a bonus for training they complete", "It helps build an organization's culture and encourages external candidates to apply for positions within the organization", "It helps create a career path for highly valued employees by presenting career opportunities within an organization", "It offers managers time off from onboarding new employees and allows them to be more productive"],
    correct: [2]
  },
  {
    question: "True or False: Employee coaching can help employees achieve professional goals by developing their skills and knowledge.",
    options: ["True", "False"],
    correct: [0]
  },
  {
    question: "An HR manager includes a clause in an employment contract stating that an employee cannot approach the organization's customers, vendors, or employees for a specified time after leaving the organization. What is this clause?",
    options: ["Non-disclosure clause", "Change of control clause", "Non-solicitation clause", "Non-compete clause"],
    correct: [2]
  },
  {
    question: "What type of training helps promote an organization's safety culture?",
    options: ["On-the-job instruction", "Leadership seminar", "Team building", "After-work social gathering"],
    correct: [0]
  },
  {
    question: "An HR manager aims to ensure that an employee cannot seek employment with the organization's competitor after leaving the organization. What clause should they include in the employment contract?",
    options: ["Non-disclosure clause", "New employment clause", "Competition protection clause", "Non-compete clause"],
    correct: [3]
  },
  {
    question: "Hãy chọn 3 đáp án đúng: An HR specialist is responsible for designing a comprehensive employee development program which accommodates different learning styles. What three main learning styles should they consider?",
    options: ["Visual", "Auditory", "Tactile", "Analytical"],
    correct: [0,1,2]
  },
  {
    question: "Which of the following is a disciplinary approach that can guide an employee toward improved behavior, ensure continued compliance, or preempt larger issues?",
    options: ["Positive", "Progressive", "Limited", "Collaborative"],
    correct: [1]
  },
  {
    question: "Telecom brand, Connective, outlines its employee conduct expectations, reporting structure, and key roles in the company in a detailed manual. Where can employees find this information?",
    options: ["In the employee handbook", "At monthly team-building activities", "In the company's marketing materials and advertisements", "On the company's social media profiles and blog"],
    correct: [0]
  },
  {
    question: "How can compliance save organizations money?",
    options: ["Non-compliance may result in fines and penalties", "Non-compliance can improve brand reputation", "Non-compliance may increase sales", "Non-compliance requires additional resources"],
    correct: [0]
  },
  {
    question: "Fill in the blank: The....... is found by dividing the total cost of the benefit for the year by the number of employees who received that benefit.",
    options: ["annual cost", "cost per employee", "employee cost", "total number of benefits"],
    correct: [1]
  },
  {
    question: "Hãy chọn 2 đáp án đúng: Which of the following are legally required benefits employers must offer?",
    options: ["Social security contributions", "Workers' compensation", "Shares in the company", "Pensions"],
    correct: [0,1]
  },
  {
    question: "During negotiation, a hiring manager works with a candidate toward a mutually beneficial outcome. What is this known as?",
    options: ["Offer letter", "Reservation price", "Mutual contract", "Collaborative negotiation"],
    correct: [3]
  },
  {
    question: "Hãy chọn 3 đáp án đúng: Which of the following is an employee orientation goal?",
    options: ["Employees understand the organization's policies", "Employees understand the organization's performance reviews and measurement", "Employees feel a sense of belonging in their teams", "Employees complete on-the-job training"],
    correct: [0,1,2]
  },
  {
    question: "What is the purpose of employee onboarding?",
    options: ["To share the organization's mission and vision", "To reduce the time spent teaching employees and encourage independent study of organization policies", "To facilitate understanding of the organization's procedures in addition to job responsibilities", "To increase employees' productivity when they start working"],
    correct: [2]
  },
  {
    question: "Which of the following is a common HR task associated with risk management?",
    options: ["Protect organizational assets from loss and liability", "Coordinate team-building exercises for employees to understand risk-taking", "Create weekly social gatherings, reducing the risk of employee conflicts", "Implement a workplace policy regarding damage to physical property"],
    correct: [0]
  },
  {
    question: "In addition to health, safety, harassment training, which of the following is a common type of compliance training?",
    options: ["Customer service training", "Conflict resolution training", "Information security training", "Time management training"],
    correct: [2]
  },
  {
    question: "True or False: Training Cost Per Employee is calculated by dividing the total cost of training by the number of employees.",
    options: ["True", "False"],
    correct: [0]
  },
  {
    question: "An organization strategically organizes employees based on their similar areas of specialization and skills into separate departments. What term describes this organizational practice?",
    options: ["Functional structure", "Skill-based allocation", "Specialized segmentation", "Employee grouping"],
    correct: [0]
  },
  {
    question: "What refers to the lifelong process by which a person manages career choices and tries to fulfill their professional potential?",
    options: ["Career development", "Career exploration", "Professional training", "Employee exploration"],
    correct: [0]
  },
  {
    question: "Which of the following strategies helps to establish open communication with employees?",
    options: ["Open-door policy", "A weekly newsletter", "A rewards program", "A 'no questions asked' policy"],
    correct: [0]
  },
  {
    question: "As an HR manager, you implement strategies to establish communication with employees. Why would you consider lunch-and-learn sessions?",
    options: ["It helps employees improve their cooking skills by learning new recipes and techniques.", "It allows employees to charge additional lunch for their families on the company's account", "It allows employees to discuss various issues and concerns in a relaxed setting that includes both managers and employees.", "It offers employees a chance to take a break from work and extend their deadlines"],
    correct: [2]
  },
  {
    question: "As an HR professional, what would you use to document employee records including what documents that organization has and what they need?",
    options: ["A personnel file audit", "Index cards", "A filing cabinet", "An Excel spreadsheet"],
    correct: [0]
  },
  {
    question: "Which type of learners typically process information through materials such as PowerPoint presentations, infographics, diagrams, handouts, and books?",
    options: ["Visual learners", "Interactive learners", "Auditory learners", "Kinesthetic learners"],
    correct: [0]
  },
  {
    question: "What would indicate that an organization has a pay gap?",
    options: ["One group receives lower pay than another, even with the same job, experience, and qualifications.", "All employees receive the same pay even with different roles, experience, and qualifications", "Employees earn pay in addition to their base salary based on their performance", "They hire more women than men for management roles"],
    correct: [0]
  },
  {
    question: "Which of the following is typically part of an employee's first day of onboarding?",
    options: ["Lead a team meeting", "Meet the head of the organization", "Have a performance review", "Take a tour of the office"],
    correct: [3]
  },
  {
    question: "Which of the following is true about the compa ratio?",
    options: ["Employees in comparable positions should have similar compa-ratios.", "Compa ratios are fixed and do not change over time", "Compa ratios are used to determine employee benefits", "Employees' compa ratios are calculated based on seniority"],
    correct: [0]
  },
  {
    question: "An employee recently joined a new organization and wants to know more about its benefits and time off. What did the employee receive during their onboarding that provides this information?",
    options: ["Their manager's email", "Employee calendar", "HR contact number", "Employee handbook"],
    correct: [3]
  },
  {
    question: "How should organizations securely dispose of sensitive paper documents?",
    options: ["Paper records need to be shredded or burned", "Paper records should be donated", "Paper records can be stored in a locked cabinet indefinitely", "Paper records can be transferred to electronic data and stored"],
    correct: [0]
  },
  {
    question: "True or False: A non-solicitation clause defines the conditions or causes that could result in an employee's termination.",
    options: ["True", "False"],
    correct: [1]
  },
  {
    question: "Which best practice will help HR determine how satisfied employees are with an organization?",
    options: ["Conduct stay interviews", "Conduct a panel interview", "Host team social events", "Organize employee coaching"],
    correct: [0]
  },
  {
    question: "Hãy chọn 3 đáp án đúng: An organization has a low retention rate, and the HR team works to improve this. What are they likely to experience?",
    options: ["Increased productivity from managers", "Low engagement from other employees", "High training costs", "Loss of management time"],
    correct: [1,2,3]
  },
  {
    question: "Hãy chọn 3 đáp án đúng: An organization focuses on protecting its employees as part of the risk management process. What responsibilities typically fall under this risk management category?",
    options: ["Safety and health programs", "Employee benefits", "Enterprise risk management", "Financial resources"],
    correct: [0,1,2]
  },
  {
    question: "According to copyright rules, what exception allows someone other than the author to publish the work?",
    options: ["Work written by full-time employees and freelancers who are paid by an employer", "Anyone who has purchased the right to publish the work", "Contractors who work in collaboration with the author", "Individuals with access to the public domain"],
    correct: [0]
  },
  {
    question: "What is the first step in the talent acquisition lifecycle?",
    options: ["Screening and interviewing candidates", "Evaluating prospective employees", "Gathering the hiring team", "Talent sourcing"],
    correct: [3]
  },
  {
    question: "Which HRIS system type supports HR departments with tasks such as tracking employee data, managing employee records, and processing payroll?",
    options: ["Operational HRIS systems", "Tactical HRIS systems", "Comprehensive HRIS system", "Strategic HRIS systems"],
    correct: [0]
  },
  {
    question: "Hãy chọn 2 đáp án đúng: An HR manager at a company uses paper documentation for employee records. Which advantage of paper documentation supports this decision?",
    options: ["There are fewer regulations for storage", "It is less likely to be hacked", "It can be searched and copied quickly", "It is environmentally friendly"],
    correct: [0,1]
  },
  {
    question: "A current employee in an organization recommends a former colleague for an open role. What talent-sourcing strategy does this refer to?",
    options: ["Employer branding", "Job board", "Employee referral", "Candidate pipeline"],
    correct: [2]
  },
  {
    question: "An organization offers its employees training to gain the skills to advance. What is this training an example of?",
    options: ["Career development tools", "Employee outreach", "Team building", "Personal growth"],
    correct: [0]
  },
  {
    question: "Which of the following groups monitors compliance among businesses and organizations within a certain business segment?",
    options: ["Industry-specific organizations", "Employee associations", "Financial institutions", "Trade unions"],
    correct: [0]
  },
  {
    question: "What is resume mining?",
    options: ["Asking employees to refer friends or former colleagues to open roles", "Sorting through large amounts of human-capital data and extracting relevant information to fill job openings", "Listing job openings on an external website along with the job title, description, and specification", "Using an organization's brand identity, such as the name, logo, and website, to find candidates"],
    correct: [1]
  },
  {
    question: "What type of background check requires an employer to seek permission from an applicant before obtaining a report?",
    options: ["Medical check", "Motor vehicle record check", "Credit check", "Dependents check"],
    correct: [2]
  },
  {
    question: "Fill in the blank:...... is used to teach practical tasks, train new employees, deliver customized training, maintain cost-effectiveness, and demonstrate the application of knowledge.",
    options: ["Hands-on-training", "Mentoring", "Group training", "Independent training"],
    correct: [0]
  },
  {
    question: "An HR manager conducts a test that determines a candidate's ability to create spreadsheets. This will be part of their role if they are hired. What type of test did they use?",
    options: ["Paper/Pencil Tests", "Medical test", "Practice test", "Hands-on test"],
    correct: [3]
  },
  {
    question: "What refers to the deliberate, discriminatory language and actions that express prejudiced attitudes toward certain groups?",
    options: ["Unconscious bias", "Horn effect", "Explicit bias", "Availability heuristic"],
    correct: [2]
  },
  {
    question: "What does succession planning enable HR teams to do?",
    options: [
      "Identify high-potential employees for managerial or executive roles within an organization",
      "Offer employees opportunities to further their education",
      "Develop compensation and benefits packages for employees",
      "Coordinate employee training and development programs"
    ],
    correct: [0]
  },
  {
    question: "Alex from Connective is not expected to work outside their scheduled hours. However, their manager asked that they be available at a specific time. What type of employee is Alex?",
    options: ["On-call employee", "Exempt employee", "Part-time employee", "Full-time employee"],
    correct: [0]
  },
  {
    question: "What should hiring teams consider when conducting physical exams?",
    options: [
      "They should adjust the test for men vs. women",
      "They should not screen out applicants with disabilities unfairly",
      "They should conduct the test over several days",
      "They should use different tests for different people"
    ],
    correct: [1]
  },
  {
    question: "A hiring manager evaluates candidates by comparing their responses and interactions with one another. What type of interview is this?",
    options: ["Hypothetical interview", "Patterned interview", "Panel interview", "Group interview"],
    correct: [3]
  },
  {
    question: "A company is building a new office. Which of the following is a negative risk they might experience during the project?",
    options: [
      "Construction costs increase unexpectedly due to unforeseen circumstances",
      "The building materials used are designed to withstand extreme weather conditions",
      "The contractor is known for their expertise",
      "The building is completed on schedule and below budget"
    ],
    correct: [0]
  },
  {
    question: "What type of interview uses open-ended questions and allows the candidate to guide the conversation?",
    options: ["Panel interview", "Group interview", "Non-directive interview", "Stress Interview"],
    correct: [2]
  },
  {
    question: "Which of the following is an interview best practice?",
    options: [
      "Ask personal questions",
      "Ask different questions to each candidate",
      "Ask questions about protected classes",
      "Ask questions about required tasks or skills for the role"
    ],
    correct: [3]
  },
  {
    question: "Which type of incentive can be traded for ownership stakes in a company in the future?",
    options: ["Stock options", "Profit sharing", "Performance bonuses", "Retirement plans"],
    correct: [0]
  },
  {
    question: "What are the benefits of pay for performance for employees?",
    options: [
      "Employees can earn more by performing well and contributing to the organization's success.",
      "Employees receive a fixed salary regardless of their performance",
      "Pay for performance creates competition among employees",
      "Pay for performance only benefits high-level executives"
    ],
    correct: [0]
  },
  {
    question: "What procedure is used when an organization wants to hire a new employee to fill a position?",
    options: ["Employee requisition", "External recruitment", "Tracking applicants", "Requesting applicants"],
    correct: [0]
  },
  {
    question: "Fill in the blank: A ...... should not contradict or violate any union agreements, government regulations or mandates, or civil rights of the employees, but it should help guide employee actions.",
    options: ["code of ethics", "employee contract", "company handbook", "customer agreement"],
    correct: [0]
  },
  {
    question: "What tool allows organizations to list job openings, store data, use background-screening providers, and create reports for reviews and government reporting?",
    options: ["Employer branding", "Applicant tracking systems", "Executive search firms", "Fair and transparent recruitment practices"],
    correct: [1]
  },
  {
    question: "Fill in the blank: ...........discipline involves steps that become more severe and are designed to change an employee's inappropriate behavior.",
    options: ["Progressive", "Positive", "Negative", "Reductive"],
    correct: [0]
  },
  {
    question: "Your company has a strict policy that states management is not allowed to hire their relatives or friends. What bias is this policy attempting to avoid?",
    options: ["Branding", "Employer branding", "Competition", "Nepotism"],
    correct: [3]
  },
  {
    question: "True or false: When managers need to fill a position, they submit a request to human resources. Then, HR produces an employee requisition.",
    options: ["True", "False"],
    correct: [0]
  },
  {
    question: "What is the process of acquiring knowledge, skills, and attitudes through educational activities or experiences specifically designed for post-childhood education?",
    options: ["Adult learning", "Team building", "Simulation training", "Career development"],
    correct: [0]
  },
  {
    question: "Which of the following are optional components of healthcare benefits that might be offered? (hãy chọn 2 đáp án đúng)",
    options: ["Telemedicine", "Mental health resources", "Discounts on products and services", "Free tickets to concerts and sporting events"],
    correct: [0,1]
  },
  {
    question: "You need to create a new position in your organization, but you want to hire an existing employee that has the skills to fit the role. What type of recruitment should you use?",
    options: ["Existential recruitment", "Executive search firms", "Internal recruitment", "External recruitment"],
    correct: [2]
  },
  {
    question: "Which HRIS system is best suited for an organization that requires support with top-level planning needs?",
    options: ["Strategic HRIS systems", "Tactical HRIS systems", "Operational HRIS systems", "Comprehensive HRIS system"],
    correct: [0]
  },
  {
    question: "Your organization needs to hire five new employees that all have similar personality traits, including good communication skills and the ability to adapt easily to situations. You use an outside organization to create a personality evaluation to reveal whether a candidate is likely to succeed in your organization. What recruitment strategy is this?",
    options: ["Pre-employment assessments", "Blind resumes", "Employee resource groups", "Job simulations"],
    correct: [0]
  },
  {
    question: "An organization aims to offer its employees incentives that motivate them with a stake in their long-term performance. What type of incentive might they offer employees?",
    options: ["Stock options", "Cash bonus", "Vacation packages", "Flexible work hours"],
    correct: [0]
  },
  {
    question: "What type of recruitment strategy leverages existing workers' professional networks?",
    options: ["Pre-employment assessments", "Blind resumes", "Employee resource groups", "Referral programs"],
    correct: [3]
  },
  {
    question: "You are responsible for creating a job description for a new position within your organization. In order to achieve your organization's objectives for a varied and welcoming workforce, you must align your recruitment strategies with what?",
    options: ["The organization's hiring goals", "Diversity and inclusion principles", "Employee resource groups", "Job analysis techniques"],
    correct: [1]
  },
  {
    question: "An organization decides to implement on-site training, which includes group sessions and roleplay. What step did they complete in creating the training program?",
    options: ["Select a training type", "Conduct a training needs analysis", "Create a SMART goal", "Evaluate the training program"],
    correct: [0]
  },
  {
    question: "When would an organization use job rotation? (hãy chọn 3 đáp án đúng)",
    options: [
      "To develop well-rounded employees",
      "To promote career development",
      "To increase flexibility",
      "To reduce office spending"
    ],
    correct: [0,1,2]
  },
  {
    question: "Fill in the blank: Total rewards ..... is a framework for distribution of rewards.",
    options: ["strategy", "statement", "succession", "system"],
    correct: [0]
  },
  {
    question: "An organization provides its employees with varied pay to account for the different living costs in various locations. What does this refer to?",
    options: ["Geographic pay", "Hazard pay", "Reporting pay", "Remote pay"],
    correct: [0]
  },
  {
    question: "During the hiring process, your company hides candidates' ethnicity and educational institutions to eliminate bias and more fairly assess candidates. What recruitment strategy does this involve?",
    options: ["Blind resume", "Employee resource groups", "Pre-employment assessments", "Job descriptions"],
    correct: [0]
  },
  {
    question: "What diversity and inclusion initiatives involve special programs for managers and supervisors to help them recognize and overcome bias and stereotypes?",
    options: ["Training", "Targeted recruiting", "Employee resource groups", "Policy changes"],
    correct: [0]
  },
  {
    question: "During an interview, you ask the following question: 'What are your most time-sensitive responsibilities in your current role, and how do you prioritize them?' The applicant answers, and you follow up with more questions. What type of interview is this?",
    options: ["A structured interview", "A questionnaire interview", "An unstructured interview", "A basic interview"],
    correct: [2]
  },
  {
    question: "Fill in the blank: .......... is a framework for learning, teaching, and achievement.",
    options: ["Bloom's Taxonomy", "Maslow's hierarchy of needs", "SWOT analysis", "Kirkpatrick model"],
    correct: [0]
  },
  {
    question: "Why is conducting a business impact analysis important when preparing a business continuity plan?",
    options: [
      "It identifies the unique factors and conditions affecting the organization's needs for continuity",
      "It drives brainstorming sessions to identify strategies in response to the business impact measures identified",
      "It predicts the timeline for economic recovery after the risk occurs",
      "It guarantees financial support from the government in case of loss of business"
    ],
    correct: [0]
  },
  {
    question: "What statement details the tasks performed on a job and the purpose of the job itself?",
    options: ["Job description", "Job analysis", "Job specification", "Job process"],
    correct: [0]
  },
  {
    question: "Fill in the blank: A _____ includes the role's required educational background and experience; any training relevant to the job; and the skills, knowledge, and characteristics an applicant would need to be successful in the role.",
    options: ["Job specification", "Job analysis", "Job description", "Job process"],
    correct: [0]
  },
  {
    question: "You are on the hiring team to hire a new employee for a customer service position at Urban Attire. After a discussion, your group has chosen a qualified person from a pool of candidates. What part of the hiring process is this?",
    options: ["Sourcing", "Recruitment", "Selection", "Planning"],
    correct: [2]
  },
  {
    question: "An HR team compiles a company's ethics codes and include a section about confidentiality. What does this part of an ethics code often include?",
    options: [
      "The information an organization safeguards, such as employees' personal information",
      "Sexual harassment, theft, or misuse of company property",
      "The duty of employees to report code violations",
      "The process for receiving complaints and investigating charges"
    ],
    correct: [0]
  },
  {
    question: "Which of the following refers to vestibule training?",
    options: [
      "It is done in a separate area from the actual work area so the worker is sheltered from the pressure of regular work.",
      "It is a teaching method that involves presenting employees with a real or fictional scenario that they analyze.",
      "It is a technique where employees act out a scenario or situation to practice and develop specific skills or behaviors.",
      "It is a training tool that allows an employee to train wherever they are and on their own time."
    ],
    correct: [0]
  },
  {
    question: "Which of the following refers to employee involvement?",
    options: [
      "The system providing employees with opportunities for professional development and skill enhancement",
      "An organization's team-building activities and social events that promote collaboration among employees",
      "The structure and standards encouraging employees to influence how an organization functions and ensuring that their contributions make a difference",
      "The process of encouraging employees to solve other employees' disputes and actively solve other problems"
    ],
    correct: [2]
  },
  {
    question: "Which section of a risk management policy usually defines the roles and responsibilities for managing risk?",
    options: ["Oversight", "Scope", "Purpose", "Management"],
    correct: [3]
  },
  {
    question: "What type of training gives employees flexibility to complete the training at their convenience?",
    options: ["Onboarding", "Optional", "Informal", "Virtual"],
    correct: [3]
  },
  {
    question: "Fill in the blank: The ....... also known as the average bias, occurs when an evaluator has difficulty comparing employees to one another and gives most employees an average rating.",
    options: ["central tendency", "halo effect", "recency effect", "contrast error"],
    correct: [0]
  },
  {
    question: "Which of the following processes should include the completion of required organization, local, or federal training?",
    options: ["Hiring", "Promotion", "Orientation", "Interviewing"],
    correct: [2]
  },
  {
    question: "Why is it important to conduct tests and document results when practicing a business continuity plan?",
    options: [
      "It predicts the timeline for economic recovery after the risk occurs",
      "It allows for the plan to be updated based on the outcomes of the practice sessions",
      "It drives brainstorming sessions to identify strategies in response to the business impact measures identified",
      "It guarantees financial support from the government in case of loss of business"
    ],
    correct: [1]
  },
  {
    question: "Which section of a risk management policy usually defines who the policy applies to?",
    options: ["Oversight", "Management", "Scope", "Purpose"],
    correct: [2]
  },
  {
    question: "Which of the following is NOT part of the talent acquisition life cycle?",
    options: ["Talent sourcing", "Evaluating prospective employees", "Situational testing", "Screening and interviewing candidates"],
    correct: [2]
  },
  {
    question: "Fill in the blank: The........ should include an easy-to-understand introduction to organizational procedures, including safety and risk management for new employees.",
    options: ["onboarding plan", "safety manual", "offer letter", "employee contract"],
    correct: [0]
  },
  {
    question: "Which of the following talent sourcing strategies includes a list of individuals who have been partially vetted and might be interested in open positions at an organization?",
    options: ["Resume mining", "Candidate pipelines", "Employee referrals", "Job boards"],
    correct: [1]
  },
  {
    question: "To determine if discrimination occurred, an HR team conducts a cohort analysis. How does the method identify discrimination?",
    options: [
      "Cohort analysis compares how a person or group is treated compared to others in a similar situation.",
      "Cohort analysis examines how many individuals from protected classes qualify for employment.",
      "Cohort analysis compares employees from protected groups against other protected groups.",
      "Cohort analysis assesses whether protected groups in an organization are represented fairly compared to the overall labor force."
    ],
    correct: [0]
  },
  {
    question: "How does an availability analysis enable HR teams to determine if discrimination occurs in the workplace?",
    options: [
      "Availability analyses examine the health and wellness of employees from protected classes in a given organization",
      "Availability analyses assess the number of promotions based on employee performance",
      "Availability analyses examine how many individuals from protected classes qualify, have the necessary skills, and live in the areas to qualify for employment",
      "Availability analyses assess attendance records of protected classes against the rest of the workforce to determine eligibility for promotion"
    ],
    correct: [2]
  },
  {
    question: "How does equal employment opportunity ensure fairness in the workplace?",
    options: [
      "By legally requiring organization to judge employees on their characteristics instead of their qualification",
      "By legally requiring organizations to judge employees on their merits and qualifications only",
      "By providing preferential treatment to individuals based on their characteristics.",
      "By allowing organizations to remain competitive and attract highly qualified candidates"
    ],
    correct: [1]
  },
  {
    question: "An organization commits to affirmative action initiatives to promote diversity and inclusion in the workplace. Which of the following initiatives may help them achieve their goal?",
    options: [
      "Create separate departments for employees from underrepresented groups",
      "Implement a quota system for hiring employees",
      "Actively recruit individuals from underrepresented groups",
      "Provide training and development opportunities to all employees"
    ],
    correct: [2]
  },
  {
    question: "Which of the following are key elements of affirmative action programs? (hãy chọn 3 đáp án đúng)",
    options: ["Utilization Analysis", "Developing Goals and Timetables", "Developing Action Steps", "Discrimination compliance"],
    correct: [0,1,2]
  },
  {
    question: "Fill in the blank: Patents for inventions are known as .....",
    options: ["trademarks", "copyrights", "utility patents", "intellectual property"],
    correct: [2]
  },
  {
    question: "What are the types of patents that grant rights to an individual or organization?",
    options: ["Utility, design, and plant patents", "International, regional, and local patents", "Technical, artistic, and literary patents", "Temporary, illegal, and permanent patents"],
    correct: [0]
  },
  // 1234
  
  {
    question: "An HR specialist uses resume mining to find new candidates. What does this sourcing strategy involve?",
    options: [
      "Using a website, job listings, and any other materials to represent an organization",
      "Employees recommending someone for an open role",
      "Conducting informal interviews in a few hours with several qualified candidates",
      "Sorting through resume databases and social media profiles using Boolean search strings and keywords"
    ],
    correct: [3]
  },
  {
    question: "An HR specialist works with the marketing team on their branding to help with the search for new candidates that align with the company's values. What does this employer branding sourcing strategy involve?",
    options: [
      "Sorting through resume databases and social media profiles",
      "Using a list of individuals who have been partially vetted for open positions in an organization",
      "Current employees recommending someone for an open role",
      "Managing and influencing an organization's reputation among employees, job seekers, and key stakeholders"
    ],
    correct: [3]
  },
  {
    question: "How do HR professionals use an HRM (Human Resource Management) system to streamline employee training? Hãy chọn 4 đáp án đúng",
    options: [
      "To create and maintain centralized training records on training completed, training dates, and results in one location",
      "To set up training schedules, send reminders for upcoming events, and track employee attendance",
      "To stay up to date with training requirements",
      "To predict employees' performance and future success"
    ],
    correct: [0,1,2]
  },
  {
    question: "Which of the following is a best practice when interviewing candidates for a role?",
    options: [
      "Ask similar questions to each candidate",
      "Ask questions unrelated to the role",
      "Ask questions about race and religion",
      "Ask different questions to each candidate"
    ],
    correct: [0]
  },
  {
    question: "An HR manager asks applicants to submit a portfolio to verify they have the required skills for a job. What screening technique does this refer to?",
    options: [
      "Screening interview",
      "Reference check",
      "Application blank",
      "Work sample"
    ],
    correct: [3]
  },
  {
    question: "An HR manager asks a candidate to explain their response to a specific situation in the past. This will help them determine how the candidate would react when faced with a particular situation in the role. What type of interview is this?",
    options: [
      "Stress interview",
      "Panel interview",
      "Hypothetical interview",
      "Behavioral interview"
    ],
    correct: [3]
  },
  {
    question: "What organizational structure clusters employees in groups or teams to collaborate to achieve common goals?",
    options: [
      "Network organization",
      "A matrix organization",
      "A flat organization",
      "A joint organization"
    ],
    correct: [1]
  },
  {
    question: "During an interview, an interviewer focuses on the candidate's experience working at prestigious companies and asks specific questions highlighting their competence. The interviewer downplays the skills and accomplishments of candidates from lesser-known companies, reinforcing the interviewer's favorable opinion of the prestigious companies. What bias is this known as?",
    options: [
      "Affinity bias",
      "Central tendency bias",
      "Contrast effect",
      "Confirmation bias"
    ],
    correct: [3]
  },
  {
    question: "What best practices enable HR teams to minimize bias during the interview process? Hãy chọn 2 đáp án đúng",
    options: [
      "Ask candidates questions about their personal lives",
      "Assemble a diverse interview panel",
      "Inform the interview panel of relevant state and federal laws on non-discrimination",
      "Conduct casual interviews that make candidates feel more comfortable"
    ],
    correct: [1,2]
  },
  {
    question: "What law prevents employers from discriminating in job descriptions based on race, color, religion, sex, or national origin?",
    options: [
      "Title VII of the Civil Rights Acts",
      "Family and Medical Leave Act",
      "Employee Retirement Income and Security Act",
      "Equal Pay Act"
    ],
    correct: [0]
  },
  {
    question: "True or False: Internal equity ensures that jobs of similar value receive different compensation.",
    options: ["True", "False"],
    correct: [1]
  },
  {
    question: "Which of the following is one way HR professionals can help to improve worker's efficiency and productivity?",
    options: [
      "Job description",
      "Perceptual-Motor design",
      "Job design",
      "HR organizational design"
    ],
    correct: [2]
  },
  {
    question: "What job design approach focuses on the position of a task within a process?",
    options: [
      "Mechanistic",
      "Relational",
      "Biological",
      "Perceptual-motor"
    ],
    correct: [0]
  },
  {
    question: "What job design approach emphasizes the idea that workers are more satisfied with their jobs if they feel a sense of control?",
    options: [
      "Mechanistic",
      "Biological",
      "Motivational",
      "Relational"
    ],
    correct: [2]
  },
  {
    question: "What are the resources, strategies, and techniques used to help employees advance their careers?",
    options: [
      "Career development tools",
      "Employee training kits",
      "Coaching lessons",
      "Employee recognition programs"
    ],
    correct: [0]
  },
  {
    question: "How can job instruction training help improve employee efficiency?",
    options: [
      "Employees observing and learning from the same group of experienced employees",
      "Employees learn through short-term one-on-one training",
      "Employees learn effectively through lectures and seminars",
      "Employees learn through team-building activities"
    ],
    correct: [1]
  },
  {
    question: "After completing training, an HR manager gathers information from focus group discussions and feedback forms. What does this enable them to do?",
    options: [
      "Complete a post-training evaluation",
      "Create a SMART goal",
      "Select a training type",
      "Determine the training objectives"
    ],
    correct: [0]
  },
  {
    question: "Telemarketing can be designed to the _____ approach because it demands a high level of consistency and repetition.",
    options: [
      "Biological",
      "Mechanistic",
      "Perceptual-motor",
      "Motivational"
    ],
    correct: [1]
  },
  

  {
    question: "Studying the tasks and responsibilities of a job to determine the job's importance and its relation to other jobs in the company is known as what?",
    options: ["Job analysis", "Job exploration", "Job specification", "Job description"],
    correct: [0]
  },
  {
    question: "What requires employers to consider candidates who can perform essential functions with reasonable accommodations and to never exclude candidates based on their inability to perform nonessential functions?",
    options: ["Independent contractors", "Job descriptions employment", "The Equal Employment Opportunity Commission", "Federal Labor Standards Act"],
    correct: [2]
  },
  {
    question: "Who are individuals that agree to do specific work for other people or organizations, but they are not considered employees?",
    options: ["Independent contractors", "Dependent contractors", "Temporary workers", "Full-time employees"],
    correct: [0]
  },
  {
    question: "An HR manager moves employees across various jobs to increase their interest and motivation in their individual roles and within the organization. What type of training does this refer to?",
    options: ["Job rotation", "Apprenticeship", "Mentorship", "On-the-job training"],
    correct: [0]
  },
  {
    question: "How can an organization enable an employee's career development during the maintenance stage of the career lifecycle?",
    options: [
      "Offer them new challenges, such as learning new skills or mentoring co-workers",
      "Assess their values, interests, and preferences",
      "Enable them to navigate their own growth and development",
      "Keep their duties and responsibilities consistent and similar"
    ],
    correct: [0]
  },
  {
    question: "You are in the process of revising a job description for your organization. You change the phrase 'strong and assertive leadership skills' to 'demonstrated excellent leadership and management skills.' What bias are you avoiding by changing the phrasing of the job description?",
    options: ["Inclusive language", "Competition", "Gender bias", "Nepotism"],
    correct: [2]
  },
  {
    question: "A group of employees, who share personal characteristics, support women in the workplace, promote gender equality, and address issues facing women employees. What type of group is this an example of?",
    options: ["Employee resource group", "Cultural appreciation club", "Workplace resolution committee", "Women's rights committee"],
    correct: [0]
  },
  {
    question: "Which of the following are examples of training methods for visual learners?",
    options: [
      "Handouts, books, and articles with illustrations and images",
      "Lectures, podcasts, or audio recordings",
      "Audio-based learning tools such as language learning apps or audiobooks",
      "Hands-on activities, experiments, simulations, or projects"
    ],
    correct: [0]
  },
  {
    question: "True or False: Lectures, tutorials, workshops, and seminars are examples of training methods.",
    options: ["True", "False"],
    correct: [0]
  },
  {
    question: "You are hiring for a new customer service position at your organization. After several weeks of looking at resumes and interviewing potential applicants, you are finally ready to choose the best person for the job. What stage of the hiring process are you in?",
    options: ["Candidate selection stage Recruitment process", "Job analysis", "Screening process", "Recruitment process"],
    correct: [0]
  },
  {
    question: "Which of the following statements is true about the Age Discrimination in Employment Act of 1967?",
    options: [
      "The act only excludes employees over 50 years old",
      "The act permits employers to discriminate against older employees in certain circumstances",
      "The act prohibits employers from terminating employees over 40 years old based solely on their age",
      "The act does not apply to industries that require physical labor"
    ],
    correct: [2]
  },
  {
    question: "What type of employment entails working outside a traditional setting like an office? Hãy chọn 2 đáp án đúng",
    options: ["Telecommuting", "Remote work", "Gig work", "Contracting"],
    correct: [0,1]
  },
  {
    question: "Which of the following statements about using HRM systems for employee training is true?",
    options: [
      "HRM systems enable HR teams to monitor employee training.",
      "HRM systems develop training specifically for an organization.",
      "HRM systems assist with conflict resolution between employees.",
      "HRM systems deliver training content to employees."
    ],
    correct: [0]
  },
  {
    question: "What law mandates that employers pay their employees the legal minimum wage?",
    options: ["Social Security Act", "Age Discrimination in Employment Act", "Fair Labor Standards Act", "Equal Pay Act"],
    correct: [2]
  },
  {
    question: "Fill in the blank: Most, though not all, workers who are paid by the hour are _____ employees.",
    options: ["Gig workers", "Nonexempt employees", "Exempt employees", "Independent contractors"],
    correct: [1]
  },
  {
    question: "What identifies promising employees who have the potential to occupy managerial or executive roles in an organization?",
    options: ["Outsourcing", "Forecasting needs", "Dual career ladders", "Succession planning"],
    correct: [3]
  },
  {
    question: "What type of worker provides greater flexibility for an organization because they can be employed for just a few days or a full year, depending on the business' needs?",
    options: ["Temporary Employee", "A telecommuter", "Remote workers", "An independent contractor"],
    correct: [0]
  },
  {
    question: "Rae works for Connective on a project-to-project basis. Right now, Rae is creating a new software to streamline the buying process for both customers and salespeople. What type of worker is Rae?",
    options: ["A dependent contractor", "An independent contractor", "A full-time employee", "A gig worker"],
    correct: [1]
  },
  {
    question: "What type of worker is hired from a staffing agency and works short-term?",
    options: ["An independent contractor", "Remote workers", "A telecommuter", "Temporary Employee"],
    correct: [3]
  },
  {
    question: "What method for forecasting workforce needs is based on the expectation of how particular employment-related factors may change over time?",
    options: ["Probabilistic models", "Unit demand", "Trend predictions", "Ratio analysis"],
    correct: [2]
  },
  {
    question: "Fill in the blank: Companies like Lyft, Uber, Instacart, and Doordash use ____ to accomplish thousands of jobs quickly and efficiently.",
    options: ["Independent contractors", "Gig workers", "Temporary workers", "Remote workers"],
    correct: [1]
  },
  {
    question: "What entitles eligible employees up to a 12-week absence for reasons like the birth of a child or to care for a spouse?",
    options: ["Fair Labor Standards Act", "Occupational Safety and Health Act", "Family and Medical Leave Act", "Title VII of the Civil Rights Act"],
    correct: [2]
  },
  {
    question: "What workforce forecasting method involves unit managers reporting both the volume and business activity and how many people are needed to carry out the activity?",
    options: ["Unit Demand", "Workload Analysis", "Nominal Group Technique", "Ratio Analysis"],
    correct: [0]
  },
  {
    question: "What term describes the design, implementation, and monitoring of effective policies and procedures to ensure compliance by an organization and its employees?",
    options: ["Organizational compliance", "Legal compliance", "Industry compliance", "Regulatory compliance"],
    correct: [0]
  },
  {
    question: "What workforce forecast tool involves identifying promising employees who have the potential to occupy managerial or executive roles in an organization?",
    options: ["Replacement charting", "Turnover forecasting", "Succession planning", "Job bidding"],
    correct: [2]
  },
  {
    question: "As an HR employee for SliceU, you are responsible for reviewing the existing workforce and determining who might leave. What workforce forecasting tool can you use?",
    options: ["Dual career ladder", "Replacement charting", "Turnover forecasting", "Succession planning"],
    correct: [2]
  },
  {
    question: "What is a common practice that relies on paying a third-party business to perform a specific function that does not align with the company's ideals?",
    options: ["Outsourcing", "Inshoring", "Insourcing", "Offshoring"],
    correct: [0]
  },
  {
    question: "What are two methods to identify independent contractors? Hãy chọn 2 đáp án đúng",
    options: ["Workload Analysis", "20 Factor IRS Test", "DOL 7 Factors", "Probabilistic Test 18"],
    correct: [1,2]
  },
  {
    question: "Ray, an employee for Connective, works from home most days, but they are required to go into work for monthly meetings and bi-weekly collaborative work. What type of flexible worker is Ray?",
    options: ["Telecommuter", "Remote worker", "In-house worker", "Contractor"],
    correct: [0]
  },
  {
    question: "The Fair Labor Standards Act mandates that employers specify what two things? Hãy chọn 2 đáp án đúng",
    options: [
      "Employers must report and match payment for Social Security and Medicare.",
      "The job will pay the legal minimum wage.",
      "Men and women must have equal pay.",
      "Duties and tasks that will require mandatory overtime."
    ],
    correct: [1,3]
  },
  {
    question: "Reviewing your organization's past performance and how these factors correspond to person-hour needs is a good way to begin what forecasting approach?",
    options: ["Trend predictions", "Ratio analysis", "Unit demand", "Probabilistic models"],
    correct: [0]
  },
  {
    question: "True or False: The relational approach evaluates all job stages and focuses on all of the job tasks within a process.",
    options: ["True", "False"],
    correct: [1]
  },
  {
    question: "How do most gig workers usually obtain work today?",
    options: ["A staffing agency", "They are called", "Apps", "Job boards"],
    correct: [2]
  },
  {
    question: "As part of an employee's career growth and progression, what are the four stages in the career lifecycle?",
    options: [
      "Exploration, establishment, maintenance, and disengagement",
      "Exploration, establishment, mentorship, disengagement",
      "Experimentation, establishment, maintenance, disengagement",
      "Exploration, esteem, maintenance, development"
    ],
    correct: [0]
  },
  {
    question: "A developer at a software company participates in a coding challenge to assess their programming skills, problem-solving abilities, and communication style. The results allow the organization to tailor its onboarding process, assign projects that align with the employee's strengths, and foster a collaborative work environment. What career development tool did the organization use?",
    options: ["New knowledge", "Mentoring", "Assessing", "Counseling"],
    correct: [2]
  },
  {
    question: "What does the investigation phase of career development involve?",
    options: [
      "Exploring the education and skills needed for a role",
      "Learning about different career paths",
      "Updating job skills and building a professional network",
      "Finding and accepting a role"
    ],
    correct: [1]
  },
  {
    question: "What is the last phase of career development?",
    options: ["Exploration", "Retention", "Transition", "Satisfaction"],
    correct: [2]
  },
  {
    question: "An organization plans activities intended to expand the knowledge or skills of its employees. What does this refer to?",
    options: ["Upskilling", "Mentoring", "Development", "Training"],
    correct: [3]
  },
  {
    question: "An HR team defines its training and development goals and states that they hope to improve customer service through various service delivery strategies. Which step in the learning and development process are they?",
    options: ["Selection", "Objectives", "Training needs analysis", "Implementation"],
    correct: [1]
  },
  {
    question: "What will an HR team learn after a training needs analysis?",
    options: [
      "How well employees performed and whether they should receive a promotion",
      "How much the training budget is for the upcoming year, and how many employees can attend training",
      "Any gaps between existing management skills and the roles they are required to perform",
      "Any gaps between existing employee skills and the skills required to perform a job or meet the organization's objectives"
    ],
    correct: [3]
  },
  {
    question: "An HR associate uses formal career planning resources as a career development tool. What does this include?",
    options: [
      "Offering employees career resources and support, such as access to career counselors",
      "Allowing new employees to work with experienced employees",
      "Subsidizing tuition for employees' formal education",
      "Hosting team building activities with other organization"
    ],
    correct: [0]
  },
  {
    question: "Which career planning tool focuses on identifying promising employees who have the potential to occupy managerial or executive roles in an organization?",
    options: ["Succession planning", "Leadership coaching", "Team building", "Management training"],
    correct: [0]
  },
  {
    question: "Which of the following does not describe a goal of orientation?",
    options: [
      "Introduce employees to their department's objectives",
      "Promote communication best practices",
      "Complete any training required for their department",
      "Set clear expectations regarding policies"
    ],
    correct: [2]
  },
  {
    question: "Which of the following is a tool to help an employee learn new tasks, gain new skills, or tackle problems outside of their current position?",
    options: ["Coaching", "Counseling", "Testing", "Orientation"],
    correct: [0]
  },
  {
    question: "Which of the following selections is a phase of career development?",
    options: ["Ascension", "Translation", "Application", "Assessment"],
    correct: [3]
  },
  {
    question: "A sales team lead demonstrates excellent communication and organizational abilities to meet targets. Which part of the KSA model does this refer to?",
    options: [
      "The instinctive talents or traits that an employee brings to the job",
      "Learning through group or one-on-one interaction",
      "Applying knowledge through hands-on experience or training",
      "The ability to theoretically understand concepts"
    ],
    correct: [0]
  },
  {
    question: "At which level of Bloom's taxonomy framework would employees be required to discuss and describe a topic or concept?",
    options: ["Evaluate", "Remember", "Understand", "Create"],
    correct: [2]
  },
  {
    question: "According to the Kirkpatrick training evaluation model, which level involves asking employees questions such as 'Did you find the training program useful?' or 'Did the training program meet your expectations?'",
    options: ["Reaction", "Results", "Response", "Learning"],
    correct: [0]
  },
  {
    question: "In which instance would on-the-job training NOT be appropriate? Hãy chọn 2 đáp án đúng",
    options: [
      "To train new employees",
      "If training poses a safety risk",
      "When handling sensitive or confidential information",
      "When new employees require hands-on experience"
    ],
    correct: [1,2]
  },
  {
    question: "In which of the following situations would job instruction training be effective? Hãy chọn 2 đáp án đúng",
    options: [
      "Training one-on-one",
      "Improving efficiency",
      "Training in a fast-paced environment",
      "Skills gaps are filled"
    ],
    correct: [0,3]
  },
  {
    question: "When should an organization avoid apprenticeship training? Hãy chọn tất cả đáp án đúng",
    options: [
      "When a task requires certification",
      "Limited time available for training",
      "The task is simple and routine",
      "The organization has limited resources"
    ],
    correct: [1,2]
  },
  {
    question: "An HR manager moves employees across various jobs to increase their interest and motivation in their individual roles and within the organization. What type of training does this refer to?",
    options: ["On-the-job training", "Job rotation", "Apprenticeship", "Mentorship"],
    correct: [1]
  },
  {
    question: "Why would an organization consider offering internships?",
    options: [
      "The organization wants to increase employee turnover",
      "The organization wants to fill full-time roles",
      "The organization wants to enhance diversity and inclusion",
      "The organization wants free labor"
    ],
    correct: [2]
  },
  {
    question: "What qualities should an HR manager consider when creating an adult learning program? Hãy chọn 2 đáp án đúng",
    options: [
      "Adult learning programs should be lecture-based",
      "Adult learning programs should be experiential",
      "Adult learning programs should be collaborative",
      "Adult learning programs should be theory-focused"
    ],
    correct: [1,2]
  },
  {
    question: "As part of a training program, an organization includes lectures, podcasts, and recordings that create a conducive learning environment. What type of learning style is this best suited for?",
    options: ["Social", "Visual", "Logical", "Auditory"],
    correct: [3]
  },
  {
    question: "Fill in the blank: On-the-job training allows new employees to experience real-world situations, receive immediate feedback, and _______?",
    options: ["Get paid for training", "Learn at their own pace", "Network", "Improve engagement and retention"],
    correct: [3]
  },
  {
    question: "Which of the following is training led by employees within the organization?",
    options: ["Mentorship training", "In-house training", "External training", "Self-paced training"],
    correct: [1]
  },
  {
    question: "True or false: Instructor-led training is not cost effective because we all learn differently.",
    options: ["True", "False"],
    correct: [1]
  },
  {
    question: "True or false: One of the cons of self-paced training is that it is repeatable.",
    options: ["True", "False"],
    correct: [1]
  },
  {
    question: "Fill in the blank: _______ evaluates how employees initially react to the training materials, how students learn the new material, assessing job performance, and looking at feedback from the training.",
    options: ["The Kirkpatrick model", "After-action review", "Pilots", "Experimental design"],
    correct: [0]
  },
  {
    question: "Which of the following methods of evaluation involves answering three questions: what happened, why did it happen, and how did it happen or how can it be improved?",
    options: ["After-action", "Pilot programs", "The Kirkpatrick model", "Anonymous surveys"],
    correct: [0]
  },
  {
    question: "True or false: Return on investment, or ROI is the amount of money that an organization earns from an investment minus the amount of money it cost to make that investment.",
    options: ["True", "False"],
    correct: [0]
  },
  {
    question: "Which of the following is a reason that learner engagement can be useful in measuring the training cost per employee?",
    options: [
      "It can help gauge whether an employee will get promoted.",
      "It can help predict how much an employee will receive in raises.",
      "It can help gauge whether the financial cost was worth the improvement in employee knowledge and development.",
      "It can help predict how long an employee will stay at the company."
    ],
    correct: [2]
  },
  {
    question: "True or false: In a pilot test, a focus group consisting of a small number of workers and management evaluate a training program before it is implemented and provide feedback on any changes that need to be made.",
    options: ["True", "False"],
    correct: [0]
  },
  {
    question: "Which of the following are types of compliance training? Select all that apply. Hãy chọn 3 đáp án đúng",
    options: [
      "Anti-harassment and discrimination training",
      "Customer service training",
      "Health and safety training",
      "Information security training"
    ],
    correct: [0,2,3]
  },
  {
    question: "True or False: Code of conduct and ethics training covers an organization's policies and procedures for protecting sensitive information and preventing data breaches.",
    options: ["True", "False"],
    correct: [1]
  },
  {
    question: "True or False: Anti-harassment and discrimination training addresses the unfair treatment of employees based on their beliefs, gender, or other characteristics.",
    options: ["True", "False"],
    correct: [0]
  },
  {
    question: "An HR specialist uses an HRM system to analyze employee training data. What does this training analysis involve?",
    options: [
      "Identifying trends, skills gaps, and where to refine the training program",
      "Creating and maintaining a centralized training record",
      "Ensure the organization adheres to relevant regulations and standards",
      "Scheduling employees who still need to complete their training"
    ],
    correct: [0]
  },
  {
    question: "Which HRM capability enables HR teams to monitor what trainings employees have finished by maintaining up-to-date training records?",
    options: [
      "Training completion tracking",
      "Compliance tracking",
      "Suggested regulatory training",
      "Training analysis"
    ],
    correct: [0]
  },
  {
    question: "True or False: When creating a training program, it is necessary to create a SMART goal first, then conduct a training needs analysis.",
    options: ["True", "False"],
    correct: [1]
  },
  {
    question: "By the end of an ethics training program, the objective is for 85% of employees to demonstrate a thorough understanding of ethical principles and adhere to the organization's Code of Conduct. Furthermore, the training aims to achieve a 15% decrease in ethics-related incidents over six months. What training program development step does this apply to?",
    options: [
      "Develop training materials",
      "Create a SMART goal",
      "Select a training method",
      "Conduct a skills audit"
    ],
    correct: [1]
  },
  {
    question: "Which of the following steps involves determining the most appropriate format for delivering a training program to employees?",
    options: [
      "Completing a SMART goal",
      "Identify a trainer",
      "Create a SMART goal",
      "Select a training type"
    ],
    correct: [3]
  },
  {
    question: "What are the career lifecycle stages?",
    options: [
      "Exploration, establishment, maintenance, and disengagement",
      "Interview, establishment, success, disengagement",
      "Research, establishment, maintenance, success",
      "Exploration, establishment, promotion, retirement"
    ],
    correct: [0]
  },
  {
    question: "Which of the following tasks can a talent management system include?",
    options: [
      "Succession planning",
      "Stock taking",
      "Payroll administration",
      "Customer relationship management"
    ],
    correct: [0]
  },
  {
    question: "An HR professional is designing a training program for an organization. What four types of learning structures should they consider to create the most effective learning experience for employees?",
    options: [
      "Parallel, simulated, cooperative, blended",
      "Blended, hypothetical, simulated, cooperative",
      "Blended, parallel, simulated, independent",
      "Parallel, simulated, conflicting, blended"
    ],
    correct: [0]
  },
  {
    question: "What is a learning management system (LMS)?",
    options: [
      "A software system used for tracking, managing, and assessing employee performance",
      "A tool for managing customer information and relationships",
      "A software system used to create, administer, document, track, report on, and deliver online educational courseware",
      "A platform for managing employee benefits and payroll information"
    ],
    correct: [2]
  },
  {
    question: "What level of the Kirkpatrick model evaluates how well participants apply the knowledge and skills they learned during training?",
    options: [
      'The third level, "Behavior"',
      'The first level, "Reaction"',
      'The fourth level, "Results"',
      'The second level, "Learning"'
    ],
    correct: [0]
  },
  {
    question: "An organization uses a versatile procedure that summarizes the findings of a training program. What is this known as?",
    options: [
      "Post-evaluation analysis",
      "Pre-implementation assessment",
      "Pilot test",
      "After action review"
    ],
    correct: [0]
  },
  {
    question: "An HR manager uses an experimental design to test a training program's effectiveness. What two variables are involved in this process? Hãy chọn 2 đáp án đúng",
    options: [
      "Explanatory and outcome",
      "Independent and dependent",
      "Primary and secondary",
      "Predictor and response"
    ],
    correct: [0,1]
  },
  {
    question: "What goal-setting tool helps organizations ensure their goals are clear, specific, and feasible?",
    options: [
      "Organizational resolutions",
      "Team goals",
      "SMART goals",
      "Achievable targets"
    ],
    correct: [2]
  },
  {
    question: "What does the total cost of training employees include? Select all that apply. Hãy chọn 3 đáp án đúng",
    options: [
      "The cost of the facilities used for the training",
      "Administrative costs like scheduling, registration, and tracking training progress",
      "The cost of marketing the training program",
      "The cost of training materials, such as books, videos or online modules"
    ],
    correct: [0,1,3]
  },
  {
    question: "An HR specialist determines the amount of time and effort employees put into the learning process. How might they measure learner engagement? Select all that apply. Hãy chọn 4 đáp án đúng",
    options: ["Surveys","Interviews","Performance data","Attendance records"],
    correct: [0,1,2,3]
  },
  {
    question: "A graduate applies for a job, accepts a job offer, and chooses a career in marketing. What career development phase are they in?",
    options: ["Preparation","Assessment","Commitment","Investigation"],
    correct: [2]
  },
  {
    question: "An individual uses techniques, resources and strategies to plan, manage and advance their career in sales. What are these referred to as a whole?",
    options: ["Candidate review process","Career development tools","Career exploration","Job selection process"],
    correct: [1]
  },
  {
    question: "A new manager is paired with an experienced manager. The experienced manager acts out a customer interaction to which the new manager has to respond. The experienced manager then provides feedback. In what stage of Bloom's Taxonomy might this occur?",
    options: ["Build","Create","Analyze","Test"],
    correct: [1]
  },
  {
    question: "Which of the following types of simulation training would an HR manager use for training employees?",
    options: ["Lecture-based training","Vestibule training","Independent learning","Apprenticeship"],
    correct: [1]
  },
  {
    question: "Which of the following types of discipline involves steps that become more severe and are designed to change an employee's inappropriate behavior?",
    options: ["Planned discipline","Positive discipline","Progressive discipline","Incremental discipline"],
    correct: [2]
  },
  {
    question: "A manager aims to encourage employees to work together. They shift employees across the organization through various jobs to increase their interest and motivation. What is this known as?",
    options: ["Career development","Employee promotion","Job rotation","Simulation training"],
    correct: [2]
  },
  {
    question: "True or False: Adult learning and child learning follow the same principles.",
    options: ["True", "False"],
    correct: [1]
  },
  {
    question: "An HR manager identifies promising employees who can fulfill managerial or executive roles in an organization. What area of talent management systems helps them to complete this process?",
    options: ["Succession planning","Performance management","Learning and development","Compensation management"],
    correct: [0]
  },
  {
    question: "What type of software automates and manages processes such as compensation and performance management?",
    options: ["Talent management systems","Performance evaluation tools","Employee tracking systems","Human resources systems"],
    correct: [0]
  },
  {
    question: "An organization creates a compensation program to reward employees fairly for their achievements. Which of the following can they include in their compensation program to achieve this?",
    options: ["Company-sponsored vacations and trips","Company-branded merchandise and promotional items","Subsidized transportation or commuting expenses","Weekly or monthly salaries"],
    correct: [3]
  },
  {
    question: "What compensation offers employees a fixed monetary reward for performing standard duties?",
    options: ["Merit pay","Part-time pay","Base wage or salary","Bi-weekly pay"],
    correct: [2]
  },
  {
    question: "Which of the following incentives can employees access immediately?",
    options: ["Cash bonuses","Paid time off","Stock options","Retirement savings"],
    correct: [0]
  },
  {
    question: "Which of the following benefits do organizations typically offer their employees?",
    options: ["Gym membership","Disability pay","Unlimited vacation days","Childcare"],
    correct: [1]
  },
  {
    question: "Which of the following is true about salaries?",
    options: ["It is always higher than hourly wages","It is typically expressed as the amount of money someone makes over a year","It is additional money paid above the base rate","It is a payment for work, usually on an hourly or daily basis"],
    correct: [1]
  },
  {
    question: "Which of the following is true about a descriptive scale?",
    options: [
      "The scale usually includes only 'Yes/No' options and doesn't include any phrases",
      "It is a scale with numbers from 1 to 5",
      "It is a scale with numbers from 1 to 10 where each number is a percentile relating to performance within an organization",
      "The scale usually includes phrases such as 'Always meets expectations, sometimes meets expectations, or never meets expectations'"
    ],
    correct: [3]
  },
  {
    question: "Jae is a non-exempt employee at SliceU, and their manager asks them to work more than 40 hours this week. What is SliceU required to do?",
    options: ["Pay them 3 times the base rate for each additional hour worked","Offer them vacation days as compensation","Pay them 1.5 times the base rate for each additional hour worked","Provide them a flexible work schedule"],
    correct: [2]
  },
  {
    question: "Which type of pay compensates employees for their time outside of normal working hours? Hãy chọn 2 đáp án đúng",
    options: ["Call-back pay","Hazard pay","Performance-based pay","On-call pay"],
    correct: [0,3]
  },
  {
    question: "True or False: Reporting pay is not required under the federal Fair Labor Standard Act (FLSA).",
    options: ["True","False"],
    correct: [0]
  },
  {
    question: "An HR manager aims to evaluate the differences in cost of living to help them determine the salary levels in different locations. How can they find this information?",
    options: [
      "Use the organization's financial reports to assess the average expenses incurred by employees in different locations",
      "Use the Cost of Living Index provided by the Council for Community and Economic Research",
      "Consult with local real estate agents to gather data on housing prices and rental rates",
      "Conduct a survey among employees to gather information on their expenses and living costs"
    ],
    correct: [1]
  },
  {
    question: "True or False: Company incentives include bonuses, commissions, profit sharing, and life insurance.",
    options: ["True","False"],
    correct: [1]
  },
  {
    question: "An employee earns a red circle pay rate. What does this mean?",
    options: [
      "The organization pays employees appropriate compensation based on qualifications and performance",
      "The employee is paid above the maximum compensation for their salary range",
      "The employee's pay falls within the pay range for employees with comparable skills and experience",
      "The employee has insufficient skills or experience"
    ],
    correct: [1]
  },
  {
    question: "Employees perform well throughout the year and earn compensation in addition to their base salary at the end of the year. What compensation did they receive?",
    options: ["Bonus pay","Base pay","Commission pay","Overtime pay"],
    correct: [0]
  },
  {
    question: "An HR manager reviews an employee's performance and notes their superior job performance. What type of raise would they offer this employee?",
    options: ["Tenure-based raise","Merit pay","Performance-based raise","Annual raise"],
    correct: [1]
  },
  {
    question: "Fill in the blank: _____ promotes compensation fairness and reduces pay disparities for similar work.",
    options: ["A hierarchical pay structure","Broadbanding","Performance-based pay","A flat rate increase"],
    correct: [1]
  },
  {
    question: "What does a compa ratio higher or lower than 100% indicate?",
    options: [
      "That employees have not been honest when completing salary surveys.",
      "That an employee is receiving the maximum or minimum salary range",
      "That an employee is either overpaid or underpaid",
      "That the salary data that has been collected is flawed."
    ],
    correct: [2]
  },
  {
    question: "An HR manager uses multiple salary surveys to compare their organization's internal pay levels with those of other organizations. What is the primary purpose of conducting these comparisons?",
    options: [
      "To achieve internal pay equity",
      "To lower employees' pay",
      "To achieve external equity",
      "To promote employees based on their performance"
    ],
    correct: [2]
  },
  {
    question: "Which of the following could you use to compare your organization's compensation packages and another organization's compensation packages?",
    options: [
      "Ask new employees about their experiences, compensation, perks, and benefits at other organizations",
      "Review competitor organizations' financial statements to determine their compensation practices",
      "Analyze market trends and economic indicators to determine competitive compensation levels",
      "Analyze employee performance data to determine appropriate compensation levels"
    ],
    correct: [0]
  },
  {
    question: "A high-performing candidate is interested in joining an organization that offers a performance-based pay structure. How will this impact their compensation if the organization hires them?",
    options: [
      "Pay for performance is reflected in an employee's working hours and incentives",
      "Pay for performance is reflected in an employee's base salary and paid time off",
      "Pay for performance is reflected in an employee's base salary and incentives.",
      "Pay for performance is reflected in an employee's role and assignments"
    ],
    correct: [2]
  },
  {
    question: "An organization is hiring for a role that is in high demand. They offer a higher salary to attract qualified candidates. What is a potential result of this?",
    options: ["Teamwork and collaboration","Wage compression","Pay equity","Employee satisfaction"],
    correct: [1]
  },
  {
    question: "Neri, an HR professional at Urban Attire, is designing a clear and employee-friendly incentive program. Which of the following incentives should Neri consider to motivate employees? Hãy chọn 3 đáp án đúng",
    options: ["Unlimited time off","Profit sharing","Bonuses","Commissions"],
    correct: [1,2,3]
  },
  {
    question: "Neri is helping to create benefits packages for Urban Attire. Neri wants to include some optional health-related benefits. Which of the following can they include? Hãy chọn 2 đáp án đúng",
    options: ["Disability insurance","Car insurance","Renters' insurance","Life insurance"],
    correct: [0,3]
  },
  {
    question: "Which of the following are methods of tracking the cost of benefits to an organization? Hãy chọn 2 đáp án đúng",
    options: ["Total number of benefits","Annual cost of benefits","Number of employees served","Cost per employee"],
    correct: [1,3]
  },
  {
    question: "Which of the following healthcare plans prioritizes reducing employee expenses and requires all healthcare be obtained from a specific group of providers?",
    options: ["Health reimbursement arrangements","Preferred provider organizations","Health maintenance organizations","Health savings accounts"],
    correct: [2]
  },
  {
    question: "One of the employees at Urban Attire has reached out to Neri, an HR professional, wanting to know whether he will be eligible for Medicare this year. Neri reviews the employee's profile and notes that he has just turned 64. The employee has not collected any social security benefits such as disability insurance. Based on this information, does the employee qualify for Medicare this year?",
    options: ["Yes","No"],
    correct: [1]
  },
  {
    question: "According to the Family Medical Leave Act, or FMLA, which of the following leave types refers to an instance when an employee is away from work for multiple periods?",
    options: ["Suspension","Continuous","Intermittent","Reduced"],
    correct: [2]
  },
  {
    question: "Neri at Urban Attire is helping the HR team put together benefits packages for the upcoming year. They have decided to start offering childcare benefits to all employees. Which of the following are some common childcare benefits Neri can offer? Hãy chọn 3 đáp án đúng",
    options: ["Private school subsidies","Onsite care","Assistance finding information","Vouchers or discounts"],
    correct: [1,2,3]
  },
  {
    question: "Fill in the blank: IRAs are untaxed retirement savings accounts established through ______ instead of an employer.",
    options: ["a bank","a stock portfolio","shares in the company","a pension plan"],
    correct: [0]
  },
  {
    question: "Which of the following are benefits of standard 401(k) retirement plans? Hãy chọn 2 đáp án đúng",
    options: ["Employers save money on retirement benefits","Employees can roll over 401(k)s to new employers","Employees don't need social security","Employees do not pay taxes on contributions until withdrawn"],
    correct: [1,3]
  },
  {
    question: "According to the IRS, usually, how old must a worker be before they can collect their retirement payments?",
    options: ["65","75","70","55"],
    correct: [0]
  },
  {
    question: "Which of the following is a typical HR compensation and benefits task?",
    options: [
      "Facilitate performance management and appraisal systems",
      "Create pay structures that maintain internal and external equity",
      "Resolve conflicts among staff members",
      "Initiate and coordinate employee engagement initiatives"
    ],
    correct: [1]
  },
  {
    question: "An HR manager introduces an increase in employee base salary that compensates for inflation. What is this compensation known as?",
    options: [
      "Merit-based bonus",
      "Performance-based salary",
      "Profit-sharing increase",
      "Cost of living increase"
    ],
    correct: [3]
  },
  {
    question: "Which of the following is a type of differential pay?",
    options: ["Shift pay","Call-back pay","Commute pay","Overtime pay"],
    correct: [1]
  },
  {
    question: "Which of the following aspects informs base salary decisions?",
    options: ["Pay equity","PTO requirements","HR preferences","Employee tenure"],
    correct: [0]
  },
  {
    question: "Ely just started at a new company. The company has said that their stock options cannot be fulfilled for the first year. What is this time period known as?",
    options: ["Vesting period","Compensation period","Inheritance period","Profit-sharing period"],
    correct: [0]
  },
  {
    question: "A social media manager performs exceptionally well during a seasonal social media campaign. Their department lead recognizes their outstanding performance in reaching their goal and awards them a salary increase. What type of increase did the employee receive?",
    options: ["Annual raise","Merit increase","Project bonus","Performance-based increase"],
    correct: [1]
  },
  {
    question: "An HR manager groups positions with common characteristics, such as managers, in the same grade. Then they assign all managers in the organization to a specific pay range. What job evaluation technique did the HR manager use?",
    options: ["Factor comparison","Point factor","Classification","Market pricing"],
    correct: [2]
  },
  {
    question: "What tools can an HR professional use to compare their organization's compensation to those offered by similar organizations in the same geographic area?",
    options: [
      "Consult the local newspaper's classified ads section to compare compensation offered by similar organizations",
      "Consult industry associations to access compensation surveys",
      "Analyze the social media posts and comments of employees from similar organizations",
      "Hire a sales firm specializing in compensation analysis"
    ],
    correct: [1]
  },
  {
    question: "Why would an organization choose to follow a pay-for-performance payment strategy? Hãy chọn 3 đáp án đúng",
    options: [
      "It improves morale by rewarding employees",
      "It reduces competition and builds teamwork",
      "It motivates employees to reach the organization's goals and objectives",
      "It increases productivity by compensating employees for their performance"
    ],
    correct: [0,2,3]
  },
  {
    question: "An organization is interested in implementing a group incentive pay system. Which of the following approaches should they consider?",
    options: [
      "Ignoring the team's performance when deciding individual compensation",
      "Tying the team manager's compensation to the team's specific goals, putting a portion of their pay 'at risk'",
      "Basing the team's success on their individual performances",
      "Measuring individual performance"
    ],
    correct: [1]
  },
  {
    question: "Why would an organization introduce skill-based pay? Hãy chọn 2 đáp án đúng",
    options: [
      "It simplifies payroll processes",
      "It reduces employee turnover",
      "It encourages employees to develop new expertise",
      "It improves employees' job performance"
    ],
    correct: [2,3]
  },
  {
    question: "An organization honors an employee's 5-year milestone by giving them a bonus and a personalized gift. What type of recognition is this?",
    options: ["Employee of the month awards","Performance incentives","Merit pay","Service awards"],
    correct: [3]
  },
  {
    question: "What type of insurance helps reduce the financial difficulties caused by workplace disability and injuries?",
    options: ["Health insurance","Medicare contributions","Workers' compensation insurance","Social Security contributions"],
    correct: [2]
  },
  {
    question: "An HR manager wants to assess whether the benefits offered by the organization are worth the costs. Which of the following methods can the HR manager use to determine this?",
    options: ["The comparative analysis method","The employee feedback method","The enjoyment analysis method","The annual cost method"],
    correct: [3]
  },
  {
    question: "An organization aims to reduce the cost of paying employee benefits. Which of the following options might they consider to reduce healthcare costs?",
    options: ["Eliminate coverage for pre-existing conditions","Offer defined coverage plans","Increase employee salaries","Restrict access to certain healthcare services"],
    correct: [1]
  },
  {
    question: "An organization aims to introduce mental health resources as part of its healthcare-related benefits. Hãy chọn 2 đáp án đúng",
    options: [
      "Paying for ergonomic office equipment",
      "Covering work-from-home injuries",
      "Covering the cost of therapy sessions with psychologists",
      "Offering free subscriptions to mental wellness apps"
    ],
    correct: [2,3]
  },
  {
    question: "True or False: Health maintenance organizations reduce the costs of healthcare for employers.",
    options: ["True","False"],
    correct: [1]
  },
  {
    question: "According to The Family and Medical Leave Act, which of the following is an example of continuous leave?",
    options: ["Parental leave","Short-term medical leave","Sick leave for a single day","Vacation leave"],
    correct: [0]
  },
  {
    question: "In what way can non-compliance affect an organization and its operations?",
    options: [
      "Expansion opportunities due to being perceived as innovative and industry-leading",
      "Long-term growth due to an increase in exposure and demand",
      "Loss of employees due to an increase in workloads",
      "Loss of reputation due to being perceived as unethical or irresponsible"
    ],
    correct: [3]
  },
  {
    question: "An organization offers employees assistance with finding information as part of its childcare benefits. What does this involve?",
    options: [
      "Sharing data about the cost and quality of available childcare with employees",
      "Conducting on-site medical check-ups for employees' children",
      "Providing employees' children with discounted gym memberships",
      "Offering employees financial assistance for their children's extracurricular activities"
    ],
    correct: [0]
  },
  {
    question: "After an accident involving an employee slipping on a wet floor at one of their locations, the senior management and HR teams at an organization decide to assess whether employees know about and are following safety protocols in the workplace. Which of the following would they use to see whether that is the case?",
    options: ["A safety incentive program","A safety audit","A safety awareness campaign","An accident prevention program"],
    correct: [1]
  },
  {
    question: "Fill in the blank: ________ involves, for example, standing behind you while using an ATM, a computer, or an electronic device to obtain personal information.",
    options: ["Social engineering","Tailgating","Shoulder surfing","Phishing"],
    correct: [2]
  },
  {
    question: "Fill in the blank: ________ harassment is when a person in authority, usually a supervisor, demands sexual favors from a lower ranking employee as a condition of getting or keeping a job benefit.",
    options: ["Cyberbullying","Stalking","Quid pro quo","Sexual"],
    correct: [2]
  },
  {
    question: "Which of the following are common examples of hostile work environment harassment? Hãy chọn 3 đáp án đúng",
    options: ["Sabotaging someone's work","Discussing sexual activities","Using crude or offensive language","Asking to have an employee transfer"],
    correct: [0,1,2]
  },
  {
    question: "True or false: In order to prevent sexual harassment, managers in an organization should lead by example and intervene as early as possible.",
    options: ["True","False"],
    correct: [0]
  },
  {
    question: "Fill in the blank: _______ involves eliminating jobs to improve the organization's productivity and profitability.",
    options: ["Growth","Downsizing","Mergers","Concentration"],
    correct: [1]
  },
  {
    question: "Fill in the blank: If a reporting employee is not satisfied with the outcome of their sexual harassment investigation, they can file a complaint with the ________ or file a lawsuit.",
    options: ["OSHA","ADA","EEOC","FDA"],
    correct: [2]
  },
  {
    question: "Which of the following is an example of mitigating risk?",
    options: [
      "Planning the next steps after several employees become sick from a flu outbreak in the office",
      "Implementing a strict work-from-home policy and closing the office in the case of a flu outbreak",
      "Conducting a risk assessment to identify potential health risks",
      "Offering employees a regular flu vaccinations and personal protective equipment such as masks at work"
    ],
    correct: [3]
  },
  {
    question: "Which of the following is an example of a chemical hazard?",
    options: ["Contaminated food","Unguarded machinery","Dirty needles","Radioactive material"],
    correct: [3]
  },
  {
    question: "Fill in the blank: Some _____ provide counseling and advisory services for personal issues, including child and elder care, adoption assistance, mental health counseling, and life event planning.",
    options: ["Employee assistance programs","Employee development programs","Employee wellness programs","Employee compensation programs"],
    correct: [0]
  },
  {
    question: "Which best practices do employees follow when they have access to unlimited paid time off?",
    options: [
      "The team does not affect time off as long as it's less than five days at a time",
      "They are expected to take a minimum number of days off each month",
      "They can take as much time off within reason and the team's needs",
      "They need to obtain approval from multiple managers for each day off"
    ],
    correct: [2]
  },
  {
    question: "Which of the following fundamental guidelines of retirement plans should employees know?",
    options: [
      "Retirement plans have no impact on an employee's financial security.",
      "Employers handle all aspects of retirement planning",
      "Retirement plans are most beneficial for senior employees.",
      "Employees must be 21 years old and have at least one year of service to qualify"
    ],
    correct: [3]
  },
  {
    question: "What is a 401(k)?",
    options: [
      "A government assistance program for low-income individuals",
      "A financial aid program initiated by the government that offers grants and scholarships to individuals pursuing higher education",
      "A retirement account that allows employees to save part of their wages and invest them in stocks, bonds, mutual funds, and other tools.",
      "A specialized government program that offers tax credits and subsidies to families during their retirement years, helping cover essential expenses"
    ],
    correct: [2]
  },
  {
    question: "An organization sets up retirement accounts for its employees, which they do not contribute to. Once they leave the organization, the employees can collect the funds anytime. What type of retirement plan does the organization provide its employees?",
    options: [
      "Simplified Employee Pension Plan",
      "Flexible Retirement Plan",
      "No-Savings Retirement Plan",
      "Adjustable Employee Pension Plan"
    ],
    correct: [0]
  },
  {
    question: "What is a simplified employee pension plan?",
    options: [
      "A retirement plan that involves employers setting aside money in retirement accounts for employees",
      "A type of health insurance plan that provides coverage for employees' medical expenses",
      "A government program that provides unemployment benefits to eligible employees.",
      "A financial investment that allows employees to purchase stocks and bonds"
    ],
    correct: [0]
  },
  {
    question: "An HR professional creates an employee pay schedule with two different components. What are these two components?",
    options: ["Base salary and overtime pay","Pay period and date of payment","Hours worked and commission","Gross income and the deductions"],
    correct: [1]
  },
  {
    question: "An HR manager considers implementing an HRIS to help with HR-related tasks. Which of the following should they consider before choosing a system?",
    options: ["How much employees earn","How many people are on the HR team","How many employees are full time","Who will have access to the information"],
    correct: [3]
  },
  {
    question: "Fill in the blank: Though simpler to manage than organization-owned servers, _____ may require additional effort and communication when it is time to dispose of employees' records.",
    options: ["public files","personal storage","paper files","cloud storage"],
    correct: [3]
  },
  {
    question: "As part of your HR tasks, you are required to handle compensation and benefits-related claims. Hãy chọn 2 đáp án đúng",
    options: ["Customer complaints","Wage and hour","Workers' compensation","Product liability"],
    correct: [1,2]
  },
  {
    question: "When does a Family and Medical Leave Act (FMLA) violation occur?",
    options: [
      "When an organization refuses or delays a valid FMLA request",
      "When an organization grants too many FMLA requests in a month",
      "When an employee takes FMLA leave for personal vacation",
      "When an employee requests longer than two weeks leave"
    ],
    correct: [0]
  },
  {
    question: "A company creates a clear message stating what they do, their audience, and plans for the future. They aim to inspire their employees by sharing insights into the company and its purpose. What did the company create?",
    options: ["Company ethics","Company values","Vision statement","Mission statement"],
    correct: [2]
  },
  {
    question: "Which of the following best practices should an organization follow when creating a mission statement?",
    options: [
      "A mission statement should be vague and generic, leaving space for interpretation.",
      "A mission statement should be long and complex, including industry vocabulary.",
      "A mission statement should focus on financial goals and profitability.",
      "A mission statement should inspire people and shape the organization's direction."
    ],
    correct: [3]
  },
  {
    question: "What four components of a vision statement should an organization consider?",
    options: [
      "Vision statements should be simple, captivating, measurable, and relevant.",
      "Vision statements should be temporary, changeable, relevant, and narrow in scope.",
      "Vision statements should be detailed, operational, focused, and specific to a small group of people.",
      "Vision statements should be ambitious, feasible, broad, and strategic."
    ],
    correct: [3]
  },
  {
    question: "An organization's leadership shares a statement that informs employees how to conduct business. What did they share with their employees?",
    options: ["An ethics code","A value statement","A mission statement","A vision statement"],
    correct: [1]
  },
  {
    question: "As an HR professional, you aim to inform employees about the behaviors your company restricts or prohibits. What source of information helps you achieve your goal?",
    options: ["A code of ethics","A mission statement","A company overview","A company tagline"],
    correct: [0]
  },
  {
    question: "Why is training an effective part of an organization's employee communication strategy?",
    options: [
      "Training allows organizations to share information quickly with employees",
      "Employees receive this on their first day and can refer to it when they have any questions",
      "All organizations are required to offer mandatory training",
      "Training offers employees skills and knowledge while promoting a shared understanding of processes and procedures"
    ],
    correct: [3]
  },
  {
    question: "Fill in the blank: _____ should be an ongoing process to ensure an organization's long-term success.",
    options: ["Training","Incentive refinement","Behavior examination","Remote work"],
    correct: [0]
  },
  {
    question: "As an HR professional, you aim to detail your organization's culture to understand and make it more inclusive. Which of the following steps should you follow?",
    options: ["Publish a company-wide newsletter","Ask a select few employees for their opinions","Conduct anonymous surveys","Conduct a training session"],
    correct: [2]
  },
  {
    question: "Which of the following is a diversity and inclusion initiative an organization might implement?",
    options: ["Training","Ethics policies","Performance workshops","Mentorship"],
    correct: [0]
  },
  {
    question: "How does flexible scheduling help an organization attract a more diverse workforce and appeal to diverse candidates?",
    options: [
      "It allows employees to work longer hours",
      "It allows the organization to prioritize specific religious holidays over others",
      "It gives certain employees preferential treatment",
      "It shows the organization understands individual circumstances, such as time off for religious holidays"
    ],
    correct: [3]
  },
  {
    question: "What are the four main types of unions?",
    options: ["Local, national, federation, and international","Local, national, independent, and international","Trade, independent, local, and international","Professional, craft, trade, and industrial"],
    correct: [0]
  },
  {
    question: "Which of the following are considered safety issues in the workplace? Hãy chọn 2 đáp án đúng",
    options: ["HIV/AIDS infection","Lack of protective gear","Repetitive motion","Lack of fire protection measures"],
    correct: [1,3]
  },
  {
    question: "Fill in the blank: ________ occurs when employees refuse to comply with authority figures or do not follow orders.",
    options: ["Inappropriate behavior","Violence","Insubordination","Poor work performance"],
    correct: [2]
  },
  {
    question: "Which of the following laws requires employers to allow employees to purchase a health care coverage extension after being terminated or resigning?",
    options: ["ACA","HIPAA","COBRA","ADA"],
    correct: [2]
  },
  {
    question: "True or False: Job titles and tasks must be identical for the Equal Pay Act and Fair Pay Act to apply.",
    options: ["True","False"],
    correct: [1]
  },
  {
    question: "What is the role of the Taft-Hartley Act in labor relations?",
    options: [
      "It identifies certain union activities as 'unfair labor practices'",
      "It provides financial support to labor unions",
      "It enables employees to strike without any restrictions",
      "It allows unions to set their work hours and overtime rules"
    ],
    correct: [0]
  },
  {
    question: "What strategy would you consider implementing to build a sense of involvement within an organization?",
    options: ["Weekly costume parties","Work teams","Office pranks","Mandatory yoga sessions"],
    correct: [1]
  },
  {
    question: "What does employee feedback include?",
    options: [
      "How employees feel about their colleagues, their personal life, and their salary",
      "How employees feel about their work, their peers, their managers, and the organization",
      "The number of vacation days employees plan to take the following year",
      "The projects they prefer to work on"
    ],
    correct: [1]
  },
  {
    question: "Which benefits might an organization introduce to help employees achieve a healthy work-life balance?",
    options: ["Shifting working hours","Sabbaticals","Mandatory overtime","Free lunch"],
    correct: [1]
  },
  {
    question: "An organization hosts an informal party for employees every quarter. What type of employee recognition does this refer to?",
    options: ["Rewards program","Diversity program","Recognition program","Special events"],
    correct: [3]
  },
  {
  question: "What is employee buy-in?",
  options: ["How content employees are with their work conditions and environment.","When employees are committed to the mission and goals of an organization.","The meaningful connections employees have with their managers and coworkers.","When employees take ownership in the organization's decision-making processes."],
  correct: [2]
},
{
  question: "How do questions on a five-point scale work?",
  options: ["Employees are asked to provide a written essay explaining their thoughts and opinions","Employees are given a series of multiple-choice questions to assess their understanding of the organization","Employees read a statement and are asked to select one choice from Strongly Agree to Strongly Disagree","Employees are asked to describe their satisfaction in five or fewer words"],
  correct: [3]
},
{
  question: "Fill in the blank: _____ is the process of setting goals, measuring progress, and rewarding or correcting employees.",
  options: ["Performance evaluation","Employee management","Performance management","Expectation management"],
  correct: [3]
},
{
  question: "Over the course of the year, a manager has used various assessment methods, including regular check-ins, performance reviews, and performance metrics, to assess progress, accomplishments, and areas for improvement. Which step of the performance management cycle are they in?",
  options: ["Provide feedback","Define performance expectations","Adjust or continue behavior","Measure and evaluate performance"],
  correct: [4]
},
{
  question: "Which of the following can be included in an employee's disciplinary record? Hãy chọn 3 đáp án đúng",
  options: ["Disciplinary conversations","Corrective actions","Misbehavior","Previous employers' complaints"],
  correct: [1,2,3]
},
{
  question: "Signs of violent behavior can include poor attendance, inconsistent work patterns, and fractured or nonexistent workplace relationships. What are some others? Hãy chọn 3 đáp án đúng",
  options: ["Evidence of drug or alcohol use or abuse","Heavy interest in firearms and violent acts","Unpredictable behavior","Working a lot of overtime"],
  correct: [1,2,3]
},
{
  question: "What are the characteristics of a healthy workplace? Hãy chọn 3 đáp án đúng",
  options: ["Teams consensus around common goals","Team members respect each other's ideas","Team members remain objective","Team members make discussions personal or respond emotionally"],
  correct: [1,2,3]
},
{
  question: "Why would an organization introduce skill-based pay? Hãy chọn 2 đáp án đúng",
  options: ["It simplifies payroll processes","It reduces employee turnover","It encourages employees to develop new expertise","It improves employees' job performance"],
  correct: [3,4]
},
{
  question: "An organization aims to introduce mental health resources as part of its healthcare-related benefits. Hãy chọn 2 đáp án đúng",
  options: ["Paying for ergonomic office equipment","Covering work-from-home injuries","Covering the cost of therapy sessions with psychologists","Offering free subscriptions to mental wellness apps"],
  correct: [3,4]
},
{
  question: "Which of the following are common examples of hostile work environment harassment? Hãy chọn 3 đáp án đúng",
  options: ["Sabotaging someone's work","Discussing sexual activities","Using crude or offensive language","Asking to have an employee transfer"],
  correct: [1,2,3]
},
{
  question: "Which of the following are considered safety issues in the workplace? Hãy chọn 2 đáp án đúng",
  options: ["HIV/AIDS infection","Lack of protective gear","Repetitive motion","Lack of fire protection measures"],
  correct: [2,4]
},
{
  question: "As part of your HR tasks, you are required to handle compensation and benefits-related claims. Hãy chọn 2 đáp án đúng",
  options: ["Customer complaints","Wage and hour","Workers' compensation","Product liability"],
  correct: [2,3]
},
{
  question: "Which of the following can be included in an employee's disciplinary record? Hãy chọn 3 đáp án đúng",
  options: ["Disciplinary conversations","Corrective actions","Misbehavior","Previous employers' complaints"],
  correct: [1,2,3]
},
{
  question: "Signs of violent behavior can include poor attendance, inconsistent work patterns, and fractured or nonexistent workplace relationships. What are some others? Hãy chọn 3 đáp án đúng",
  options: ["Evidence of drug or alcohol use or abuse","Heavy interest in firearms and violent acts","Unpredictable behavior","Working a lot of overtime"],
  correct: [1,2,3]
},
{
  question: "How do Human resource information systems (HRIS) improve HR's efficiency?",
  options: ["By offering legal advice and guidance","By providing personalized mentoring and development for employees","By providing advanced capabilities that predict employee performance and behavior","By coordinating tasks such as timekeeping, payroll, scheduling, recruiting, workforce planning, and benefits eligibility"],
  correct: [4]
},
{
  question: "What are the characteristics of a healthy workplace? Hãy chọn 3 đáp án đúng",
  options: ["Teams consensus around common goals","Team members respect each other's ideas","Team members remain objective","Team members make discussions personal or respond emotionally"],
  correct: [1,2,3]
},
{
  question: "An HR department offers a $100 incentive payment to employees who suggest candidates to the organization to help with recruitment during a growth phase.",
  options: ["Working with local temporary staffing agencies","Offering incentives such as relocation or bonuses to new hires","Encouraging current employees to refer candidates","Laying off one department to make way for the new employees"],
  correct: [3]
},
{
  question: "Which of the following are two types of risk mindsets?",
  options: ["Risk-interest and risk-available","Risk-engaged and risk-tolerant","Risk-averse and risk-exploratory","Risk-averse and risk-tolerant"],
  correct: [4]
},
{
  question: "Which of the following acts requires that employers accommodate employees with disabilities by making reasonable changes in the workplace?",
  options: ["National Labor Relations Act","Workers' Accommodation Act of 1968","Americans with Disabilities Act","Ableism in the Workplace Act of 1975"],
  correct: [3]
},
{
  question: "Which of the following describes a workplace conflict relating to values?",
  options: ["Workload distribution and behavior incidents","Miscommunication and deadline constraints","Differing religious, moral, ethical, or political beliefs affect relationships between employees","Differing skills, experience, and time management abilities between employees"],
  correct: [3]
},
{
  question: "What are the four stages of strategic planning?",
  options: ["Vision, mission, goals, and objectives","Analysis, development, implementation, and evaluation","Forecasting, benchmarking, monitoring, and evaluating","Analysis, strategy, exploration, and grading"],
  correct: [2]
},
{
  question: "What is a compressed work schedule?",
  options: ["A work schedule that requires employees to work irregular and unpredictable hours","A work schedule that involves alternating between day and night shifts","A work schedule that allows employees to perform a certain number of work hours in fewer work days each week","A work schedule that requires employees to work longer hours each day but fewer weeks per month"],
  correct: [3]
},
{
  question: "Fill in the blank: One of the most common survey question types is the _____, in which employees read a statement and are asked to select one choice from on a spectrum from Strongly Agree to Strongly Disagree.",
  options: ["five-point scale","multiple-choice selection","open-ended question","ranking scale"],
  correct: [1]
},
{
  question: "During the evaluation phase of the performance management cycle, a manager monitors an employee's technical skills and ability to meet project goals. What assessment methods do they likely use to measure the employee's performance?",
  options: ["Regular check-ins","Employee self-assessment","Customer feedback","Co-worker observations"],
  correct: [1]
},
{
  question: "Why is it important for managers to consider sensitivity when conducting performance evaluations?",
  options: ["It helps managers constructively convey their personal preferences and biases during evaluations","It allows them to prevent unnecessary negative feelings while motivating employees to improve their performance","It enables managers to focus on employees' weaknesses and areas for improvement","It ensures efficiency and timeliness in the evaluation process"],
  correct: [2]
},
{
  question: "During the goal-setting phase of the MBO process, a manager and an employee discuss and define the objectives for the upcoming year. Among the objectives, there are routine tasks the employee must perform.",
  options: ["Occasional tasks determined solely by the managers without employee involvement","Infrequent tasks for employee development and training","Tasks focused on personal hobbies and interests","Ongoing tasks that establish a level of quality"],
  correct: [3]
},
{
  question: "Fill in the blank: Organizations assist employees in developing their careers and increasing productivity by implementing a _____.",
  options: ["job analysis system","performance management system","an employee discipline system","benefits system"],
  correct: [2]
},
{
  question: "True or False: The most common behavioral method for employee evaluation is the BARS method.",
  options: ["True","False"],
  correct: [1]
},
{
  question: "The HR team uses a ranking method to sort the sales team based on each employee's performance.",
  options: ["It lists all employees in order from the best performers to the worst","It lists all employees in order of their length of time worked","It groups all employees based on their commissions","It groups all employees according to their experience and seniority"],
  correct: [1]
},
{
  question: "What rating method relies on instances of especially good or poor employee performance?",
  options: ["Critical Incident Method","BARS Appraisal System","Checklist Method","MBO Event System"],
  correct: [1]
},
{
  question: "Which of the following is a strength of the performance appraisal process?",
  options: ["Performance appraisals focus solely on identifying improvement areas and addressing performance gaps","It only occurs annually to align with organizational deadlines","A good performance appraisal process reinforces good behavior","It is a one-way communication from the manager to the employee"],
  correct: [3]
},
{
  question: "What is a common reason for dismissing an employee?",
  options: ["Lack of social skills","Taking family or medical leave","Unsatisfactory performance","Personal conflicts outside of the workplace"],
  correct: [3]
},
{
  question: "Progressive discipline is a form of organizational due process. What does due process refer to?",
  options: ["A process of immediately terminating employees without allowing them to address their behavior","A system of maintaining records of disciplinary communications and employee misbehavior","A system of applying disciplinary actions without following established procedures","Employees will be notified of impending actions and will be allowed to defend themselves, if necessary, before any employment decisions are made."],
  correct: [3]
},{
  question: "Which of the following can be included in an employee's disciplinary record? Hãy chọn 3 đáp án đúng",
  options: ["Disciplinary conversations","Corrective actions","Misbehavior","Previous employers' complaints"],
  correct: [1,2,3]
},
{
  question: "Signs of violent behavior can include poor attendance, inconsistent work patterns, and fractured or nonexistent workplace relationships. What are some others? Hãy chọn 3 đáp án đúng",
  options: ["Evidence of drug or alcohol use or abuse","Heavy interest in firearms and violent acts","Unpredictable behavior","Working a lot of overtime"],
  correct: [1,2,3]
},
{
  question: "How do Human resource information systems (HRIS) improve HR's efficiency?",
  options: ["By offering legal advice and guidance","By providing personalized mentoring and development for employees","By providing advanced capabilities that predict employee performance and behavior","By coordinating tasks such as timekeeping, payroll, scheduling, recruiting, workforce planning, and benefits eligibility"],
  correct: [4]
},
{
  question: "What are the characteristics of a healthy workplace? Hãy chọn 3 đáp án đúng",
  options: ["Teams consensus around common goals","Team members respect each other's ideas","Team members remain objective","Team members make discussions personal or respond emotionally"],
  correct: [1,2,3]
},
{
  question: "An HR department offers a $100 incentive payment to employees who suggest candidates to the organization to help with recruitment during a growth phase.",
  options: ["Working with local temporary staffing agencies","Offering incentives such as relocation or bonuses to new hires","Encouraging current employees to refer candidates","Laying off one department to make way for the new employees"],
  correct: [3]
},
{
  question: "Which of the following are two types of risk mindsets?",
  options: ["Risk-interest and risk-available","Risk-engaged and risk-tolerant","Risk-averse and risk-exploratory","Risk-averse and risk-tolerant"],
  correct: [4]
},
{
  question: "Which of the following acts requires that employers accommodate employees with disabilities by making reasonable changes in the workplace?",
  options: ["National Labor Relations Act","Workers' Accommodation Act of 1968","Americans with Disabilities Act","Ableism in the Workplace Act of 1975"],
  correct: [3]
},
{
  question: "Which of the following describes a workplace conflict relating to values?",
  options: ["Workload distribution and behavior incidents","Miscommunication and deadline constraints","Differing religious, moral, ethical, or political beliefs affect relationships between employees","Differing skills, experience, and time management abilities between employees"],
  correct: [3]
},
{
  question: "What are the four stages of strategic planning?",
  options: ["Vision, mission, goals, and objectives","Analysis, development, implementation, and evaluation","Forecasting, benchmarking, monitoring, and evaluating","Analysis, strategy, exploration, and grading"],
  correct: [2]
},
{
  question: "What is a compressed work schedule?",
  options: ["A work schedule that requires employees to work irregular and unpredictable hours","A work schedule that involves alternating between day and night shifts","A work schedule that allows employees to perform a certain number of work hours in fewer work days each week","A work schedule that requires employees to work longer hours each day but fewer weeks per month"],
  correct: [3]
},
{
  question: "Fill in the blank: One of the most common survey question types is the _____, in which employees read a statement and are asked to select one choice from on a spectrum from Strongly Agree to Strongly Disagree.",
  options: ["five-point scale","multiple-choice selection","open-ended question","ranking scale"],
  correct: [1]
},
{
  question: "During the evaluation phase of the performance management cycle, a manager monitors an employee's technical skills and ability to meet project goals. What assessment methods do they likely use to measure the employee's performance?",
  options: ["Regular check-ins","Employee self-assessment","Customer feedback","Co-worker observations"],
  correct: [1]
},
{
  question: "Why is it important for managers to consider sensitivity when conducting performance evaluations?",
  options: ["It helps managers constructively convey their personal preferences and biases during evaluations","It allows them to prevent unnecessary negative feelings while motivating employees to improve their performance","It enables managers to focus on employees' weaknesses and areas for improvement","It ensures efficiency and timeliness in the evaluation process"],
  correct: [2]
},
{
  question: "During the goal-setting phase of the MBO process, a manager and an employee discuss and define the objectives for the upcoming year. Among the objectives, there are routine tasks the employee must perform.",
  options: ["Occasional tasks determined solely by the managers without employee involvement","Infrequent tasks for employee development and training","Tasks focused on personal hobbies and interests","Ongoing tasks that establish a level of quality"],
  correct: [4]
},
{
  question: "Fill in the blank: Organizations assist employees in developing their careers and increasing productivity by implementing a _____.",
  options: ["job analysis system","performance management system","an employee discipline system","benefits system"],
  correct: [2]
},
{
  question: "True or False: The most common behavioral method for employee evaluation is the BARS method.",
  options: ["True","False"],
  correct: [1]
},
{
  question: "The HR team uses a ranking method to sort the sales team based on each employee's performance.",
  options: ["It lists all employees in order from the best performers to the worst","It lists all employees in order of their length of time worked","It groups all employees based on their commissions","It groups all employees according to their experience and seniority"],
  correct: [1]
},
{
  question: "What rating method relies on instances of especially good or poor employee performance?",
  options: ["Critical Incident Method","BARS Appraisal System","Checklist Method","MBO Event System"],
  correct: [1]
},
{
  question: "Which of the following is a strength of the performance appraisal process?",
  options: ["Performance appraisals focus solely on identifying improvement areas and addressing performance gaps","It only occurs annually to align with organizational deadlines","A good performance appraisal process reinforces good behavior","It is a one-way communication from the manager to the employee"],
  correct: [3]
},
{
  question: "What is a common reason for dismissing an employee?",
  options: ["Lack of social skills","Taking family or medical leave","Unsatisfactory performance","Personal conflicts outside of the workplace"],
  correct: [3]
},
{
  question: "Progressive discipline is a form of organizational due process. What does due process refer to?",
  options: ["A process of immediately terminating employees without allowing them to address their behavior","A system of maintaining records of disciplinary communications and employee misbehavior","A system of applying disciplinary actions without following established procedures","Employees will be notified of impending actions and will be allowed to defend themselves, if necessary, before any employment decisions are made."],
  correct: [4]
},
];

// ====== DOM ======
const testArea = document.getElementById("testArea");
const submitBtn = document.getElementById("submitBtn");
const resultDiv = document.getElementById("result");
const timerDiv = document.getElementById("timer");

let userAnswers = {};
let currentTest = [];

// ====== Random 60 câu ======
function getRandomQuestions(arr, num) {
    return [...arr].sort(()=>0.5-Math.random()).slice(0,num);
}

// ====== Load câu hỏi ======
function loadQuestions() {
    testArea.innerHTML = "";
    resultDiv.innerHTML = "";
    submitBtn.disabled = false;
    userAnswers = {};

    const numQuestions = Math.min(60, questions.length);
    currentTest = getRandomQuestions(questions, numQuestions);

    currentTest.forEach((q,i)=>{
        const qDiv = document.createElement("div");
        qDiv.className = "question";

        const h4 = document.createElement("div");
        h4.textContent = `Câu ${i+1}. ${q.question}`;
        qDiv.appendChild(h4);

        const optDiv = document.createElement("div");
        optDiv.className = "options";

        q.options.forEach((opt,j)=>{
            const span = document.createElement("div");
            span.className = "option";
            span.dataset.index = j;

            if(q.correct.length>1){
                // nhiều đáp án
                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.dataset.index = j;
                span.appendChild(checkbox);
                span.appendChild(document.createTextNode(opt));

                checkbox.addEventListener("change", ()=>{
                    const checkboxes = optDiv.querySelectorAll("input");
                    const selected = Array.from(checkboxes).filter(cb=>cb.checked).map(cb=>parseInt(cb.dataset.index));
                    userAnswers[i] = selected;
                    // highlight xanh nhạt
                    Array.from(optDiv.children).forEach((s,idx)=>{
                        s.classList.remove("selected");
                        if(selected.includes(idx)) s.classList.add("selected");
                    });
                });

            } else {
                // 1 đáp án
                span.textContent = opt;
                span.addEventListener("click", ()=>{
                    const options = optDiv.querySelectorAll(".option");
                    options.forEach(o=>o.classList.remove("selected"));
                    span.classList.add("selected");
                    userAnswers[i] = [parseInt(span.dataset.index)];
                });
            }

            optDiv.appendChild(span);
        });

        qDiv.appendChild(optDiv);
        testArea.appendChild(qDiv);
    });
}

// ====== Submit bài ======
submitBtn.addEventListener("click", ()=>{
    let score = 0;

    currentTest.forEach((q,i)=>{
        const spans = testArea.children[i].querySelectorAll(".option");
        const ans = userAnswers[i] || [];

        if(q.correct.length === 1){
            if(ans[0] === q.correct[0]) score++;
            spans.forEach((span,j)=>{
                span.classList.remove("selected");
                if(j === q.correct[0]) span.classList.add("correct");
                else if(ans.includes(j)) span.classList.add("wrong");
                span.style.pointerEvents = "none";
                const cb = span.querySelector("input");
                if(cb) cb.disabled = true;
            });
        } else {
            const isCorrect = ans.length === q.correct.length && ans.every(a=>q.correct.includes(a));
            if(isCorrect) score++;
            spans.forEach((span,j)=>{
                span.classList.remove("selected");
                if(q.correct.includes(j)) span.classList.add("correct");
                else if(ans.includes(j)) span.classList.add("wrong");
                const cb = span.querySelector("input");
                if(cb) cb.disabled = true;
            });
        }
    });

    resultDiv.textContent = `Bạn được ${score} / ${currentTest.length} điểm.`;
    submitBtn.disabled = true;
});

// ====== Đồng hồ 50 phút ======
let timeLeft = 50*60; // 50 phút
const timerId = setInterval(()=>{
    const minutes = Math.floor(timeLeft/60).toString().padStart(2,"0");
    const seconds = (timeLeft%60).toString().padStart(2,"0");
    timerDiv.textContent = `Thời gian còn lại: ${minutes}:${seconds}`;
    if(timeLeft<=0){
        clearInterval(timerId);
        submitBtn.click(); // tự động nộp khi hết giờ
    }
    timeLeft--;
},1000);

// ====== Bắt đầu ======
loadQuestions();
