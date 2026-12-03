const programs = [
  { id: 1, name: 'First Steps', level: 'Beginner', goal: 'Fitness', weeks: 6, perWeek: 3, price: 3900, icon: 'fa-person-walking', desc: 'A gentle introduction to exercise: basic movements, technique and building a habit for those just starting out.' },
  { id: 2, name: 'Shred 8', level: 'Intermediate', goal: 'Weight loss', weeks: 8, perWeek: 4, price: 5900, icon: 'fa-fire', desc: 'A mix of interval cardio and weight training to burn body fat.' },
  { id: 3, name: 'Mass Builder', level: 'Intermediate', goal: 'Muscle', weeks: 12, perWeek: 4, price: 7400, icon: 'fa-dumbbell', desc: 'Muscle-group split with progressive overload for building muscle mass.' },
  { id: 4, name: 'Power 5x5', level: 'Advanced', goal: 'Muscle', weeks: 10, perWeek: 5, price: 8900, icon: 'fa-bolt', desc: 'Strength through the basic lifts: squat, deadlift, press and row.' },
  { id: 5, name: 'Yoga Flow', level: 'Beginner', goal: 'Flexibility', weeks: 6, perWeek: 3, price: 3500, icon: 'fa-spa', desc: 'Morning flows for mobility, breathing and relaxing the back.' },
  { id: 6, name: 'HIIT Express', level: 'Intermediate', goal: 'Weight loss', weeks: 6, perWeek: 4, price: 4900, icon: 'fa-stopwatch', desc: 'Short, intense 30-minute workouts for busy people.' },
  { id: 7, name: 'Mobility Pro', level: 'Advanced', goal: 'Flexibility', weeks: 8, perWeek: 4, price: 5200, icon: 'fa-child-reaching', desc: 'Advanced joint work and stretching for athletes and recreational lifters.' },
  { id: 8, name: 'Cardio Boost', level: 'Beginner', goal: 'Fitness', weeks: 8, perWeek: 3, price: 4200, icon: 'fa-heart-pulse', desc: 'Running, cycling and rowing: we build endurance step by step.' },
  { id: 9, name: 'Athlete 12', level: 'Advanced', goal: 'Fitness', weeks: 12, perWeek: 6, price: 9900, icon: 'fa-medal', desc: 'A sports preparation cycle with strength, speed and endurance in one plan.' },
  { id: 10, name: 'Core Stability', level: 'Beginner', goal: 'Flexibility', weeks: 6, perWeek: 3, price: 3300, icon: 'fa-child-reaching', desc: 'Exercises for core stability and a healthy back, no equipment and no heavy load.' },
  { id: 11, name: 'Running Start', level: 'Beginner', goal: 'Fitness', weeks: 8, perWeek: 3, price: 4500, icon: 'fa-person-running', desc: 'From your first easy 10 minutes to 5 kilometres of non-stop running.' },
  { id: 12, name: 'Fat Burn Lite', level: 'Beginner', goal: 'Weight loss', weeks: 6, perWeek: 3, price: 4100, icon: 'fa-leaf', desc: 'A gentler weight loss program: brisk walking, cardio machines and basic strength work.' },
  { id: 13, name: 'Bodyweight Basics', level: 'Beginner', goal: 'Muscle', weeks: 8, perWeek: 3, price: 3700, icon: 'fa-hand-fist', desc: 'Push-ups, pull-ups and squats with your own weight as the foundation for strength.' },
  { id: 14, name: 'Spin & Sweat', level: 'Intermediate', goal: 'Fitness', weeks: 6, perWeek: 4, price: 4800, icon: 'fa-person-biking', desc: 'Group spinning classes with music for better endurance and calorie burn.' },
  { id: 15, name: 'Aqua Fit', level: 'Intermediate', goal: 'Flexibility', weeks: 8, perWeek: 3, price: 5100, icon: 'fa-person-swimming', desc: 'Water workouts that protect your joints while improving mobility and endurance.' },
  { id: 16, name: 'Strength Split', level: 'Intermediate', goal: 'Muscle', weeks: 10, perWeek: 4, price: 6900, icon: 'fa-weight-hanging', desc: 'A four-day upper and lower body split for steady strength gains.' },
  { id: 17, name: 'Trail Challenge', level: 'Advanced', goal: 'Fitness', weeks: 10, perWeek: 5, price: 8200, icon: 'fa-mountain', desc: 'Preparation for trail races: hill repeats, intervals and long runs.' },
  { id: 18, name: 'Cut & Define', level: 'Advanced', goal: 'Weight loss', weeks: 12, perWeek: 5, price: 9400, icon: 'fa-apple-whole', desc: 'Muscle definition with a controlled calorie deficit and a nutrition plan.' }
];


const trainers = [
  { name: 'Marko Petrović', role: 'Strength coach', years: 9, desc: 'Specialist in strength training and recovery after injuries.' },
  { name: 'Jelena Stanković', role: 'Yoga instructor', years: 7, desc: 'Leads group yoga classes and one-on-one mobility work.' },
  { name: 'Nikola Ilić', role: 'Conditioning coach', years: 6, desc: 'HIIT, running and preparation for recreational competitions.' },
  { name: 'Ana Marković', role: 'Nutritionist', years: 8, desc: 'Creates meal plans tailored to the goals of our members.' }
];


const reviews = [
  { name: 'Stefan M.', stars: 5, text: 'I lost eight kilos in two months with the Shred 8 program. The trainers track your progress week by week.' },
  { name: 'Milica J.', stars: 5, text: 'Yoga Flow fixed the back problems I got from sitting in an office. The atmosphere is really pleasant.' },
  { name: 'Dušan R.', stars: 4, text: 'Mass Builder is well structured, and the equipment is always in excellent condition.' }
];

const faq = [
  { q: 'Do I need any workout experience?', a: 'No. Programs marked "Beginner" are made for people entering a gym for the first time, and a trainer demonstrates every exercise.' },
  { q: 'How long is one workout?', a: 'Most workouts last between 45 and 60 minutes, and HIIT Express lasts 30 minutes.' },
  { q: 'Can I cancel my membership?', a: 'Yes, you can cancel a program up to 48 hours before the first workout, at no cost.' },
  { q: 'How does the promo code work?', a: 'Enter the code FIT10 in the cart for a 10% discount, or STUDENT15 for 15% off if you are a student.' },
  { q: 'Where is the gym and when is it open?', a: 'We are in Belgrade, in New Belgrade. We are open every day from 06:00 to 23:00.' }
];

const promoCodes = { FIT10: 10, STUDENT15: 15 };
