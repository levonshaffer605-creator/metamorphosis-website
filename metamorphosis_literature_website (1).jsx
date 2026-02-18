import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function LiteratureWebsite() {
  const [activeTab, setActiveTab] = useState("Summary");

  const tabs = ["Summary", "Analysis", "Characters", "Literary Devices"];

  const content = {
    Summary: (
      <div className="space-y-4">
        <img
          src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=60"
          alt="Dark, isolated bedroom with moody lighting"
          className="rounded-2xl shadow-md w-full h-64 object-cover"
        />
        <p>
          "The Metamorphosis" tells the story of Gregor Samsa, a traveling
          salesman who wakes up one morning transformed into a giant insect.
          Before his transformation, Gregor works tirelessly to support his
          parents and sister. After he changes, he becomes unable to work, and
          his family is forced to take on jobs to survive.
        </p>
        <p>
          As Gregor becomes more isolated in his room, his family grows
          increasingly resentful and ashamed of him. His sister Grete, who
          initially cares for him, eventually loses patience. The story ends
          with Gregor’s death and his family feeling relieved and hopeful about
          their future.
        </p>
      </div>
    ),
    Analysis: (
      <div className="space-y-4">
        <img
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66"
          alt="Lonely window"
          className="rounded-2xl shadow-md w-full h-64 object-cover"
        />
        <p>
          The novel explores themes of isolation, identity, duty, and family
          responsibility. Gregor’s transformation represents how he already
          felt dehumanized by his job and treated as a tool rather than a
          person.
        </p>
        <p>
          His room becomes a symbol of confinement and alienation. As his
          family begins to see him as a burden instead of a loved one, the
          story highlights how conditional love can be when it is based on
          usefulness.
        </p>
        <p>
          The ending suggests that society often values productivity over
          humanity, showing how quickly someone can be forgotten once they no
          longer serve a purpose.
        </p>
      </div>
    ),
    Characters: (
      <div className="space-y-4">
        <img
          src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
          alt="Silhouette of person"
          className="rounded-2xl shadow-md w-full h-64 object-cover"
        />
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Gregor Samsa:</strong> The main character who transforms
            into an insect. He is hardworking, selfless, and deeply concerned
            about his family’s well-being.
          </li>
          <li>
            <strong>Grete Samsa:</strong> Gregor’s sister who initially shows
            compassion but gradually distances herself as she matures and
            becomes more independent.
          </li>
          <li>
            <strong>Mr. Samsa:</strong> Gregor’s father who is strict and
            resentful. After Gregor’s transformation, he becomes aggressive and
            takes control of the family.
          </li>
          <li>
            <strong>Mrs. Samsa:</strong> Gregor’s mother who feels torn between
            love for her son and fear of his new form.
          </li>
        </ul>
      </div>
    ),
    "Literary Devices": (
      <div className="space-y-4">
        <img
          src="https://images.unsplash.com/photo-1519681393784-d120267933ba"
          alt="Open book"
          className="rounded-2xl shadow-md w-full h-64 object-cover"
        />
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Symbolism:</strong> Gregor’s transformation symbolizes
            feeling trapped, worthless, or dehumanized.
          </li>
          <li>
            <strong>Imagery:</strong> Detailed descriptions of Gregor’s room
            and body create vivid mental pictures for the reader.
          </li>
          <li>
            <strong>Irony:</strong> Gregor sacrifices everything for his
            family, yet they abandon him when he needs them most.
          </li>
          <li>
            <strong>Third-Person Limited Narration:</strong> The story closely
            follows Gregor’s thoughts, allowing readers to understand his
            emotions and internal struggles.
          </li>
        </ul>
      </div>
    ),
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-center mb-6"
      >
        The Metamorphosis – Interactive Literature Guide
      </motion.h1>

      <div className="flex justify-center gap-4 mb-6 flex-wrap">
        {tabs.map((tab) => (
          <Button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-2xl px-6 py-2 shadow ${
              activeTab === tab ? "bg-black text-white" : "bg-white"
            }`}
          >
            {tab}
          </Button>
        ))}
      </div>

      <Card className="max-w-4xl mx-auto rounded-2xl shadow-lg">
        <CardContent className="p-6 text-base leading-relaxed">
          {content[activeTab]}
        </CardContent>
      </Card>
    </div>
  );
}
