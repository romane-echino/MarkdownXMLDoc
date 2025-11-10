import { useRef, useState } from 'react'

function App() {
  const [count, setCount] = useState(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const outputRef = useRef<HTMLTextAreaElement>(null);

 
  const transform = () => {
    if (inputRef.current && outputRef.current) {

      const inputText = inputRef.current.value.replace(/\u2009/g, " ").replace(/\u2019/g, "'").replace(/\u0060/g,"'").replace(/\u201C/g, '"').replace(/\u201D/g, '"').replace(/\u2013/g,'-').replace(/\u002d/g,'-');
      // Example transformation: convert to uppercase


      const lines = inputText.split('\n');
      let result = `<StackLayout Height="26cm">\n\t<Content>\n\t\t`;

      lines.forEach((line, index) => {

        let content = line.trim()
        if (content !== '') {

          if (content.startsWith('#')) {
            const headingLevel = content.match(/^#+/)?.[0].length || 1;
            const headingText = content.slice(headingLevel).trim();
            result += `<Text Width="18cm" TextColor="#535353" TextWrapping="Word"  FontFamily="SF-UI-Display-Semibold.ttf" TextAlignement="Justify" FontSize="5">${headingText}</Text>\n\t\t`;
          }
          else if (index === 0 || /^[0-9.]+/.test(content)) {
            result += `<Text Width="18cm" TextColor="#535353" TextWrapping="Word"  FontFamily="SF-UI-Display-Semibold.ttf" TextAlignement="Justify" FontSize="5">${content}</Text>\n\t\t`;
          }
          else {
            result += `<Text Width="18cm" TextColor="#535353" TextWrapping="Word" TextAlignement="Justify" FontSize="5">${content}</Text>\n\t\t`;
          }
        }
      })

      result += `</Content>\n\t</StackLayout>`;
      outputRef.current.value = result;



    }
  }


  const copyToClipboard = () => {
 if(outputRef.current) {
       // Select the text field
  outputRef.current.select();
  outputRef.current.setSelectionRange(0, 99999); // For mobile devices

   // Copy the text inside the text field
  navigator.clipboard.writeText(outputRef.current.value);
    alert('copy!')
 }


  }
  return (
    <>
      <div className='grid grid-cols-2 bg-gray-800 h-screen flex-col items-center justify-center gap-4'>
        <div className='flex flex-col'>
          <textarea ref={inputRef} className='bg-white text-black grow'>

          </textarea>
          <button onClick={transform}>Transform</button>
        </div>
        <div className='flex flex-col'>
          <textarea ref={outputRef} className='bg-white text-black  grow'> </textarea>
          <button onClick={copyToClipboard}>Copy</button>
        </div>


      </div>
    </>
  )
}

export default App
