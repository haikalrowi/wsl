// "use client";

// import { loadStoryblokBridge } from "@storyblok/react";

// // `storyblokInit()` runs only on the server, so the browser loads the Visual Editor bridge here.
// export function StoryblokBridge() {
//   return (
//     <div
//       hidden
//       ref={(instance) => {
//         if (!instance) {
//           return;
//         }

//         // Storyblok adds `_storyblok_tk` only to the Visual Editor's preview URL.
//         if (!window.location.search.includes("_storyblok_tk")) {
//           return;
//         }

//         loadStoryblokBridge().catch(() => null);
//       }}
//     ></div>
//   );
// }
