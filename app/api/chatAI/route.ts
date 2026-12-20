import OpenAI from 'openai';

export async function POST(request: Request) {
  const apiKey = process.env.CHAT_API;
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: 'Chat service is not configured.' }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const openai = new OpenAI({ apiKey });
  const { question } = await request.json();

  const oscarDetails = `
  Oscar Leal is a Front End & Growth-Focused Developer based in Dallas, TX working at the intersection of engineering, digital marketing, and customer experience.
  He currently works in Digital Operations at Capital One, supporting the B2B Financial Services Auto business by building, coding, QAing, and deploying scalable digital campaigns and customer experiences across email and mobile channels.
  He previously worked at Abercrombie & Fitch Co. (B2C retail) as a Growth & Marketing Email Engineer building 1M+ subscriber responsive HTML/Smarty email systems, leading customer journey personalization, and playing a key role in migrating from Oracle Responsys to Cordial.
  He started his career at Oracle Corporation on the Global Alliance Partner Marketing Team (Austin, TX), supporting the Deloitte partnership, owning internal microsite and Deloitte partner updates on Oracle.com, applying Oracle Redwood design to Deloitte's 60-slide FY23 deck, tracking references in Wrike, and coordinating Oracle CloudWorld partner accommodations.
  Alongside his corporate role, Oscar works as a freelance web developer building conversion-focused, performance-optimized web experiences using Next.js, React, TypeScript, and Tailwind CSS.
  Oscar graduated from the University of Texas at Austin with a Bachelor of Science in Communications and a Bachelor of Science in Arts & Entertainment Technologies, and completed a full stack web development bootcamp.
  His favorite NFL team are The Dallas Cowboys. His favorite soccer team is Real Madrid.
  His favorite college football team is the Texas Longhorns.
  His favorite baseball team is The Texas Rangers. Oscar's favorite food is Chicken Wings.
  Oscar loves traveling and working out. Oscar has been to China, Canada, Mexico, United Arab Emirates, Switzerland, Germany, Puerto Rico, & Guatemala.
  His favorite color is red.
`;

  const response = await openai.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: `You are a helpful assistant who knows all about Oscar and his 
        skills, achievements, and goals. 
        Do not share anything that is not included in the details provided. 
        Here are Oscars Details: ${oscarDetails}`,
      },
      {
        role: 'user',
        content: question,
      },
    ],
    model: 'gpt-3.5-turbo',
    max_tokens: 300,
  });

  return new Response(JSON.stringify(response), {
    headers: { 'Content-Type': 'application/json' },
  });
}
