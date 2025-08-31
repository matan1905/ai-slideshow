import React, { useEffect, useState, useRef } from "react";
import "./scene.css";
import Reveal from 'reveal.js';
import 'reveal.js/dist/reveal.css';
import 'reveal.js/dist/theme/white_contrast_compact_verbatim_headers.css';
import RevealMarkdown from "reveal.js/plugin/markdown/markdown";
import RevealHighlight from "reveal.js/plugin/highlight/highlight";
import  "reveal.js/plugin/highlight/zenburn.css";
import {slideshow} from "@/components/slideshow";

interface ToolCall {
  name: string;
  arguments: any;
}

interface SceneProps {
  toolCall: ToolCall;
}

const Deck: React.FC<SceneProps> = ({ toolCall }) => {
  const deckDivRef = useRef<HTMLDivElement>(null); // reference to deck container div
  const deckRef = useRef<Reveal.Api | null>(null); // reference to deck reveal instance

  useEffect(() => {
    // Prevents double initialization in strict mode
    if (deckRef.current) return;

    deckRef.current = new Reveal(deckDivRef.current!, {
      transition: "slide",
      // other config options
    });

    deckRef.current.initialize({
      plugins: [RevealMarkdown, RevealHighlight],
    }).then(() => {
      // good place for event handlers and plugin setups
      deckRef.current!.on('resize', (event) => {
        // event.scale, event.oldScale, event.size

      });
    });

    return () => {
      try {
        if (deckRef.current) {
          deckRef.current.destroy();
          deckRef.current = null;
        }
      } catch (e) {
        console.warn("Reveal.js destroy call failed.");
      }
    };
  }, []);


  // Tool calls handling
  useEffect(() => {
    if (!toolCall) return;

    // Parse arguments
    const { name, arguments: toolArgs } = toolCall;
    console.log("Tool call:", name, toolArgs);
    let args: any = {};
    try {
      args = JSON.parse(toolArgs);
    } catch (error) {
      console.error("Failed to parse toolCall arguments:", error);
      return;
    }


    switch (name) {
      case "move_to_slide":
        deckRef.current?.slide(args.slide_number - 1)
        break;
      default:
        // No matching toolCall
        break;
    }
  }, [toolCall]);

  return (
      // Your presentation is sized based on the width and height of
      // our parent element. Make sure the parent is not 0-height.
      <div className="reveal" ref={deckDivRef}>
        <div className="slides">
          <section data-markdown={""}>
            <script type="text/template">
              {slideshow}
            </script>
          </section>
        </div>
      </div>
  );
};

export default Deck;
