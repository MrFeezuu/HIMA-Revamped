export type InterestDimension = 'Technology' | 'Health' | 'Science' | 'Agriculture' | 'CreativeArts' | 'Business' | 'Education' | 'Social' | 'Engineering' | 'Environment';
export type TraitDimension = 'ProblemSolving' | 'Communication' | 'Leadership' | 'Empathy' | 'Persistence' | 'Curiosity' | 'Organisation' | 'Collaboration';
export type CreativityDimension = 'IdeaGeneration' | 'Experimentation' | 'DesignThinking' | 'Adaptability';

export interface OptionScores {
  interests?: Partial<Record<InterestDimension, number>>;
  traits?: Partial<Record<TraitDimension, number>>;
  creativity?: Partial<Record<CreativityDimension, number>>;
}

export interface AssessmentOption {
  id: string;
  text: string;
  hausa: string;
  emoji: string;
  scores: OptionScores;
}

export interface AssessmentQuestion {
  id: string;
  category: 'interests' | 'traits' | 'creativity';
  text: string;
  hausa: string;
  options: AssessmentOption[];
}

export const assessmentQuestions: AssessmentQuestion[] = [
  // INTERESTS
  {
    id: 'q1',
    category: 'interests',
    text: 'What do you enjoy doing most?',
    hausa: 'Mene ne kake son yin shi mafi yawa?',
    options: [
      { id: 'q1a', emoji: '🔧', text: 'Building or fixing things', hausa: 'Gina ko gyara abubuwa', scores: { interests: { Engineering: 3, Technology: 2 } } },
      { id: 'q1b', emoji: '🤝', text: 'Helping or taking care of people', hausa: 'Taimakon ko kula da mutane', scores: { interests: { Health: 3, Social: 2 } } },
      { id: 'q1c', emoji: '🎨', text: 'Drawing, creating or writing', hausa: 'Zane, ƙirƙira ko rubutu', scores: { interests: { CreativeArts: 3 }, creativity: { DesignThinking: 2 } } },
      { id: 'q1d', emoji: '🧩', text: 'Solving puzzles and maths problems', hausa: 'Warware tambayoyi da lissafi', scores: { interests: { Science: 2, Technology: 2 } } },
    ],
  },
  {
    id: 'q2',
    category: 'interests',
    text: 'Which subject do you enjoy most at school?',
    hausa: 'Wane darasin kake son mafi yawa a makaranta?',
    options: [
      { id: 'q2a', emoji: '🔢', text: 'Mathematics', hausa: 'Lissafi', scores: { interests: { Science: 2, Engineering: 2, Technology: 1 } } },
      { id: 'q2b', emoji: '🌿', text: 'Basic Science / Agriculture', hausa: 'Kimiyya ta Asali / Noma', scores: { interests: { Science: 2, Agriculture: 3 } } },
      { id: 'q2c', emoji: '🗣️', text: 'English / Social Studies', hausa: 'Turanci / Nazarin Zamantakewa', scores: { interests: { Education: 2, Social: 2, Business: 1 } } },
      { id: 'q2d', emoji: '💻', text: 'Computer Studies / Technical', hausa: 'Nazarin Kwamfuta / Fasaha', scores: { interests: { Technology: 3, Engineering: 2 } } },
    ],
  },
  {
    id: 'q3',
    category: 'interests',
    text: 'Where would you most like to work when you grow up?',
    hausa: "Ina kake son aiki fiye da ko'ina sa kai ya girma?",
    options: [
      { id: 'q3a', emoji: '🏥', text: 'A hospital or health centre', hausa: 'Asibiti ko cibiyar kiwon lafiya', scores: { interests: { Health: 3 } } },
      { id: 'q3b', emoji: '🌾', text: 'A farm or in the open nature', hausa: 'Gonaki ko cikin yanayi', scores: { interests: { Agriculture: 3, Environment: 2 } } },
      { id: 'q3c', emoji: '🏢', text: 'An office or business', hausa: 'Ofishi ko kasuwanci', scores: { interests: { Business: 3, Education: 1 } } },
      { id: 'q3d', emoji: '🔬', text: 'A laboratory or research centre', hausa: 'Dakin gwaje-gwaje ko cibiyar bincike', scores: { interests: { Science: 3, Technology: 1 } } },
    ],
  },
  {
    id: 'q4',
    category: 'interests',
    text: 'What kind of problems do you like to think about?',
    hausa: 'Wane irin matsaloli kake son tunani a kansu?',
    options: [
      { id: 'q4a', emoji: '🌍', text: 'Problems that affect our environment and nature', hausa: 'Matsalolin da suke shafar muhalli da yanayi', scores: { interests: { Environment: 3, Agriculture: 1 } } },
      { id: 'q4b', emoji: '👨‍💼', text: 'How to start a business or make money', hausa: 'Yadda ake fara kasuwanci ko samun kuɗi', scores: { interests: { Business: 3 } } },
      { id: 'q4c', emoji: '🏗️', text: 'How to build and design structures', hausa: 'Yadda ake gina da tsara gine-gine', scores: { interests: { Engineering: 3 } } },
      { id: 'q4d', emoji: '📚', text: 'How to teach or explain things to others', hausa: 'Yadda ake koyarwa ko bayyana abubuwa', scores: { interests: { Education: 3, Social: 1 } } },
    ],
  },
  {
    id: 'q5',
    category: 'interests',
    text: 'What do you enjoy doing in your free time?',
    hausa: 'Mene ne kake son yi a lokacin hutu?',
    options: [
      { id: 'q5a', emoji: '🎮', text: 'Playing games or working with tech', hausa: 'Wasa ko aiki da fasaha', scores: { interests: { Technology: 3 } } },
      { id: 'q5b', emoji: '🎵', text: 'Making music, art or crafts', hausa: 'Yin kiɗa, zane ko sana\'a', scores: { interests: { CreativeArts: 3 }, creativity: { DesignThinking: 1 } } },
      { id: 'q5c', emoji: '📖', text: 'Reading or learning new things', hausa: 'Karatu ko koyon sabbin abubuwa', scores: { interests: { Education: 2, Science: 1 }, traits: { Curiosity: 2 } } },
      { id: 'q5d', emoji: '🤸', text: 'Sports, outdoor or community activities', hausa: 'Wasanni, waje ko ayyukan al\'umma', scores: { interests: { Social: 2 }, traits: { Collaboration: 2 } } },
    ],
  },
  // TRAITS
  {
    id: 'q6',
    category: 'traits',
    text: 'When you face a difficult problem, what do you usually do?',
    hausa: 'Idan ka fuskanci matsala mai wuya, me kake yi yawanci?',
    options: [
      { id: 'q6a', emoji: '🔍', text: 'Try different solutions until I find one that works', hausa: 'Gwada hanyoyi daban-daban har na sami mafita', scores: { traits: { ProblemSolving: 3, Persistence: 2 } } },
      { id: 'q6b', emoji: '🗨️', text: 'Ask someone for help and talk it through', hausa: 'Nemi taimako kuma tattauna', scores: { traits: { Communication: 3, Collaboration: 2 } } },
      { id: 'q6c', emoji: '🧘', text: 'Think quietly by myself first', hausa: 'Tunani cikin kwanciyar hankali da farko', scores: { traits: { Curiosity: 2, Organisation: 2 } } },
      { id: 'q6d', emoji: '📝', text: 'Make a plan or list of steps to follow', hausa: 'Tsara shiri ko jerin matakan da za a bi', scores: { traits: { Organisation: 3, ProblemSolving: 1 } } },
    ],
  },
  {
    id: 'q7',
    category: 'traits',
    text: 'Your friend is upset and feeling sad. What do you do?',
    hausa: 'Abokinka yana cikin damuwa kuma yana jin baƙin ciki. Mene ne za ka yi?',
    options: [
      { id: 'q7a', emoji: '🫂', text: 'Sit with them and listen carefully', hausa: 'Zauna tare da su kuma saurara da kyau', scores: { traits: { Empathy: 3, Communication: 2 } } },
      { id: 'q7b', emoji: '💡', text: 'Try to help them find a solution to their problem', hausa: 'Yi ƙoƙari ka taimake su su sami mafita', scores: { traits: { ProblemSolving: 2, Empathy: 1 } } },
      { id: 'q7c', emoji: '🎯', text: 'Organise something fun to cheer them up', hausa: 'Tsara wani abu mai daɗi don faranta musu rai', scores: { traits: { Leadership: 2, Collaboration: 2 } } },
      { id: 'q7d', emoji: '📢', text: 'Tell other friends so everyone can help', hausa: 'Sanar da sauran abokai don kowa ya taimaka', scores: { traits: { Communication: 2, Collaboration: 3 } } },
    ],
  },
  {
    id: 'q8',
    category: 'traits',
    text: 'In a group project at school, which role do you prefer?',
    hausa: 'A aikin ƙungiya a makaranta, wane matsayi kake son ɗauka?',
    options: [
      { id: 'q8a', emoji: '👑', text: 'The leader who organises everyone', hausa: 'Shugaban da ke tsara kowa', scores: { traits: { Leadership: 3, Organisation: 2 } } },
      { id: 'q8b', emoji: '🎨', text: 'The one who makes it look good and creative', hausa: 'Wanda ke sa shi ya zama kyau da ƙirƙira', scores: { traits: { Collaboration: 2 }, creativity: { DesignThinking: 2 } } },
      { id: 'q8c', emoji: '📊', text: 'The one who researches and finds information', hausa: 'Wanda ke bincike kuma nemo bayanan', scores: { traits: { Curiosity: 3, ProblemSolving: 1 } } },
      { id: 'q8d', emoji: '🤜', text: 'Making sure everyone works well together', hausa: 'Tabbatar da kowa yana aiki da kyau tare', scores: { traits: { Collaboration: 3, Empathy: 2 } } },
    ],
  },
  {
    id: 'q9',
    category: 'traits',
    text: 'How do you feel when you are given a very challenging task?',
    hausa: 'Yaya kake jin lokacin da aka ba ka aikin da yake da wahala?',
    options: [
      { id: 'q9a', emoji: '🔥', text: 'Excited — I love a good challenge!', hausa: 'Murna — Ina son kalubale mai kyau!', scores: { traits: { Persistence: 3, Curiosity: 2 } } },
      { id: 'q9b', emoji: '🎯', text: 'Focused — I break it into smaller steps', hausa: 'Mai maida hankali — Ina raba shi zuwa ƙananan matakan', scores: { traits: { Organisation: 3, ProblemSolving: 2 } } },
      { id: 'q9c', emoji: '🤝', text: 'Collaborative — I find a team to work with', hausa: 'Haɗin kai — Ina nema ƙungiya don aiki tare', scores: { traits: { Collaboration: 3, Communication: 1 } } },
      { id: 'q9d', emoji: '📚', text: 'Studious — I research until I understand it', hausa: 'Mai karatu — Ina bincike har na fahimta', scores: { traits: { Curiosity: 3, Persistence: 1 } } },
    ],
  },
  {
    id: 'q10',
    category: 'traits',
    text: 'You have a goal that will take a long time to achieve. What do you do?',
    hausa: 'Kana da manufa da zata ɗauki lokaci mai tsawo don cimma. Mene ne kake yi?',
    options: [
      { id: 'q10a', emoji: '📅', text: 'Make a step-by-step plan and follow it', hausa: 'Tsara shiri mataki-mataki kuma bi shi', scores: { traits: { Organisation: 3, Persistence: 2 } } },
      { id: 'q10b', emoji: '🏃', text: 'Keep pushing even when it gets hard', hausa: 'Ci gaba da ƙoƙari ko da ya yi wuya', scores: { traits: { Persistence: 3 } } },
      { id: 'q10c', emoji: '💬', text: 'Talk to others for support and advice', hausa: 'Yi magana da wasu don goyon baya da shawara', scores: { traits: { Communication: 2, Empathy: 1, Collaboration: 2 } } },
      { id: 'q10d', emoji: '🔄', text: 'Adjust my approach when things aren\'t working', hausa: 'Canza hanyata idan abubuwa ba su yi aiki ba', scores: { traits: { Curiosity: 2, ProblemSolving: 2 }, creativity: { Adaptability: 2 } } },
    ],
  },
  // CREATIVITY
  {
    id: 'q11',
    category: 'creativity',
    text: 'You are given an empty cardboard box. What would you rather do with it?',
    hausa: 'An ba ka akwatin katako da ba a yi amfani da shi. Me kake son yi da shi?',
    options: [
      { id: 'q11a', emoji: '🏠', text: 'Build a model house or vehicle from it', hausa: 'Gina ƙirar gida ko hanyar sufuri daga gare shi', scores: { creativity: { IdeaGeneration: 2, Experimentation: 2 } } },
      { id: 'q11b', emoji: '🎨', text: 'Paint or draw on it to make it beautiful', hausa: 'Zana ko sassaka don sa shi ya zama kyau', scores: { creativity: { DesignThinking: 3 } } },
      { id: 'q11c', emoji: '🔬', text: 'Use it for a science experiment', hausa: 'Yi amfani da shi don gwajin kimiyya', scores: { creativity: { Experimentation: 3 } } },
      { id: 'q11d', emoji: '💭', text: 'Think of as many different uses as possible', hausa: 'Tunani akan amfani da yawa daban-daban', scores: { creativity: { IdeaGeneration: 3, Adaptability: 1 } } },
    ],
  },
  {
    id: 'q12',
    category: 'creativity',
    text: 'You need to explain something complex to a younger student. How do you do it?',
    hausa: 'Kana buƙatar bayyana wani abu mai rikitarwa ga ɗalibin da yake ƙanana. Yaya kake yi?',
    options: [
      { id: 'q12a', emoji: '🖼️', text: 'Draw pictures or diagrams to show them', hausa: 'Zana hotuna ko zane don nuna musu', scores: { creativity: { DesignThinking: 3 } } },
      { id: 'q12b', emoji: '🎭', text: 'Act it out or use real objects', hausa: 'Nuna shi ko amfani da abubuwa na gaskiya', scores: { creativity: { Adaptability: 2, IdeaGeneration: 1 } } },
      { id: 'q12c', emoji: '📝', text: 'Break it into simple steps and explain each one', hausa: 'Raba shi zuwa matakan sauƙi kuma bayyana kowane', scores: { creativity: { Adaptability: 2 }, traits: { Organisation: 1 } } },
      { id: 'q12d', emoji: '🎮', text: 'Make a game or activity out of it', hausa: 'Yi wasa ko aiki daga gare shi', scores: { creativity: { IdeaGeneration: 3, DesignThinking: 1 } } },
    ],
  },
  {
    id: 'q13',
    category: 'creativity',
    text: 'You have free time to work on any project you choose. What do you pick?',
    hausa: 'Kana da lokutin hutu don aiki a kan kowane aiki da ka zaɓa. Mene ne ka zaɓa?',
    options: [
      { id: 'q13a', emoji: '📱', text: 'Build an app or website to solve a problem', hausa: 'Gina app ko shafin yanar gizo don warware matsala', scores: { creativity: { Experimentation: 2, IdeaGeneration: 2 }, interests: { Technology: 2 } } },
      { id: 'q13b', emoji: '🌻', text: 'Start a small community garden or project', hausa: 'Fara ƙaramin gonar al\'umma ko aikin', scores: { creativity: { IdeaGeneration: 2 }, interests: { Agriculture: 2, Environment: 1 } } },
      { id: 'q13c', emoji: '🎬', text: 'Make a short film, comic, or artwork', hausa: 'Yi fim ɗin gajere, zane mai ban dariya ko fasaha', scores: { creativity: { DesignThinking: 3 }, interests: { CreativeArts: 2 } } },
      { id: 'q13d', emoji: '📊', text: 'Research a topic I\'m curious about and share findings', hausa: 'Bincika batu da nake sha\'awa a kai kuma raba abubuwan da na gano', scores: { creativity: { Experimentation: 2 }, traits: { Curiosity: 2 } } },
    ],
  },
  {
    id: 'q14',
    category: 'creativity',
    text: 'You notice a problem in your school. What is your first reaction?',
    hausa: 'Ka lura da matsala a makarantarka. Mene ne farkon aikin ka?',
    options: [
      { id: 'q14a', emoji: '🗺️', text: 'Map out all possible solutions on paper', hausa: 'Rubuta dukkan yiwuwar mafita a takarda', scores: { creativity: { IdeaGeneration: 3 }, traits: { Organisation: 1 } } },
      { id: 'q14b', emoji: '🔎', text: 'Research how others have solved similar problems', hausa: 'Bincika yadda wasu suka warware matsaloli masu kamanceceniya', scores: { creativity: { Experimentation: 2 }, traits: { Curiosity: 2 } } },
      { id: 'q14c', emoji: '🎯', text: 'Jump in and try the most obvious solution first', hausa: 'Shiga kuma gwada mafitar da ta fi bayyane da farko', scores: { creativity: { Adaptability: 3 } } },
      { id: 'q14d', emoji: '👥', text: 'Gather a group and brainstorm ideas together', hausa: 'Tara ƙungiya kuma tattauna ra\'ayoyi tare', scores: { creativity: { IdeaGeneration: 2 }, traits: { Collaboration: 2, Leadership: 1 } } },
    ],
  },
  {
    id: 'q15',
    category: 'creativity',
    text: 'Which of these would you rather create?',
    hausa: 'Wanne daga cikin waɗannan kake son ƙirƙira?',
    options: [
      { id: 'q15a', emoji: '🏗️', text: 'Something that solves a real problem for people', hausa: 'Wani abu da ke warware matsala ta gaskiya ga mutane', scores: { creativity: { IdeaGeneration: 2, Experimentation: 2 }, traits: { Empathy: 1 } } },
      { id: 'q15b', emoji: '🎶', text: 'Something beautiful — music, art or design', hausa: 'Wani abu mai kyau — kiɗa, zane ko tsari', scores: { creativity: { DesignThinking: 3 }, interests: { CreativeArts: 2 } } },
      { id: 'q15c', emoji: '📡', text: 'Something that uses new technology or science', hausa: 'Wani abu da ke amfani da fasaha ta zamani ko kimiyya', scores: { creativity: { Experimentation: 3 }, interests: { Technology: 2, Science: 1 } } },
      { id: 'q15d', emoji: '📋', text: 'A plan or system that helps a group work better', hausa: 'Shiri ko tsari da ke taimakawa ƙungiya ta yi aiki mafi kyau', scores: { creativity: { Adaptability: 2 }, traits: { Organisation: 2, Leadership: 1 } } },
    ],
  },
];


