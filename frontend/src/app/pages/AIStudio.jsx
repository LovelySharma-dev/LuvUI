import { useState } from "react";

import { generateComponent } from "../../services/ai";

import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";
import {
  copyCode,
  downloadCode,
} from "../../utils/codeUtils";
import Loader from "../components/ui/Loader";
import EmptyState from "../components/ui/EmptyState";
import PromptEditor from "../components/ai/PromptEditor";
import FrameworkSelector from "../components/ai/FrameworkSelector";
import StyleSelector from "../components/ai/StyleSelector";
import GenerationControls from "../components/ai/GenerationControls";
import PreviewPanel from "../components/ai/PreviewPanel";
import GeneratedCode from "../components/ai/GeneratedCode";
import GenerationActions from "../components/ai/GenerationActions";

const AIStudio = () => {
  const [prompt, setPrompt] = useState("");
  const [framework, setFramework] = useState("react");
  const [style, setStyle] = useState("tailwind");
  const [generatedCode, setGeneratedCode] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [model, setModel] = useState("openai/gpt-oss-20b:free");

  const handleGenerate = async () => {
    if (isGenerating || !prompt.trim()) return;

    setGeneratedCode("");
    setIsGenerating(true);

    try {
      const res = await generateComponent({
        prompt,
        framework,
        style,
        model
      });

      setGeneratedCode(res.data.generatedCode);
    } catch (error) {
      console.error("Failed to generate component:", error);

      // TODO: Replace with toast
      alert("Failed to generate component.");
    } finally {
      setIsGenerating(false);
    }
  };

 const handleCopy = async () => {
  try {
    await copyCode(generatedCode);

    // TODO: Replace with Toast
    alert("Code copied!");
  } catch (error) {
    console.error(error);
  }
};

 const handleDownload = () => {
  downloadCode(
    generatedCode,
    "GeneratedComponent.jsx"
  );
};
  return (
    <PageContainer className="space-y-8 py-8">
      <PageHeader
        title="AI Studio"
        description="Generate beautiful UI components with AI."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <PromptEditor value={prompt} onChange={setPrompt} />

          <FrameworkSelector value={framework} onChange={setFramework} />

          <StyleSelector value={style} onChange={setStyle} />

          <GenerationControls
            loading={isGenerating}
            disabled={!prompt.trim()}
            onGenerate={handleGenerate}
          />
        </div>

        <PreviewPanel>
          {isGenerating ? (
            <Loader
              title="Generating component..."
              description="AI is creating your component."
            />
          ) : generatedCode ? (
            <div className="rounded-[var(--radius)] border border-[var(--border)] p-8 text-center">
              Live Preview
            </div>
          ) : (
            <EmptyState
              title="No Preview"
              description="Generate a component to see its preview."
            />
          )}
        </PreviewPanel>
      </div>

      <GeneratedCode loading={isGenerating} code={generatedCode} />

      <GenerationActions
        disabled={!generatedCode}
        onCopy={handleCopy}
        onDownload={handleDownload}
        onSave={() => {}}
      />
    </PageContainer>
  );
};

export default AIStudio;
