import type { CharacterId } from "./characters";

export type Option = {
  text: string;
  scores: Partial<Record<CharacterId, number>>;
};

export type Question = {
  text: string;
  options: Option[];
};

// Fixed order: every question's 5 texts must follow this order
const ORDER: CharacterId[] = ["nirei", "suo", "sugishita", "kiryu", "tsugeura"];

function q(text: string, answers: [string, string, string, string, string]): Question {
  return {
    text,
    options: answers.map((a, i) => ({ text: a, scores: { [ORDER[i]]: 1 } })),
  };
}

export const questions: Question[] = [
  q("How do you like to spend a free afternoon?", [
    "Going out to learn and explore new things (e.g. a new bakery in my area)",
    "Doing something quiet and refined (e.g. reading a book) in my own space",
    "Staying somewhere comfortable where nobody bothers me",
    "Doing whatever feels right in the moment",
    "Getting out and staying active, maybe a walk or run",
  ]),
  q("What role do you usually play in a group?", [
    "The one who keeps everyone connected",
    "The one who sees the bigger picture and gets things done",
    "The one who doesn't show up",
    "The one who keeps the mood easy",
    "The one who can be counted on no matter what",
  ]),
  q("Which of your qualities do you value most?", [
    "Paying attention to people's habits",
    "Being empathetic and caring",
    "Staying loyal",
    "Being understanding of others' views",
    "Being real and genuine",
  ]),
  q("How do you prepare for something important?", [
    "Gather as much information as I can",
    "Think through how it could go and plan my response",
    "Nothing much",
    "Stay flexible and adjust as I go",
    "Stick to what I know works and trust it",
  ]),
  q("A close friend is having a hard time. You...", [
    "Notice early and check in",
    "Offer quiet, practical support",
    "Stay close, even if I don't say much",
    "Quietly investigate to figure out what's wrong",
    "Cheer them on and lift their spirits",
  ]),
  q("What do you value most in a friendship?", [
    "Feeling like I truly belong",
    "Understanding each other without many words",
    "Unshakable loyalty",
    "The freedom to be myself",
    "Honesty and openness",
  ]),
  q("How do you deal with stress?", [
    "Talk it out with someone or write it down",
    "Take time alone to settle my thoughts",
    "Rest and stay quiet until it passes",
    "Do something that takes my mind off it",
    "Go for a walk",
  ]),
  q("A stranger asks you for help. You...", [
    "Help, and try to understand what's going on",
    "Help without even asking questions",
    "Help by solving the problem (a.k.a. with my fist)",
    "Help and make them feel at ease",
    "Jump in right away",
  ]),
  q("What do you notice first when you meet someone?", [
    "Small details about them (e.g. hair color, eye color, etc.)",
    "How they carry themselves",
    "Not much, honestly. I don't really care",
    "Whether they seem sincere and fun",
    "Their energy/vibe",
  ]),
  q("Pick a personal motto.", [
    "Everyone has a part worth playing",
    "Be mature and think clearly, always",
    "Stand by your people",
    "Live it your own way",
    "Give it everything",
  ]),
  q("How do you react to your own mistakes?", [
    "Replay them and learn from them",
    "Note them and quietly adjust",
    "Own them and move on",
    "Laugh them off and keep going",
    "Try again right away",
  ]),
  q("How would people describe the way you talk?", [
    "Chatty and curious",
    "Confusing but honest, with a touch of humor",
    "Short and direct",
    "Relaxed and easygoing",
    "Enthusiastic and expressive",
  ]),
  q("Something unexpected happens at a gathering. You...", [
    "Try to figure out what's going on",
    "Stay calm and see how it unfolds",
    "Stay near the people I trust",
    "Go with it",
    "Jump right in",
  ]),
  q("Which kind of person do you respect most?", [
    "Someone brave when it counts",
    "Someone fair and principled",
    "Someone devoted",
    "Someone true to themselves",
    "Someone dedicated to their craft",
  ]),
  q("What would you most like to be known for?", [
    "Being someone others could lean on",
    "Being unflappable",
    "Never walking away from the people who mattered",
    "Living authentically",
    "Never giving up",
  ]),
  q("What's your idea of comfort?", [
    "A good conversation",
    "A quiet moment to myself",
    "A familiar routine",
    "Something enjoyable that clears my head",
    "A hard effort followed by a good rest",
  ]),
  q("You walk into a room full of new people. You...", [
    "Try to learn who everyone is",
    "Observe first, then join in",
    "Find a quiet place to myself",
    "Blend in easily",
    "Introduce myself to everyone",
  ]),
  q("Someone disagrees with you. You...", [
    "Try to see where they're coming from",
    "Stay calm and make my point lightly",
    "Say few words or ignore them",
    "Look for common ground",
    "Say what I think plainly",
  ]),
  q("What makes you feel most capable?", [
    "Knowing the facts",
    "Being in control of myself",
    "Knowing my elders/seniors trust me",
    "Trusting my instincts",
    "Seeing my own progress",
  ]),
  q("Which compliment would you enjoy most?", [
    "\"You always notice things.\"",
    "\"You make it look too easy.\"",
    "\"You're someone I can depend on.\"",
    "\"You're so easy to be around.\"",
    "\"You're full of life.\"",
  ]),
  q("How do you feel about being the center of attention?", [
    "Nervous, but I secretly enjoy it",
    "I handle it gracefully and make a small joke about it",
    "I'd rather avoid it",
    "It's fine as long as there are no negative vibes",
    "I love it",
  ]),
  q("How do you usually make decisions?", [
    "Gather opinions and information first",
    "Weigh the options privately",
    "Go with what I know is right",
    "Follow what feels right",
    "Ask someone I trust and see what they decide",
  ]),
  q("Which kind of day sounds best?", [
    "Lots of friends around and everyone having a good time",
    "Watching my friends have fun",
    "Sleeping",
    "Having a good time with a loved one",
    "Tackling a new challenge I set for myself",
  ]),
  q("You see someone being treated unfairly. You...", [
    "Speak up, even if I'm scared",
    "Step in and set it right",
    "Step in quietly",
    "Stand up for them gently, without making a fuss",
    "Make it known loud and clear",
  ]),
  q("Which quality do you look for most in a close friend?", [
    "Warmth",
    "Depth",
    "Sincerity",
    "Kindness",
    "Positivity",
  ]),
  q("What do you do when you have to wait?", [
    "Watch the people around me",
    "Use the time to think",
    "Zone out peacefully",
    "Find something to occupy myself",
    "Can't sit still",
  ]),
  q("How do you react when someone praises you?", [
    "Flustered, but happy",
    "A graceful thank-you and praise them back",
    "A quick nod and a blush at the side",
    "A warm smile and giggles",
    "Pure enthusiasm",
  ]),
  q("What matters most about how you present yourself?", [
    "Standing out in a fun way",
    "Looking put together",
    "Feeling comfortable",
    "Expressing who I am",
    "Being ready to move",
  ]),
  q("Which challenge would you take on?", [
    "Learning something I'm bad at",
    "A puzzle that needs patience",
    "Besting someone I've always measured myself against",
    "Something nobody expects me to do",
    "Pushing past a physical limit",
  ]),
  q("What do you need in order to feel at home?", [
    "A community that accepts me",
    "A space where the people I care about are",
    "A few people I trust completely",
    "Room to be myself",
    "Lively people around me",
  ]),
  q("You disagree with the group's plan. You...", [
    "Raise my concern and offer another idea",
    "Go along, but quietly steer it",
    "Say so bluntly",
    "Suggest a compromise",
    "Propose something bolder (or stupider)",
  ]),
  q("How would a close friend describe how you handle feelings?", [
    "Wears them openly",
    "Keeps them private",
    "Shows them through actions",
    "Keeps things upbeat n chill",
    "Says exactly what they feel, LOUDLY",
  ]),
  q("How do you want others to feel around you?", [
    "Supported",
    "Safe",
    "Protected",
    "Accepted",
    "Motivated",
  ]),
];