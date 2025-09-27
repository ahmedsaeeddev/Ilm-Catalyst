# **App Name**: IlmSaathi

## Core Features:

- Assessment Agent: Serves micro-quizzes from a mock API, infers mastery, and detects misconceptions to guide the adaptation agent.
- Content Curation: Fetches curriculum-aligned passages and practice items from the provided datasets (Punjab, Sindh, National Curriculum) based on the assessment results and recommendations from the adaptation agent.
- Language Bridge: Explains content and assessment questions in Urdu ↔ English code-switching to simplify concepts at grade-appropriate levels, using a generative AI tool when concepts are too complex to reduce difficulty and improve comprehension.
- Adaptation Agent: Dynamically adjusts the learning path based on signals such as accuracy, time-on-task, and hints requested from the user.
- Safety & Policy Agent: Enforces curriculum scope and prevents off-topic or unsafe guidance by filtering content based on the curriculum.
- Chat Interface: Presents a simple, intuitive chat-like interface where the agents respond in sequence, creating a conversational learning experience.
- Offline Learning Pack: Allows users to download/export a 1-day bundle as a JSON/HTML that runs without internet access.

## Style Guidelines:

- Primary color: Slate blue (#7A99B3), reminiscent of academic settings.
- Background color: Very light grey (#F0F2F5), a desaturated version of the primary color.
- Accent color: Muted green (#94B3A7), for call to action items and language selection.
- Body and headline font: 'PT Sans', a humanist sans-serif providing a modern yet warm feel suitable for both headlines and body text.
- Use clear, educational icons from a public set like Material Design to represent different agents and content types.
- Chat bubbles for agent responses and user input.
- Subtle transition animations to signal agent handoffs.