import { useRef, useState } from 'react'

function App() {
  const [count, setCount] = useState(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const outputRef = useRef<HTMLTextAreaElement>(null);

  const transform = () => {
    if (inputRef.current && outputRef.current) {
      const inputText = inputRef.current.value
        .replace(/\u2009/g, ' ')
        .replace(/\u2019/g, "'")
        .replace(/\u0060/g, "'")
        .replace(/\u201C/g, '"')
        .replace(/\u201D/g, '"')
        .replace(/\u2013/g, '-')
        .replace(/\u002d/g, '-');

      const lines = inputText.split('\n');
      let result = `<StackLayout Height="26cm">\n\t<Content>\n\t\t`;

      lines.forEach((line, index) => {
        let content = line.trim();
        if (content !== '') {
          if (content.startsWith('#')) {
            const headingLevel = content.match(/^#+/)?.[0].length || 1;
            const headingText = content.slice(headingLevel).trim();
            result += `<Text Width="18cm" TextColor="#535353" TextWrapping="Word" FontFamily="SF-UI-Display-Semibold.ttf" TextAlignement="Justify" FontSize="8">${headingText}</Text>\n\t\t`;
          } else if (index === 0 || /^[0-9.]+/.test(content)) {
            result += `<Text Width="18cm" TextColor="#535353" TextWrapping="Word" FontFamily="SF-UI-Display-Semibold.ttf" TextAlignement="Justify" FontSize="8">${content}</Text>\n\t\t`;
          } else {
            result += `<Text Width="18cm" TextColor="#535353" TextWrapping="Word" TextAlignement="Justify" FontSize="8">${content}</Text>\n\t\t`;
          }
        }
      });

      result += `</Content>\n\t</StackLayout>`;
      outputRef.current.value = result;
    }
  };

  const copyToClipboard = () => {
    if (outputRef.current) {
      outputRef.current.select();
      outputRef.current.setSelectionRange(0, 99999);
      navigator.clipboard.writeText(outputRef.current.value);
      alert('Copied!');
    }
  };

  return (
    <div className="w-full h-screen bg-gray-900 grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      <div className="flex flex-col h-full">
        <textarea
          ref={inputRef}
          className="flex-1 bg-white text-black p-4 rounded-2xl shadow-xl text-lg resize-none focus:ring-4 focus:ring-blue-400 outline-none"
          placeholder="Entrer votre texte ici..."
        />
        <button
          onClick={transform}
          className="mt-4 py-3 text-lg rounded-2xl shadow-lg bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          Transformer
        </button>
      </div>

      <div className="flex flex-col h-full">
        <textarea
          ref={outputRef}
          className="flex-1 bg-white text-black p-4 rounded-2xl shadow-xl text-lg resize-none focus:ring-4 focus:ring-green-400 outline-none"
          placeholder="Résultat..."
        />
        <button
          onClick={copyToClipboard}
          className="mt-4 py-3 text-lg rounded-2xl shadow-lg bg-green-600 text-white hover:bg-green-700 transition"
        >
          Copier
        </button>
      </div>
    </div>
  );
}

export default App;