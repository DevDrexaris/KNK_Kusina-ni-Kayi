export const adminGreetings = ["What's good,", "What's the word,", 'Wassup,', "What's poppin',"];

export const randomAdminGreeting = () =>
  adminGreetings[Math.floor(Math.random() * adminGreetings.length)];
