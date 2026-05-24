// Mock AI responses for supportive chat
export const mockAIResponses = [
  // For health/symptoms
  {
    keywords: ['fatigue', 'tired', 'exhausted', 'no energy'],
    responses: [
      'Fatigue is common during cancer treatment and recovery. Have you considered: regular light exercise, staying hydrated, and getting enough sleep? It\'s important to listen to your body and rest when needed.',
      'Feeling tired is your body\'s way of telling you it needs rest. Be gentle with yourself. Many find that taking short walks and maintaining good sleep habits helps manage fatigue.',
      'Fatigue can be frustrating, but remember it doesn\'t define you. Pacing your activities and taking breaks throughout the day can help. What helps you feel most energized?'
    ]
  },
  {
    keywords: ['pain', 'hurt', 'ache'],
    responses: [
      'Pain management is important. Have you discussed pain relief options with your healthcare team? There are many approaches, from medication to physical therapy and complementary techniques.',
      'I\'m sorry you\'re experiencing pain. It\'s worth tracking when the pain occurs and what helps relieve it. This information can be valuable when discussing options with your care team.',
      'Pain can affect your quality of life. Please don\'t hesitate to reach out to your healthcare provider. There are many evidence-based treatments available.'
    ]
  },
  {
    keywords: ['anxious', 'worried', 'scared', 'afraid', 'anxiety'],
    responses: [
      'It\'s completely normal to feel anxious during this journey. Many find that talking to others, journaling, or practicing mindfulness helps. Have you considered connecting with a counselor or support group?',
      'Anxiety is a common experience. Grounding techniques like deep breathing, meditation, or physical activity can help. You\'re not alone in feeling this way.',
      'Your feelings are valid. Taking things one day at a time and focusing on what you can control might help. Have you tried any stress-relief activities?'
    ]
  },
  {
    keywords: ['nausea', 'sick', 'vomiting'],
    responses: [
      'Nausea can be managed with proper medication and dietary adjustments. Small, frequent meals and ginger tea work for some people. Have you discussed anti-nausea medications with your doctor?',
      'Try eating cool foods, avoiding strong smells, and staying hydrated. Eating smaller portions more frequently often helps. Definitely talk to your care team if nausea persists.',
      'Nausea is a treatable side effect. Many patients find relief with proper medication and simple dietary changes. What have you tried so far?'
    ]
  },
  // For emotional support
  {
    keywords: ['lonely', 'isolated', 'alone'],
    responses: [
      'Feeling lonely is understandable, but you\'re part of a community here. Connecting with others who understand your journey can be incredibly meaningful. Have you explored our community matching feature?',
      'You\'re not alone in this. Many people feel isolated during cancer treatment, but there are people who understand and want to support you. Let\'s help you find your community.',
      'Isolation is a real challenge, but reaching out is a sign of strength. Whether through our platform, support groups, or friends, connection is healing.'
    ]
  },
  {
    keywords: ['hope', 'positive', 'strong', 'grateful'],
    responses: [
      'That\'s wonderful to hear! Your positive attitude is a strength. Many find that gratitude and hope help them navigate this journey. Keep taking things one day at a time.',
      'Your resilience is inspiring. Holding onto hope while being realistic about challenges is a powerful approach. You\'re doing great.',
      'I\'m glad you\'re feeling hopeful. That mindset can make a real difference. Continue to celebrate small victories and lean on your support system.'
    ]
  },
  {
    keywords: ['help', 'support', 'how', 'what can i'],
    responses: [
      'I\'m here to listen and support you. Whether you want to talk about symptoms, emotions, or need advice on resources, I\'m ready to help. What\'s on your mind?',
      'You\'ve taken a great step by reaching out. I can help with information about managing side effects, connecting with community, or just being a listening ear.',
      'Support looks different for everyone. We have health tracking, community connections, resources, and I\'m always here to chat. What would be most helpful right now?'
    ]
  },
  // Default responses
  {
    keywords: ['hello', 'hi', 'hey', 'thanks', 'thank you'],
    responses: [
      'Hi there! I\'m here to support you on your cancer journey. How can I help you today?',
      'Hello! It\'s nice to connect with you. What brings you here today?',
      'You\'re welcome! I\'m always here if you need someone to talk to or advice. What\'s on your mind?'
    ]
  }
]

export function getMockAIResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase()
  
  for (const responseGroup of mockAIResponses) {
    if (responseGroup.keywords.some(keyword => lowerMessage.includes(keyword))) {
      const responses = responseGroup.responses
      return responses[Math.floor(Math.random() * responses.length)]
    }
  }
  
  // Default response if no keywords match
  const defaultResponses = [
    'That\'s an important point. Thank you for sharing. Can you tell me more about what you\'re experiencing?',
    'I hear you. Many people feel the same way. What would help you most right now?',
    'I appreciate you sharing that. Remember, you\'re not alone on this journey. How are you coping with everything?',
    'That\'s a valid concern. Have you had a chance to discuss this with your healthcare team?',
  ]
  
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
}
