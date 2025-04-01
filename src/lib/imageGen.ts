import axios from "axios";

interface ImageGenProps {
  prompt: string;
  imageType: string;
}

interface ImageGenResponse {
  result: {
    id: string;
  };
  success: boolean;
}

// export default async function imageGen({ prompt, imageType }: ImageGenProps): Promise<string> {
//   const response = await axios.post<ImageGenResponse>(
//     "https://taleplotter-image-gen.elishasmile31472.workers.dev/",
//     {
//       prompt,
//       imageType,
//     },
//     {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     }
//   );

//   if (!response.data.success) {
//     throw new Error("Image generation failed");
//   }
//   return response.data.result.id;
// }

export default async function ({ prompt, imageType }: ImageGenProps): Promise<string> {
  console.log(prompt, imageType);
  return "/images/storyPlaceholder";
}