export function calculateResults(answers: Record<string, string>) {
  const interests: Record<string, number> = {
    Technology: 0, Health: 0, Science: 0, Agriculture: 0,
    CreativeArts: 0, Business: 0, Education: 0, Social: 0,
    Engineering: 0, Environment: 0,
  };
  const traits: Record<string, number> = {
    ProblemSolving: 0, Communication: 0, Leadership: 0, Empathy: 0,
    Persistence: 0, Curiosity: 0, Organisation: 0, Collaboration: 0,
  };
  const creativity: Record<string, number> = {
    IdeaGeneration: 0, Experimentation: 0, DesignThinking: 0, Adaptability: 0,
  };

  assessmentQuestions.forEach(q => {
    const answerId = answers[q.id];
    if (!answerId) return;
    const option = q.options.find(o => o.id === answerId);
    if (!option) return;
    if (option.scores.interests) {
      Object.entries(option.scores.interests).forEach(([k, v]) => { interests[k] = (interests[k] || 0) + (v || 0); });
    }
    if (option.scores.traits) {
      Object.entries(option.scores.traits).forEach(([k, v]) => { traits[k] = (traits[k] || 0) + (v || 0); });
    }
    if (option.scores.creativity) {
      Object.entries(option.scores.creativity).forEach(([k, v]) => { creativity[k] = (creativity[k] || 0) + (v || 0); });
    }
  });

  const topInterests = Object.entries(interests).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => k);
  const topTraits = Object.entries(traits).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => k);
  const topCreativity = Object.entries(creativity).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k]) => k);

  return { interests, traits, creativity, topInterests, topTraits, topCreativity };
}
