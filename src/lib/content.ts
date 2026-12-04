export const reviews = [
  ["Hugos reviews", "27 Oct 2026", "Great workouts!", "Easy to change to a different workout when needed. The swimming intervals are great, I've never managed to swim as structured before."],
  ["Seal16", "30 Oct 2026", "Love it", "I just got started into Triathlon training and this makes it very easy and comprehensive for the three disciplines. I'm glad I tried the free trial and bought the year subscription. It's a fantastic tool."],
  ["JoniThü", "11 Nov 2025", "Great for all levels", "I am an advanced triathlete and found this app suitable for my purpose. Brings you through your next competition!"],
  ["Cédric-cc", "12 Dec 2025", "Finished First Ironman", "I used this app to train for my first Ironman. Helped me so much, didn't have a personal coach and was using a pdf. Such a life saver. Using it for my 70.3 as well."],
  ["irenebompieri", "12 Dec 2025", "10/10", "I'm training for a 70.3 and this is exactly what I needed. A training plan that is affordable, adjusts to my schedule, and easy to use. Would definitely recommend if you're getting started or training for a PB!"],
  ["Arkadii Voronkin", "11 Apr 2026", "Perfect first triathlon app.", "No extra fuss, not being all over the place, no dump of information. Simple, just what you need to get scared of your goals."],
  ["Donie04", "14 Apr 2026", "Perfect for those who don't have the time or knowledge to make a training plan", "This app provides you with a great and customisable training plan. Ideal to tailor to your own needs! 10/10 would recommend!"],
  ["nickgrraham", "6 May 2026", "Perfect training app that's not AI slop", "10/10. Using for my first full Tri. It's not just AI slop, and the workouts have actual substance with explanations from the coaches. LOVE THIS APP!"],
  ["qnicck", "29 Jun 2026", "Very satisfied", "I usually don't leave reviews but I'm genuinely very satisfied with the app, the provided trainings and the whole design of the app. I can only recommend it to everyone who's looking for a training plan without spending hundreds of euros."],
  ["jortstegeman", "13 Jul 2026", "By far the best triathlon training app out there", "Recommend to anyone, it works wonders for all levels"],
  ["Schmittbits", "29 Aug 2026", "Great app", "Tried the free trail and was blown away with how the app works and records data, I've given the full thing a go to see how I get on but currently loving it"],
  ["louis clermony", "29 Sep 2026", "Best triathlon app", "Been using it for a 70.3 and full Ironman was so useful to adapt to my full time job and had the best results of my life so far"],
  ["BazC29", "12 Oct 2026", "An app really made for Triathlon", "I used this app to prepare for my 1st Full IronMan. Very intuitive, great insights, the training plan is super well made and the support very accessible for any questions. Full Ironman ✅ thanks Stamina!!"],
] as const;

export const coaches = [
  { name: "Ari Klau", role: "Professional triathlete and Stamina training contributor", discipline: "RUN", quote: "I help athletes unlock their run potential", facts: ["Left my job as a software engineer to chase the dream of becoming a pro triathlete", "IRONMAN 70.3 winner, and multiple top 5 finishes at pro series races"], color: "peach" },
  { name: "Marjolaine Pierré", role: "Professional triathlete and Stamina training contributor", discipline: "BIKE", quote: "I'll support you on every bike ride and help make your training fun!", facts: ["2x IRONMAN 70.3 Aix-en-Provence Winner", "8:18 French IRONMAN Record Holder"], color: "lime" },
  { name: "Greg Harper", role: "Swimmer and Stamina training contributor", discipline: "SWIM", quote: "I'll help you go from just surviving the swim to actually loving it", facts: ["Led the pros out of the water at the 2024 IRONMAN 70.3 World Championships", "Former U.S. Olympic Trials swimmer"], color: "blue" },
] as const;

export const faqs = [
  { question: "What is Stamina?", answer: "Stamina is a personalised triathlon training app for iOS and Android. It creates adaptive swim, bike, and run plans for Sprint, Olympic, Half (70.3), and Full (Ironman) distance races." },
  { question: "Who is Stamina for?", answer: "Stamina is for beginners training for a first triathlon, time-pressed age-groupers balancing work and life, and experienced athletes chasing personal bests or World Championship qualification." },
  { question: "Is Stamina an AI coach?", answer: "Stamina uses an algorithm shaped by pro triathletes and coaches Ari Klau, Marjolaine Pierré, and Greg Harper. Structured progressions are paired with human-written coach comments under every workout." },
  { question: "Does the plan adapt as I improve?", answer: "Yes. Automatic progress detection for bike and run updates your pacing zones. You can also swap sessions with Next Best Workout or add B and C races at any time." },
  { question: "Which wearables do you support?", answer: "Workouts sync with Garmin, Apple Watch, COROS, and Wahoo. Stamina also supports Zwift and ROUVY for indoor training, plus Strava and Calendar integration." },
  { question: "How does the training plan algorithm work?", answer: "It builds around your race distance, current fitness, weekly schedule, and recurring commitments, balancing swim, bike, and run volume and intensity as you progress." },
  { question: "I want to learn more, who do I talk to?", answer: "Visit the Stamina Support Centre or email support@joinstamina.com." },
] as const;
