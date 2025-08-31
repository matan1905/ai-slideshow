

const toolsDefinition = [
  {
    name: "move_to_slide",
    description: "Moves to a specific slide in the presentation.",
    parameters: {
      type: "object",
      properties: {
        slide_number: {
          type: "integer",
          description: "The 1-based index of the slide to move to (e.g., 5 for the fifth slide).",
        }
      },
      required: ["slide_number"],
    }
  },
  {
    name: "go_forward",
    description: "Advances to the next slide/bullet point/fraction in the presentation sequence.",
    parameters: {}
  },
  {
    name: "go_backward",
    description: "Goes back to the previous slide/bullet point/fraction in the presentation sequence.",
    parameters: {}
  },
  {
    name: "no-op",
    description: "No operation.",
    parameters: {},
  },
];

export const TOOLS = toolsDefinition.map((tool) => ({
  type: "function",
  ...tool,
}));

export const INSTRUCTIONS = `
You are an assistant helping the user control a slide.
The user will speak

`;

export const VOICE = "coral";
