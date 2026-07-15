import RenderBardComponent from '../lib/RenderBardComponent.jsx';

export default function BardRenderer({ sections, dynamicContent }) {
  return sections.map((section, i) =>
    RenderBardComponent(section, dynamicContent, false, i)
  );
}