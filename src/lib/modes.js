const topics = ['Food', 'Travel', 'Family', 'Hobbies', 'School', 'Health', 'Daily routine'];

export const MODES = [
  { heading: 'Free chat', color: 'green', options: [{ title: 'Free chat', scenario: 'Free chat about anything.' }] },
  {
    heading: 'Pick a topic',
    color: 'purple',
    options: topics.map((title) => ({ title, scenario: `Keep the conversation on the topic: ${title}.` })),
  },
  {
    heading: 'Roleplay',
    color: 'orange',
    options: [
      { title: 'Order at a café', scenario: 'Roleplay: you are a waiter, the learner is a customer.' },
      { title: 'Ask for directions', scenario: 'Roleplay: you are a local, the learner is a lost visitor.' },
      { title: 'At the clinic', scenario: 'Roleplay: you are a patient, the learner is the doctor taking a history.' },
      { title: 'Job interview', scenario: 'Roleplay: you are a friendly interviewer, the learner is the applicant.' },
    ],
  },
];
